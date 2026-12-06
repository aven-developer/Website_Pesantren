import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET All Santri with Filters & Pagination
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || undefined;
    const gender = searchParams.get("gender") || undefined;

    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const trimmedSearch = search.trim();
    const santri = await prisma.santri.findMany({
      where: {
        ...(trimmedSearch
          ? {
              OR: [
                { nama: { contains: trimmedSearch, mode: "insensitive" } },
                { nis: { contains: trimmedSearch, mode: "insensitive" } },
              ],
            }
          : {}),
        status: status as any,
        gender: gender as any,
      },
      include: {
        kamar: true,
        wali: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(santri);
  } catch (error) {
    console.error("GET_SANTRI_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// POST Create New Santri
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Direct DB check for role to avoid stale JWT issues
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    const userRole = dbUser?.role || session.user.role;

    if (userRole !== "ADMIN" && userRole !== "PENGURUS") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      nis,
      nama,
      gender,
      tempatLahir,
      tanggalLahir,
      alamat,
      noHp,
      nisn,
      nik,
      sekolahAsal,
      kelas,
      tahunMasuk,
      kurikulum,
      waliId,
      kamarId,
    } = body;

    // Validation
    if (!nis || !nama || !gender || !waliId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const newSantri = await prisma.santri.create({
      data: {
        nis,
        nama,
        gender,
        tempatLahir,
        tanggalLahir: tanggalLahir ? new Date(tanggalLahir) : null,
        alamat,
        noHp,
        nisn,
        nik,
        sekolahAsal,
        kelas,
        tahunMasuk: parseInt(tahunMasuk as string) || 2024,
        kurikulum,
        waliId,
        kamarId: kamarId === "none" || !kamarId ? null : kamarId,
      },
    });

    return NextResponse.json(newSantri);
  } catch (error: any) {
    console.error("POST_SANTRI_ERROR_DETAIL:", {
      message: error.message,
      code: error.code,
      meta: error.meta,
      stack: error.stack,
    });
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "NIS, NISN, atau NIK sudah terdaftar" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Internal Server Error: " + error.message },
      { status: 500 },
    );
  }
}

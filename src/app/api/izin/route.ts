import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET: List perizinan
export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true, id: true },
    });

    const where: any = {};

    if (dbUser?.role === "WALI_SANTRI") {
      where.santri = { wali: { userId: dbUser.id } };
    }

    const perizinan = await prisma.perizinan.findMany({
      where,
      include: {
        santri: { select: { nama: true, nis: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(perizinan);
  } catch (error) {
    console.error("GET_IZIN_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// POST: Create izin request
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { santriId, alasan, tglKeluar, tglKembali } = await req.json();

    if (!santriId || !alasan || !tglKeluar || !tglKembali) {
      return NextResponse.json(
        { error: "Semua field wajib diisi" },
        { status: 400 },
      );
    }

    const izin = await prisma.perizinan.create({
      data: {
        santriId,
        alasan,
        tglKeluar: new Date(tglKeluar),
        tglKembali: new Date(tglKembali),
      },
    });

    return NextResponse.json(izin);
  } catch (error) {
    console.error("POST_IZIN_ERROR", error);
    return NextResponse.json(
      { error: "Gagal mengajukan izin" },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET: List hafalan logs
export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const santriId = searchParams.get("santriId");
    const jenis = searchParams.get("jenis");

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true, id: true },
    });

    const where: any = {};
    if (santriId) where.santriId = santriId;
    if (jenis) where.jenis = jenis;

    // Wali only sees their children
    if (dbUser?.role === "WALI_SANTRI") {
      where.santri = { wali: { userId: dbUser.id } };
    }

    const hafalan = await prisma.hafalan.findMany({
      where,
      include: {
        santri: { select: { nama: true, nis: true } },
      },
      orderBy: { tanggal: "desc" },
      take: 100,
    });

    return NextResponse.json(hafalan);
  } catch (error) {
    console.error("GET_HAFALAN_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// POST: Create hafalan entry
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    if (dbUser?.role !== "ADMIN" && dbUser?.role !== "PENGURUS") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { santriId, jenis, juz, surat, ayat, predikat } = await req.json();

    if (!santriId || !jenis) {
      return NextResponse.json(
        { error: "Santri dan jenis hafalan wajib diisi" },
        { status: 400 },
      );
    }

    const hafalan = await prisma.hafalan.create({
      data: {
        santriId,
        jenis,
        juz: juz ? parseInt(juz) : null,
        surat: surat || null,
        ayat: ayat || null,
        predikat: predikat || null,
      },
    });

    return NextResponse.json(hafalan);
  } catch (error) {
    console.error("POST_HAFALAN_ERROR", error);
    return NextResponse.json(
      { error: "Gagal menyimpan hafalan" },
      { status: 500 },
    );
  }
}

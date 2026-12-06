import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// PUT: Update hafalan
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    if (dbUser?.role !== "ADMIN" && dbUser?.role !== "PENGURUS") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { jenis, juz, surat, ayat, predikat } = await req.json();

    const hafalan = await prisma.hafalan.update({
      where: { id },
      data: {
        jenis: jenis || undefined,
        juz: juz ? parseInt(juz) : null,
        surat: surat || null,
        ayat: ayat || null,
        predikat: predikat || null,
      },
    });

    return NextResponse.json(hafalan);
  } catch (error) {
    console.error("PUT_HAFALAN_ERROR", error);
    return NextResponse.json(
      { error: "Gagal memperbarui hafalan" },
      { status: 500 },
    );
  }
}

// DELETE: Delete hafalan
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    if (dbUser?.role !== "ADMIN" && dbUser?.role !== "PENGURUS") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.hafalan.delete({ where: { id } });
    return NextResponse.json({ message: "Hafalan berhasil dihapus" });
  } catch (error) {
    console.error("DELETE_HAFALAN_ERROR", error);
    return NextResponse.json(
      { error: "Gagal menghapus hafalan" },
      { status: 500 },
    );
  }
}

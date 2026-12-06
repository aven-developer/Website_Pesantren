import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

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

    // Direct DB check for role
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    if (dbUser?.role !== "ADMIN" && dbUser?.role !== "PENGURUS") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const tagihan = await prisma.tagihan.update({
      where: { id },
      data: {
        status: "LUNAS",
        sisaTagihan: 0,
      },
    });

    return NextResponse.json(tagihan);
  } catch (error) {
    console.error("PUT_TAGIHAN_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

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
      return NextResponse.json(
        { error: "Hanya Admin atau Pengurus yang bisa menghapus tagihan" },
        { status: 403 },
      );
    }

    await prisma.tagihan.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Tagihan berhasil dihapus" });
  } catch (error) {
    console.error("DELETE_TAGIHAN_ERROR", error);
    return NextResponse.json(
      { error: "Gagal menghapus tagihan" },
      { status: 500 },
    );
  }
}

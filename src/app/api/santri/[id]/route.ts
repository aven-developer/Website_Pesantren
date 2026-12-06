import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET Single Santri
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const santri = await prisma.santri.findUnique({
      where: { id },
      include: {
        kamar: true,
        wali: true,
        user: true,
      },
    });

    if (!santri) {
      return NextResponse.json({ error: "Santri not found" }, { status: 404 });
    }

    return NextResponse.json(santri);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// PUT Update Santri
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Direct DB check for role
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    const userRole = dbUser?.role || (session.user as any).role;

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
      status,
    } = body;

    const updatedSantri = await prisma.santri.update({
      where: { id },
      data: {
        nis,
        nama,
        gender,
        tempatLahir,
        tanggalLahir: tanggalLahir ? new Date(tanggalLahir) : undefined,
        alamat,
        noHp,
        nisn,
        nik,
        sekolahAsal,
        kelas,
        tahunMasuk: tahunMasuk ? parseInt(tahunMasuk as string) : undefined,
        kurikulum,
        waliId,
        kamarId: kamarId === "none" || !kamarId ? null : kamarId,
        status,
      },
    });

    return NextResponse.json(updatedSantri);
  } catch (error: any) {
    console.error("PUT_SANTRI_ERROR", error);
    return NextResponse.json(
      { error: "Failed to update santri" },
      { status: 500 },
    );
  }
}

// DELETE Santri
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Direct DB check for role
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    const userRole = dbUser?.role || (session.user as any).role;

    if (userRole !== "ADMIN") {
      return NextResponse.json(
        { error: "Only Admin can delete" },
        { status: 403 },
      );
    }

    await prisma.santri.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Santri deleted successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete santri" },
      { status: 500 },
    );
  }
}

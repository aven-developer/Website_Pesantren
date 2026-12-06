import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET Single Kamar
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

    const kamar = await prisma.kamar.findUnique({
      where: { id },
      include: {
        santri: {
          select: {
            id: true,
            nama: true,
            nis: true,
            gender: true,
          },
        },
        _count: {
          select: { santri: true },
        },
      },
    });

    if (!kamar) {
      return NextResponse.json({ error: "Kamar not found" }, { status: 404 });
    }

    return NextResponse.json(kamar);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// PUT Update Kamar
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

    // Direct DB check for role to avoid stale JWT issues
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    const userRole = dbUser?.role || (session.user as any).role;

    if (userRole !== "ADMIN" && userRole !== "PENGURUS") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { nama, gedung, blok, kapasitas, gender } = body;

    const updatedKamar = await prisma.kamar.update({
      where: { id },
      data: {
        nama,
        gedung,
        blok,
        kapasitas: parseInt(kapasitas) || 10,
        gender,
      },
    });

    return NextResponse.json(updatedKamar);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update kamar" },
      { status: 500 },
    );
  }
}

// DELETE Kamar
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
        { status: 401 },
      );
    }

    // Check if room has students
    const studentCount = await prisma.santri.count({
      where: { kamarId: id },
    });

    if (studentCount > 0) {
      return NextResponse.json(
        {
          error: "Kamar masih berisi santri. Pindahkan santri terlebih dahulu.",
        },
        { status: 400 },
      );
    }

    await prisma.kamar.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Kamar deleted successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete kamar" },
      { status: 500 },
    );
  }
}

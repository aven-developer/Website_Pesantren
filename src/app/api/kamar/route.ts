import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const gedung = searchParams.get("gedung") || undefined;
    const gender = searchParams.get("gender") || undefined;

    const kamar = await prisma.kamar.findMany({
      where: {
        gedung: gedung,
        gender: gender as any,
      },
      include: {
        _count: {
          select: { santri: true },
        },
      },
      orderBy: { nama: "asc" },
    });

    return NextResponse.json(kamar);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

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
    const { nama, gedung, blok, kapasitas, gender } = body;

    const newKamar = await prisma.kamar.create({
      data: {
        nama,
        gedung,
        blok,
        kapasitas: parseInt(kapasitas) || 10,
        gender,
      },
    });

    return NextResponse.json(newKamar);
  } catch (error: any) {
    console.error("POST_KAMAR_ERROR_DETAIL:", {
      message: error.message,
      code: error.code,
      meta: error.meta,
      stack: error.stack,
    });
    return NextResponse.json(
      { error: "Failed to create room: " + error.message },
      { status: 500 },
    );
  }
}

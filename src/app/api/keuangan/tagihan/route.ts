import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET Fetch Tagihan
export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const jenis = searchParams.get("jenis");
    const status = searchParams.get("status");
    const santriId = searchParams.get("santriId");

    const where: any = {};
    if (jenis) where.jenis = jenis;
    if (status) where.status = status;
    if (santriId) where.santriId = santriId;

    // If Wali Santri, only show bills for their children
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true, id: true },
    });

    if (dbUser?.role === "WALI_SANTRI") {
      where.santri = {
        wali: {
          userId: dbUser.id,
        },
      };
    }

    const tagihan = await prisma.tagihan.findMany({
      where,
      include: {
        santri: {
          select: {
            nama: true,
            nis: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(tagihan);
  } catch (error) {
    console.error("GET_TAGIHAN_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// POST Create Manual Tagihan
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Direct DB check for role
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    if (dbUser?.role !== "ADMIN" && dbUser?.role !== "PENGURUS") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { judul, jenis, jumlah, jatuhTempo, santriId } = body;

    if (!judul || !jenis || !jumlah || !santriId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const tagihan = await prisma.tagihan.create({
      data: {
        judul,
        jenis,
        jumlah: parseFloat(jumlah),
        sisaTagihan: parseFloat(jumlah),
        jatuhTempo: jatuhTempo ? new Date(jatuhTempo) : null,
        santriId,
      },
    });

    return NextResponse.json(tagihan);
  } catch (error) {
    console.error("POST_TAGIHAN_ERROR", error);
    return NextResponse.json(
      { error: "Failed to create tagihan" },
      { status: 500 },
    );
  }
}

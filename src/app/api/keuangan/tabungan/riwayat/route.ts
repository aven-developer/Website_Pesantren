import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const santriId = searchParams.get("santriId");

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true, id: true },
    });

    const where: any = {};
    if (santriId) {
      where.santriId = santriId;
    }

    // Role-based restrictions
    if (dbUser?.role === "WALI_SANTRI") {
      where.santri = {
        wali: {
          userId: dbUser.id,
        },
      };
    } else if (dbUser?.role === "SANTRI") {
      where.santri = {
        userId: dbUser.id,
      };
    }

    const riwayat = await prisma.transaksiTabungan.findMany({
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
        tanggal: "desc",
      },
      take: 50, // Limit to last 50 transactions
    });

    return NextResponse.json(riwayat);
  } catch (error) {
    console.error("GET_RIWAYAT_TABUNGAN_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

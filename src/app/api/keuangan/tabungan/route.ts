import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET Fetch all/single Tabungan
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

    // First ensure all active students have a Tabungan record
    const activeSantri = await prisma.santri.findMany({
      where: { status: "AKTIF" },
      select: { id: true },
    });

    for (const santri of activeSantri) {
      await prisma.tabungan.upsert({
        where: { santriId: santri.id },
        update: {},
        create: {
          santriId: santri.id,
          saldo: 0,
        },
      });
    }

    const data = await prisma.tabungan.findMany({
      where,
      include: {
        santri: {
          select: {
            id: true,
            nama: true,
            nis: true,
          },
        },
      },
      orderBy: {
        santri: {
          nama: "asc",
        },
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    console.error("GET_TABUNGAN_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// POST Process Transaction (DEBIT: Topup, KREDIT: Spend)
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

    const { santriId, jenis, jumlah, keterangan } = await req.json();

    if (!santriId || !jenis || !jumlah) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Use transaction to ensure data integrity
    const result = await prisma.$transaction(async (tx) => {
      // 1. Find or create tabungan
      const tabungan = await tx.tabungan.upsert({
        where: { santriId },
        update: {},
        create: { santriId, saldo: 0 },
      });

      // 2. Check balance if KREDIT
      if (jenis === "KREDIT" && tabungan.saldo < jumlah) {
        throw new Error("Saldo tidak mencukupi");
      }

      // 3. Update balance
      const newSaldo =
        jenis === "DEBIT"
          ? tabungan.saldo + parseFloat(jumlah)
          : tabungan.saldo - parseFloat(jumlah);

      const updatedTabungan = await tx.tabungan.update({
        where: { santriId },
        data: { saldo: newSaldo },
      });

      // 4. Create transaction log
      const log = await tx.transaksiTabungan.create({
        data: {
          santriId,
          jenis,
          jumlah: parseFloat(jumlah),
          keterangan,
        },
      });

      return { updatedTabungan, log };
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("POST_TABUNGAN_ERROR", error);
    return NextResponse.json(
      { error: error.message || "Failed to process transaction" },
      { status: 500 },
    );
  }
}

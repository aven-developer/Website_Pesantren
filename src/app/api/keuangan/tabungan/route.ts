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

    // Ensure active students lacking a Tabungan record get initialized in 1 batch
    const missingTabunganSantri = await prisma.santri.findMany({
      where: {
        status: "AKTIF",
        tabungan: { is: null },
        ...(dbUser?.role === "WALI_SANTRI"
          ? { wali: { userId: dbUser.id } }
          : dbUser?.role === "SANTRI"
            ? { userId: dbUser.id }
            : {}),
      },
      select: { id: true },
    });

    if (missingTabunganSantri.length > 0) {
      await prisma.tabungan.createMany({
        data: missingTabunganSantri.map((s) => ({
          santriId: s.id,
          saldo: 0,
        })),
        skipDuplicates: true,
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

    const amount = parseFloat(jumlah);
    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Nominal transaksi harus lebih dari 0" },
        { status: 400 },
      );
    }

    // Use atomic updates inside a short transaction to prevent race conditions
    const result = await prisma.$transaction(async (tx) => {
      await tx.tabungan.upsert({
        where: { santriId },
        update: {},
        create: { santriId, saldo: 0 },
      });

      let updatedTabungan;
      if (jenis === "KREDIT") {
        const debitResult = await tx.tabungan.updateMany({
          where: {
            santriId,
            saldo: { gte: amount },
          },
          data: {
            saldo: { decrement: amount },
          },
        });

        if (debitResult.count === 0) {
          throw new Error("Saldo tidak mencukupi");
        }

        updatedTabungan = await tx.tabungan.findUnique({
          where: { santriId },
        });
      } else {
        updatedTabungan = await tx.tabungan.update({
          where: { santriId },
          data: { saldo: { increment: amount } },
        });
      }

      const log = await tx.transaksiTabungan.create({
        data: {
          santriId,
          jenis,
          jumlah: amount,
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

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { sendWhatsApp } from "@/lib/whatsapp";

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

    const { jenis, judul, jumlah, bulan, tahun } = await req.json();

    console.log(
      `GENERATE_REQUEST: Jenis ${jenis}, Judul ${judul}, Jumlah ${jumlah}`,
    );

    if (!jenis || !judul || !jumlah) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const parsedAmount = parseFloat(jumlah);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return NextResponse.json(
        { error: "Nominal tagihan tidak valid" },
        { status: 400 },
      );
    }

    // 1. Get all active students with their parents (Wali) info
    const activeSantri = await prisma.santri.findMany({
      where: { status: "AKTIF" },
      select: {
        id: true,
        nama: true,
        wali: {
          select: { noHp: true, nama: true },
        },
      },
    });

    console.log(`Found ${activeSantri.length} active students.`);

    if (activeSantri.length === 0) {
      return NextResponse.json({
        message: "Tidak ada santri aktif untuk dibuatkan tagihan.",
        generated: 0,
        skipped: 0,
      });
    }

    // 2. Batch-check existing bills in 1 query (eliminates N+1 findFirst)
    const existingBills = await prisma.tagihan.findMany({
      where: {
        santriId: { in: activeSantri.map((s) => s.id) },
        judul,
        jenis: jenis as any,
      },
      select: { santriId: true },
    });

    const existingSantriIds = new Set(existingBills.map((b) => b.santriId));
    const toCreate = activeSantri.filter((s) => !existingSantriIds.has(s.id));
    const skipped = activeSantri.length - toCreate.length;

    // 3. Batch-insert new bills in 1 query (eliminates N create calls)
    if (toCreate.length > 0) {
      await prisma.tagihan.createMany({
        data: toCreate.map((s) => ({
          judul,
          jenis: jenis as any,
          jumlah: parsedAmount,
          sisaTagihan: parsedAmount,
          santriId: s.id,
        })),
      });

      // 4. Send WhatsApp notifications outside the DB operation
      const waPromises = toCreate
        .filter((s) => s.wali?.noHp)
        .map((s) => {
          const waMessage = `Assalamu'alaikum Bpk/Ibu ${s.wali.nama},\n\nTerlampir informasi tagihan baru untuk ananda *${s.nama}*:\n\n*Judul:* ${judul}\n*Jenis:* ${jenis}\n*Total Tagihan:* Rp ${parsedAmount.toLocaleString("id-ID")}\n\nPeriksa secara berkala aplikasi web Pondok Pesantren Zainul Hasan Genggong untuk detail pembayarannya. Terima kasih.\n\nWassalamu'alaikum wr. wb.`;
          return sendWhatsApp(s.wali.noHp, waMessage);
        });

      await Promise.allSettled(waPromises);
    }

    return NextResponse.json({
      message: `Berhasil generate ${toCreate.length} tagihan. Melewatkan ${skipped} duplikat.`,
      generated: toCreate.length,
      skipped,
    });
  } catch (error) {
    console.error("GENERATE_TAGIHAN_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

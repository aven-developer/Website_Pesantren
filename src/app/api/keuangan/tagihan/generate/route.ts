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

    let count = 0;
    let skipped = 0;
    const errors = [];

    // 2. Process each student
    for (const s of activeSantri) {
      try {
        // Check for existing bill with same title and student
        const existing = await prisma.tagihan.findFirst({
          where: {
            santriId: s.id,
            judul: judul,
            jenis: jenis as any,
          },
        });

        if (!existing) {
          await prisma.tagihan.create({
            data: {
              judul,
              jenis: jenis as any,
              jumlah: parseFloat(jumlah),
              sisaTagihan: parseFloat(jumlah),
              santriId: s.id,
            },
          });
          count++;
          console.log(`Created bill for ${s.nama}`);

          // Sent WhatsApp Notification
          if (s.wali?.noHp) {
            const waMessage = `Assalamu'alaikum Bpk/Ibu ${s.wali.nama},\n\nTerlampir informasi tagihan baru untuk ananda *${s.nama}*:\n\n*Judul:* ${judul}\n*Jenis:* ${jenis}\n*Total Tagihan:* Rp ${parseFloat(jumlah).toLocaleString("id-ID")}\n\nPeriksa secara berkala aplikasi web Pondok Pesantren Zainul Hasan Genggong untuk detail pembayarannya. Terima kasih.\n\nWassalamu'alaikum wr. wb.`;
            await sendWhatsApp(s.wali.noHp, waMessage);
          }
        } else {
          skipped++;
          console.log(`Skipped bill for ${s.nama} (duplicate)`);
        }
      } catch (err: any) {
        console.error(`Error creating bill for ${s.nama}:`, err);
        errors.push(`${s.nama}: ${err.message}`);
      }
    }

    return NextResponse.json({
      message: `Berhasil generate ${count} tagihan. Melewatkan ${skipped} duplikat.`,
      generated: count,
      skipped,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error("GENERATE_TAGIHAN_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

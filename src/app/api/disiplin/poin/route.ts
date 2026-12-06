import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { sendWhatsApp } from "@/lib/whatsapp";

// GET: Point summary per student, or all
export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const santriId = searchParams.get("santriId");

    if (santriId) {
      // Get point detail for a specific student
      const [pelanggaran, prestasi] = await Promise.all([
        prisma.pelanggaran.findMany({
          where: { santriId },
          orderBy: { tanggal: "desc" },
        }),
        prisma.prestasi.findMany({
          where: { santriId },
          orderBy: { tanggal: "desc" },
        }),
      ]);

      const totalPelanggaran = pelanggaran.reduce((s, p) => s + p.poin, 0);
      const totalPrestasi = prestasi.reduce((s, p) => s + p.poin, 0);

      return NextResponse.json({
        pelanggaran,
        prestasi,
        totalPelanggaran,
        totalPrestasi,
        skorAkhir: totalPrestasi - totalPelanggaran,
      });
    }

    // Leaderboard: aggregate points directly in PostgreSQL instead of loading all rows
    const [santriList, pelanggaranAgg, prestasiAgg] = await Promise.all([
      prisma.santri.findMany({
        where: { status: "AKTIF" },
        select: {
          id: true,
          nama: true,
          nis: true,
        },
      }),
      prisma.pelanggaran.groupBy({
        by: ["santriId"],
        _sum: { poin: true },
      }),
      prisma.prestasi.groupBy({
        by: ["santriId"],
        _sum: { poin: true },
      }),
    ]);

    const pelanggaranMap = new Map(
      pelanggaranAgg.map((p) => [p.santriId, p._sum.poin ?? 0]),
    );
    const prestasiMap = new Map(
      prestasiAgg.map((p) => [p.santriId, p._sum.poin ?? 0]),
    );

    const leaderboard = santriList
      .map((s) => {
        const totalPelanggaran = pelanggaranMap.get(s.id) ?? 0;
        const totalPrestasi = prestasiMap.get(s.id) ?? 0;
        return {
          santriId: s.id,
          nama: s.nama,
          nis: s.nis,
          totalPelanggaran,
          totalPrestasi,
          skorAkhir: totalPrestasi - totalPelanggaran,
        };
      })
      .sort((a, b) => b.skorAkhir - a.skorAkhir);

    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error("GET_POIN_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// POST: Add point (pelanggaran or prestasi)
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

    const { santriId, tipe, judul, poin, hukuman, keterangan } =
      await req.json();

    if (!santriId || !tipe || !judul || !poin) {
      return NextResponse.json(
        { error: "Field wajib belum lengkap" },
        { status: 400 },
      );
    }

    if (tipe === "PELANGGARAN") {
      const entry = await prisma.pelanggaran.create({
        data: {
          santriId,
          judul,
          poin: parseInt(poin),
          hukuman: hukuman || null,
        },
      });

      // Fetch Santri and Wali info to send WA Notification
      const santriData = await prisma.santri.findUnique({
        where: { id: santriId },
        select: { nama: true, wali: { select: { nama: true, noHp: true } } },
      });

      if (santriData?.wali?.noHp) {
        const hukumanText = hukuman ? `\n*Sanksi/Hukuman:* ${hukuman}` : "";
        const waMessage = `Assalamu'alaikum Bpk/Ibu ${santriData.wali.nama},\n\nMohon maaf, kami menginformasikan bahwa ananda *${santriData.nama}* tercatat melakukan pelanggaran disiplin pesantren.\n\n*Pelanggaran:* ${judul}\n*Pengurangan Poin:* -${poin}${hukumanText}\n\nMohon kerja samanya untuk menasehati ananda. Detail skor akhir dapat dilihat di aplikasi web. Terima kasih.\n\nWassalamu'alaikum wr. wb.`;
        await sendWhatsApp(santriData.wali.noHp, waMessage);
      }

      return NextResponse.json(entry);
    } else {
      const entry = await prisma.prestasi.create({
        data: {
          santriId,
          judul,
          poin: parseInt(poin),
          keterangan: keterangan || null,
        },
      });
      return NextResponse.json(entry);
    }
  } catch (error) {
    console.error("POST_POIN_ERROR", error);
    return NextResponse.json(
      { error: "Gagal menyimpan poin" },
      { status: 500 },
    );
  }
}

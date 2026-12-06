import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { sendWhatsApp } from "@/lib/whatsapp";

// PUT: Update izin status (approve/reject/return)
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    if (dbUser?.role !== "ADMIN" && dbUser?.role !== "PENGURUS") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { status, catatan } = await req.json();

    const izin = await prisma.perizinan.update({
      where: { id },
      data: {
        status,
        catatan: catatan || null,
      },
      include: {
        santri: {
          select: { nama: true, wali: { select: { nama: true, noHp: true } } },
        },
      },
    });

    // Send WhatsApp notification if status changes to APPROVED or REJECTED
    if (
      (status === "APPROVED" || status === "REJECTED") &&
      izin.santri.wali?.noHp
    ) {
      const statusText = status === "APPROVED" ? "DISETUJUI ✅" : "DITOLAK ❌";
      const replyExtra = catatan ? `\n*Catatan Pengurus:* ${catatan}` : "";
      const waMessage = `Assalamu'alaikum Bpk/Ibu ${izin.santri.wali.nama},\n\nPermohonan Izin (E-Izin) untuk ananda *${izin.santri.nama}* telah *${statusText}*.${replyExtra}\n\nTerima kasih.\nWassalamu'alaikum wr. wb.`;
      await sendWhatsApp(izin.santri.wali.noHp, waMessage);
    }

    return NextResponse.json(izin);
  } catch (error) {
    console.error("PUT_IZIN_ERROR", error);
    return NextResponse.json(
      { error: "Gagal memperbarui izin" },
      { status: 500 },
    );
  }
}

// DELETE
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true },
    });

    if (dbUser?.role !== "ADMIN" && dbUser?.role !== "PENGURUS") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await prisma.perizinan.delete({ where: { id } });

    return NextResponse.json({ message: "Izin berhasil dihapus" });
  } catch (error) {
    console.error("DELETE_IZIN_ERROR", error);
    return NextResponse.json(
      { error: "Gagal menghapus izin" },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { snap } from "@/lib/midtrans";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { tagihanId } = await req.json();

    if (!tagihanId) {
      return NextResponse.json(
        { error: "Tagihan ID is required" },
        { status: 400 },
      );
    }

    const tagihan = await prisma.tagihan.findUnique({
      where: { id: tagihanId },
      include: {
        santri: {
          include: {
            wali: true,
          },
        },
      },
    });

    if (!tagihan) {
      return NextResponse.json({ error: "Tagihan not found" }, { status: 404 });
    }

    // Verify ownership (only Wali of this child can pay, or Admin)
    const dbUser = await prisma.user.findUnique({
      where: { email: session.user.email! },
      select: { role: true, id: true },
    });

    if (
      dbUser?.role === "WALI_SANTRI" &&
      tagihan.santri.wali.userId !== dbUser.id
    ) {
      return NextResponse.json(
        { error: "Forbidden: This bill is for another child" },
        { status: 403 },
      );
    }

    // Create Midtrans Transaction
    const transactionDetails = {
      transaction_details: {
        order_id: `BILL-${tagihan.id}-${Date.now()}`,
        gross_amount: Math.round(tagihan.sisaTagihan),
      },
      customer_details: {
        first_name: tagihan.santri.nama,
        email: session.user.email,
      },
      item_details: [
        {
          id: tagihan.id,
          price: Math.round(tagihan.sisaTagihan),
          quantity: 1,
          name: tagihan.judul,
        },
      ],
    };

    const transaction = await snap.createTransaction(transactionDetails);

    // Save PENDING payment record
    await prisma.pembayaran.create({
      data: {
        id: transactionDetails.transaction_details.order_id,
        jumlah: tagihan.sisaTagihan,
        metode: "PAYMENT_GATEWAY",
        status: "PENDING",
        tagihanId: tagihan.id,
        catatan: `Midtrans Snap: ${transaction.token}`,
      },
    });

    return NextResponse.json(transaction);
  } catch (error: any) {
    console.error("MIDTRANS_INIT_ERROR", error);
    return NextResponse.json(
      { error: error.message || "Failed to initiate payment" },
      { status: 500 },
    );
  }
}

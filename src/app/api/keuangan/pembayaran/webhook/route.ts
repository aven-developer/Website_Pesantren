import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      order_id,
      transaction_status,
      fraud_status,
      gross_amount,
      signature_key,
    } = body;

    // 1. Verify Signature
    const serverKey = process.env.MIDTRANS_SERVER_KEY || "";
    const hash = crypto
      .createHash("sha512")
      .update(order_id + body.status_code + gross_amount + serverKey)
      .digest("hex");

    if (hash !== signature_key) {
      console.warn("INVALID_MIDTRANS_SIGNATURE", order_id);
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    console.log(`MIDTRANS_WEBHOOK: ${order_id} - ${transaction_status}`);

    // 2. Handle Payment Status
    return await prisma.$transaction(async (tx) => {
      const pembayaran = await tx.pembayaran.findUnique({
        where: { id: order_id },
      });

      if (!pembayaran) {
        return NextResponse.json(
          { error: "Payment record not found" },
          { status: 404 },
        );
      }

      let newStatus = "PENDING";
      if (
        transaction_status === "settlement" ||
        transaction_status === "capture"
      ) {
        if (fraud_status === "challenge") {
          newStatus = "CHALLENGE";
        } else {
          newStatus = "SUCCESS";
        }
      } else if (
        transaction_status === "deny" ||
        transaction_status === "expire" ||
        transaction_status === "cancel"
      ) {
        newStatus = "FAILED";
      }

      // Update Pembayaran
      await tx.pembayaran.update({
        where: { id: order_id },
        data: { status: newStatus },
      });

      // If Success, Update Tagihan
      if (newStatus === "SUCCESS") {
        await tx.tagihan.update({
          where: { id: pembayaran.tagihanId },
          data: {
            status: "LUNAS",
            sisaTagihan: 0,
          },
        });
      }

      return NextResponse.json({ message: "Webhook processed" });
    });
  } catch (error) {
    console.error("WEBHOOK_ERROR", error);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }
}

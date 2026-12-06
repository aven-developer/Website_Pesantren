import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import * as z from "zod";
import crypto from "crypto";

const forgotSchema = z.object({
  email: z.string().email(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email } = forgotSchema.parse(body);

    const user = await prisma.user.findUnique({
      where: { email: email },
    });

    if (!user) {
      // Return 200 even if user not found to prevent user enumeration
      return NextResponse.json({
        message: "Jika email valid, link telah dikirim.",
      });
    }

    // Generate Token
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 jam

    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken: token,
        resetExpires: expires,
      },
    });

    // Send Email
    const resetLink = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;
    await sendEmail(
      email,
      "Reset Password Pondok",
      `<p>Klik link berikut untuk reset password:</p><a href="${resetLink}">${resetLink}</a>`,
    );

    return NextResponse.json({ message: "Link terkirim" });
  } catch (error) {
    console.error("Forgot PW Error:", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

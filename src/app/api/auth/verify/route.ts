import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as z from "zod";

const verifySchema = z.object({
  email: z.string().email(),
  code: z.string().length(6),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, code } = verifySchema.parse(body);

    const user = await prisma.user.findUnique({
      where: { email: email },
    });

    if (!user) {
      return new NextResponse("User tidak ditemukan", { status: 404 });
    }

    if (user.otpCode !== code) {
      return new NextResponse("Kode OTP salah", { status: 400 });
    }

    if (!user.otpExpires || user.otpExpires < new Date()) {
      return new NextResponse("Kode OTP kadaluarsa", { status: 400 });
    }

    // Verifikasi Sukses
    await prisma.user.update({
      where: { id: user.id },
      data: {
        isVerified: true,
        emailVerified: new Date(),
        otpCode: null,
        otpExpires: null,
      },
    });

    return NextResponse.json({ message: "Verifikasi berhasil" });
  } catch (error) {
    console.error("Verifikasi Error:", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

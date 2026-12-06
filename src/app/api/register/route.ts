import { NextResponse } from "next/server";
import { hash } from "bcrypt";
import { prisma } from "@/lib/prisma";
import * as z from "zod";
import { sendEmail } from "@/lib/email";

// Validasi input
const userSchema = z.object({
  name: z.string().min(1, "Nama lengkap wajib diisi"),
  email: z.string().email("Email tidak valid"),
  username: z.string().min(3, "Username minimal 3 karakter"),
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .regex(/[A-Z]/, "Password harus mengandung huruf besar")
    .regex(/[a-z]/, "Password harus mengandung huruf kecil")
    .regex(/[0-9]/, "Password harus mengandung angka"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, username, password } = userSchema.parse(body);

    // Cek duplikasi email
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      return NextResponse.json(
        {
          message: "Email sudah terdaftar. Coba login atau gunakan email lain.",
        },
        { status: 409 },
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 12); // 12 rounds for extra security

    // Generate OTP (6 digit)
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 menit

    // Buat User Baru (Belum Verified)
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        username,
        password: hashedPassword,
        otpCode,
        otpExpires,
        isVerified: false,
      },
    });

    // Kirim Email OTP
    await sendEmail(
      email,
      "Kode Verifikasi - Sistem Pondok Pesantren",
      `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #0d9488; text-align: center;">Verifikasi Akun Anda</h2>
        <p>Halo <strong>${name}</strong>,</p>
        <p>Kode OTP Anda adalah:</p>
        <div style="background: #f0fdfa; border: 2px solid #0d9488; border-radius: 10px; padding: 20px; text-align: center; margin: 20px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #0d9488;">${otpCode}</span>
        </div>
        <p style="color: #666; font-size: 14px;">Kode ini berlaku selama <strong>15 menit</strong>. Jangan bagikan kode ini kepada siapapun.</p>
        <hr style="border: 1px solid #eee; margin: 20px 0;" />
        <p style="color: #999; font-size: 12px; text-align: center;">Sistem Informasi Pondok Pesantren</p>
      </div>
      `,
    );

    return NextResponse.json(
      { message: "Registrasi berhasil! Kode OTP telah dikirim ke email Anda." },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Registrasi Error:", error);

    // Handle Zod validation errors
    if (error.name === "ZodError") {
      const messages = error.errors.map((e: any) => e.message).join(", ");
      return NextResponse.json({ message: messages }, { status: 400 });
    }

    return NextResponse.json(
      { message: "Terjadi kesalahan saat registrasi. Silakan coba lagi." },
      { status: 500 },
    );
  }
}

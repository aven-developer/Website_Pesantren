import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import bcrypt from "bcrypt";

import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: {
    ...PrismaAdapter(prisma),
    createUser: async (data: any) => {
      return prisma.user.create({
        data: {
          ...data,
          username: data.email.split("@")[0], // Default username dari email
          isVerified: true,
        },
      });
    },
  },
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      allowDangerousEmailAccountLinking: true, // Fix: link Google ke akun email yang sudah ada
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          username: profile.name, // Default username dari nama Google
          role: "WALI_SANTRI",
          isVerified: true, // Google users otomatis verified
        };
      },
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email,
          },
        });

        if (!user) {
          return null;
        }

        if (!user.password) {
          // User terdaftar via Google, belum punya password
          throw new Error(
            "Akun ini terdaftar via Google. Silakan login dengan Google.",
          );
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password,
        );

        if (!isPasswordValid) {
          return null;
        }

        if (!user.isVerified) {
          throw new Error(
            "Akun belum diverifikasi. Cek email Anda untuk kode OTP.",
          );
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      // Jika login via Google, otomatis set verified
      if (account?.provider === "google") {
        try {
          await prisma.user.update({
            where: { email: user.email! },
            data: {
              isVerified: true,
              emailVerified: new Date(),
            },
          });
        } catch {
          // User baru dari Google, akan otomatis dibuat oleh PrismaAdapter
        }
      }
      return true;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role || "WALI_SANTRI";
      }

      return token;
    },
  },
};

"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroCarousel } from "@/components/layout/HeroCarousel";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import * as LucideIcons from "lucide-react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ShieldCheck,
  Users,
  Wallet,
  GraduationCap,
  Star,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";

// Helper for Dynamic Icons
const DynamicIcon = ({
  name,
  className,
}: {
  name: string;
  className?: string;
}) => {
  const Icon = (LucideIcons as any)[name] || LucideIcons.Star;
  return <Icon className={className} />;
};

export default function Home() {
  const [santriCount, setSantriCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetch("/api/santri")
      .then((r) => r.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : data.data || [];
        setSantriCount(list.length);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#041E2B]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#041E2B] via-[#062030] to-[#0a3040]" />
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[150px] -translate-y-1/3 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3" />
            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(34,211,238,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.3) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          <div className="relative z-10 container mx-auto px-4 text-center">
            <div
              className={`transition-all duration-1000 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-8">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
                  Pondok Pesantren Modern
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-white leading-[1.1] mb-6">
                Pondok Pesantren
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  Zainul Hasan
                </span>
                <br />
                <span className="text-cyan-100/40 text-3xl sm:text-4xl md:text-5xl font-bold">
                  Genggong
                </span>
              </h1>

              {/* Subtitle */}
              <p className="max-w-2xl mx-auto text-base sm:text-lg text-cyan-100/50 mb-10 leading-relaxed">
                Membangun generasi Rabbani yang unggul dalam IMTAQ dan IPTEK
                melalui pendidikan berkualitas dan teknologi modern.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/register">
                  <Button className="bg-gradient-to-r from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-[#041E2B] font-bold text-base px-8 h-13 rounded-xl shadow-[0_0_30px_rgba(34,211,238,0.25)] hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] transition-all group">
                    Daftar Sekarang
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    variant="ghost"
                    className="text-cyan-100/70 hover:text-white border border-cyan-500/20 hover:border-cyan-500/40 hover:bg-white/5 font-semibold text-base px-8 h-13 rounded-xl transition-all"
                  >
                    Masuk Dashboard
                  </Button>
                </Link>
              </div>
            </div>

            {/* Floating Stats */}
            <div
              className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              {[
                {
                  label: "Santri Aktif",
                  value: santriCount + "+",
                  icon: Users,
                },
                { label: "Tahfidz Quran", value: "30+", icon: BookOpen },
                { label: "Tenaga Pengajar", value: "50+", icon: GraduationCap },
                { label: "Tahun Berdiri", value: "1839", icon: Star },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white/[0.03] backdrop-blur-sm border border-cyan-500/10 rounded-2xl p-4 hover:border-cyan-500/20 hover:bg-white/[0.05] transition-all group"
                >
                  <s.icon className="h-5 w-5 text-cyan-500/40 mb-2 group-hover:text-cyan-400 transition-colors" />
                  <p className="text-2xl font-black text-white">{s.value}</p>
                  <p className="text-[10px] text-cyan-500/50 uppercase font-bold tracking-widest">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <div className="w-5 h-8 border-2 border-cyan-500/30 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-cyan-400/50 rounded-full mt-1.5 animate-pulse" />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

          <div className="container px-4 md:px-6 relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-6">
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
                  Sistem Terpadu
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
                Fasilitas Digital{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Wali Santri
                </span>
              </h2>
              <p className="max-w-xl mx-auto text-cyan-100/40 text-base">
                Kemudahan pemantauan pendidikan dan administrasi santri dalam
                satu genggaman.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: BookOpen,
                  title: "Monitoring Hafalan",
                  desc: "Pantau progress hafalan Al-Quran putra-putri Anda secara real-time.",
                },
                {
                  icon: Wallet,
                  title: "Keuangan Digital",
                  desc: "Kelola tagihan dan tabungan santri dengan sistem cashless modern.",
                },
                {
                  icon: ShieldCheck,
                  title: "Kedisiplinan",
                  desc: "Sistem poin prestasi dan pelanggaran yang transparan.",
                },
                {
                  icon: LucideIcons.CalendarDays,
                  title: "E-Izin Digital",
                  desc: "Ajukan izin keluar/pulang santri secara online dari mana saja.",
                },
                {
                  icon: LucideIcons.BarChart3,
                  title: "Dashboard Performa",
                  desc: "Lihat ringkasan performa akademik dan kedisiplinan santri.",
                },
                {
                  icon: LucideIcons.Bell,
                  title: "Notifikasi Real-Time",
                  desc: "Dapatkan update terbaru tentang aktivitas santri langsung.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="group bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-6 hover:border-cyan-500/20 hover:bg-white/[0.04] transition-all hover:shadow-[0_0_40px_rgba(34,211,238,0.05)]"
                >
                  <div className="mb-4 p-3 rounded-xl bg-cyan-500/10 w-fit group-hover:bg-cyan-500/15 transition-colors">
                    <f.icon className="h-6 w-6 text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-sm text-cyan-100/40 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

          <div className="container px-4 md:px-6 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-6">
              Siap Bergabung dengan{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Keluarga Besar Kami?
              </span>
            </h2>
            <p className="max-w-xl mx-auto text-cyan-100/40 text-lg mb-10">
              Daftarkan putra-putri Anda sekarang dan wujudkan generasi Rabbani
              yang unggul dalam IMTAQ dan IPTEK.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button className="bg-gradient-to-r from-cyan-500 to-teal-400 text-[#041E2B] font-bold text-lg px-10 h-14 rounded-xl shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:shadow-[0_0_50px_rgba(34,211,238,0.5)] transition-all group">
                  Daftar Sekarang
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/kontak">
                <Button
                  variant="ghost"
                  className="text-cyan-100/70 border border-cyan-500/20 hover:border-cyan-500/40 hover:bg-white/5 font-semibold text-lg px-10 h-14 rounded-xl transition-all"
                >
                  Hubungi Kami
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

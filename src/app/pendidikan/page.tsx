"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  GraduationCap,
  BookOpen,
  School,
  Building2,
  Users,
  ChevronRight,
  Sparkles,
  Landmark,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Institution = {
  name: string;
  abbr: string;
  desc: string;
  akreditasi?: string;
  colors: string; // tailwind gradient for the badge
};

type Category = {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  color: string;
  gradient: string;
  institutions: Institution[];
};

const categories: Category[] = [
  {
    id: "dasar",
    title: "Pendidikan Dasar",
    subtitle: "Fondasi ilmu agama dan umum sejak dini",
    icon: BookOpen,
    color: "text-emerald-400",
    gradient: "from-emerald-500/10 to-emerald-500/5",
    institutions: [
      {
        name: "SD Zainul Hasan Genggong",
        abbr: "SD",
        desc: "Sekolah dasar umum dengan kurikulum nasional yang dipadukan dengan pendidikan pesantren dan tahfidz Al-Quran.",
        akreditasi: "Terakreditasi A",
        colors: "from-emerald-500 to-green-600",
      },
      {
        name: "MI Kholafiyah Syafi'iyah Zainul Hasan Genggong",
        abbr: "MI",
        desc: "Madrasah Ibtidaiyah yang mengutamakan pendidikan agama Islam berbasis kitab kuning dengan kurikulum Kementerian Agama.",
        akreditasi: "Terakreditasi A",
        colors: "from-teal-500 to-emerald-600",
      },
    ],
  },
  {
    id: "menengah",
    title: "Pendidikan Menengah",
    subtitle: "Jenjang menengah dengan beragam pilihan jalur studi",
    icon: School,
    color: "text-cyan-400",
    gradient: "from-cyan-500/10 to-cyan-500/5",
    institutions: [
      {
        name: "SMP Zainul Hasan 1 Genggong",
        abbr: "SMP",
        desc: "Sekolah menengah pertama dengan kurikulum nasional dan penguatan karakter berbasis pesantren.",
        akreditasi: "Terakreditasi A",
        colors: "from-blue-500 to-cyan-600",
      },
      {
        name: "SMP Unggulan Zainul Hasan",
        abbr: "SMP★",
        desc: "Program unggulan dengan kelas akselerasi, pembinaan olimpiade sains, dan tahfidz intensif.",
        akreditasi: "Terakreditasi A",
        colors: "from-indigo-500 to-blue-600",
      },
      {
        name: "MTs Zainul Hasan 1 Genggong",
        abbr: "MTs",
        desc: "Madrasah Tsanawiyah dengan kurikulum Kemenag yang diperkaya kajian kitab kuning dan bahasa Arab.",
        akreditasi: "Terakreditasi A",
        colors: "from-cyan-500 to-teal-600",
      },
      {
        name: "SMA Zainul Hasan 1 Genggong",
        abbr: "SMA",
        desc: "Sekolah menengah atas umum dengan program IPA, IPS, dan pendalaman agama.",
        akreditasi: "Terakreditasi A",
        colors: "from-sky-500 to-blue-600",
      },
      {
        name: "SMA Unggulan Zainul Hasan Genggong",
        abbr: "SMA★",
        desc: "Program unggulan SMA dengan fasilitas modern, pembinaan riset, dan persiapan perguruan tinggi terkemuka.",
        akreditasi: "Terakreditasi A",
        colors: "from-violet-500 to-indigo-600",
      },
      {
        name: "SMK Zainul Hasan Genggong",
        abbr: "SMK",
        desc: "Sekolah kejuruan dengan jurusan Teknik Komputer & Jaringan, serta Teknik Kendaraan Ringan untuk mencetak lulusan siap kerja.",
        akreditasi: "Terakreditasi B",
        colors: "from-orange-500 to-amber-600",
      },
      {
        name: "MA Zainul Hasan 1 Genggong",
        abbr: "MA",
        desc: "Madrasah Aliyah dengan program keagamaan, IPA, dan IPS berbasis kurikulum Kemenag.",
        akreditasi: "Terakreditasi A",
        colors: "from-green-500 to-emerald-600",
      },
      {
        name: "MA Model Zainul Hasan Genggong",
        abbr: "MA★",
        desc: "Madrasah Aliyah unggulan model dengan standar mutu tinggi, laboratorium lengkap, dan program riset santri.",
        akreditasi: "Terakreditasi A",
        colors: "from-teal-500 to-cyan-600",
      },
    ],
  },
  {
    id: "tinggi",
    title: "Pendidikan Tinggi",
    subtitle: "Perguruan tinggi di bawah naungan pesantren",
    icon: Building2,
    color: "text-blue-400",
    gradient: "from-blue-500/10 to-blue-500/5",
    institutions: [
      {
        name: "STIKES Hafshawaty Pesantren Zainul Hasan Genggong",
        abbr: "STIKES",
        desc: "Sekolah Tinggi Ilmu Kesehatan dengan program studi Keperawatan (S1 & D3), Kebidanan, dan Profesi Ners.",
        akreditasi: "Terakreditasi B",
        colors: "from-rose-500 to-pink-600",
      },
      {
        name: "INZAH — Institut Ilmu Keislaman Zainul Hasan",
        abbr: "INZAH",
        desc: "Institut yang menyelenggarakan program studi ilmu keislaman meliputi Pendidikan Agama Islam, Hukum Ekonomi Syariah, dan Komunikasi Penyiaran Islam.",
        akreditasi: "Terakreditasi B",
        colors: "from-blue-500 to-indigo-600",
      },
      {
        name: "STIH Zainul Hasan Genggong",
        abbr: "STIH",
        desc: "Sekolah Tinggi Ilmu Hukum yang mencetak sarjana hukum dengan pemahaman hukum positif dan hukum Islam.",
        akreditasi: "Terakreditasi B",
        colors: "from-amber-500 to-yellow-600",
      },
      {
        name: "STAI Zainul Hasan Genggong",
        abbr: "STAI",
        desc: "Sekolah Tinggi Agama Islam dengan fokus pada studi keislaman, pendidikan guru, dan pengembangan dakwah.",
        akreditasi: "Terdaftar",
        colors: "from-emerald-500 to-green-600",
      },
    ],
  },
  {
    id: "nonformal",
    title: "Pendidikan Non Formal",
    subtitle: "Pendidikan diniyah & madrasah tradisional pesantren",
    icon: Landmark,
    color: "text-amber-400",
    gradient: "from-amber-500/10 to-amber-500/5",
    institutions: [
      {
        name: "MADITA Zainul Hasan Genggong",
        abbr: "MDT",
        desc: "Madrasah Diniyah Takmiliyah yang menyelenggarakan pendidikan keagamaan meliputi kajian kitab kuning, nahwu sharaf, fiqih, tafsir, dan hadits.",
        colors: "from-yellow-500 to-orange-600",
      },
      {
        name: "Madrasah Cabang Pesantren Zainul Hasan Genggong",
        abbr: "PZH",
        desc: "Jaringan madrasah cabang yang tersebar di berbagai daerah sebagai perluasan dakwah dan pendidikan.",
        colors: "from-cyan-500 to-teal-600",
      },
    ],
  },
];

export default function PendidikanPage() {
  const [activeTab, setActiveTab] = useState("dasar");

  const activeCategory = categories.find((c) => c.id === activeTab)!;

  return (
    <div className="min-h-screen flex flex-col bg-[#041E2B]">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-20 pb-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#041E2B] via-[#062a38] to-[#041E2B]" />
          <div className="absolute top-20 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px]" />
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(34,211,238,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.3) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />

          <div className="relative z-10 container mx-auto px-4 pt-16 text-center">
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-6">
              <GraduationCap className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
                Lembaga Pendidikan
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4">
              Lembaga{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Pendidikan
              </span>
            </h1>
            <p className="text-lg text-cyan-100/40 max-w-2xl mx-auto">
              Pesantren Zainul Hasan Genggong menaungi beragam lembaga
              pendidikan dari tingkat dasar hingga perguruan tinggi, memadukan
              ilmu agama dan umum.
            </p>

            <div className="flex items-center justify-center gap-2 mt-8 text-xs text-cyan-500/50">
              <a href="/" className="hover:text-cyan-400 transition-colors">
                Beranda
              </a>
              <ChevronRight className="h-3 w-3" />
              <span className="text-cyan-400 font-semibold">Pendidikan</span>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="relative -mt-1">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-10">
              {[
                { value: "16+", label: "Lembaga Pendidikan", icon: School },
                { value: "5000+", label: "Santri & Siswa", icon: Users },
                { value: "4", label: "Perguruan Tinggi", icon: Building2 },
                { value: "185+", label: "Tahun Berdiri", icon: Sparkles },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white/[0.03] border border-cyan-500/10 rounded-2xl p-5 text-center hover:border-cyan-500/20 transition-all group"
                >
                  <s.icon className="h-5 w-5 text-cyan-500/40 mx-auto mb-2 group-hover:text-cyan-400 transition-colors" />
                  <p className="text-2xl font-black text-white">{s.value}</p>
                  <p className="text-[10px] text-cyan-500/50 uppercase font-bold tracking-widest">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Category Tabs + Content */}
        <section className="py-16 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4">
            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all",
                    activeTab === cat.id
                      ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.1)]"
                      : "text-cyan-100/40 hover:text-cyan-100/70 border border-transparent hover:border-cyan-500/10 hover:bg-white/[0.02]",
                  )}
                >
                  <cat.icon className="h-4 w-4" />
                  {cat.title}
                </button>
              ))}
            </div>

            {/* Active Category Header */}
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                {activeCategory.title}
              </h2>
              <p className="text-cyan-100/40 mt-2 text-sm">
                {activeCategory.subtitle}
              </p>
            </div>

            {/* Institution Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              {activeCategory.institutions.map((inst) => (
                <div
                  key={inst.name}
                  className={cn(
                    "group bg-gradient-to-br border border-cyan-500/10 rounded-2xl p-6 hover:border-cyan-500/25 transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.06)]",
                    activeCategory.gradient,
                  )}
                >
                  <div className="flex items-start gap-4">
                    {/* Logo Badge */}
                    <div
                      className={cn(
                        "w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300",
                        inst.colors,
                      )}
                    >
                      <span className="text-white font-black text-xs tracking-tight drop-shadow-md">
                        {inst.abbr}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors leading-tight">
                        {inst.name}
                      </h3>
                      {inst.akreditasi && (
                        <span className="inline-block mt-1.5 text-[9px] font-bold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full">
                          {inst.akreditasi}
                        </span>
                      )}
                      <p className="text-sm text-cyan-100/40 mt-2 leading-relaxed">
                        {inst.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Kurikulum Section */}
        <section className="py-20 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-8 hover:border-cyan-500/20 transition-all">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 bg-cyan-500/10 rounded-xl">
                    <BookOpen className="h-6 w-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-black text-white">
                    Kurikulum Berbasis Pesantren
                  </h3>
                </div>
                <p className="text-sm text-cyan-100/40 leading-relaxed mb-4">
                  Seluruh lembaga pendidikan menerapkan Kurikulum Berbasis
                  Pesantren (KBP) yang memadukan kurikulum nasional dengan
                  kurikulum kepesantrenan, menghasilkan lulusan yang kompeten
                  dalam ilmu umum sekaligus berakhlakul karimah.
                </p>
                <ul className="space-y-2">
                  {[
                    "Tahfidz Al-Quran",
                    "Kajian Kitab Kuning",
                    "Bahasa Arab & Inggris",
                    "Pembinaan Karakter",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-cyan-100/50"
                    >
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-8 hover:border-cyan-500/20 transition-all">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 bg-teal-500/10 rounded-xl">
                    <Sparkles className="h-6 w-6 text-teal-400" />
                  </div>
                  <h3 className="text-xl font-black text-white">
                    Satlogi Santri
                  </h3>
                </div>
                <p className="text-sm text-cyan-100/40 leading-relaxed mb-4">
                  Tujuh prinsip dasar yang menjadi landasan pembentukan karakter
                  santri Pesantren Zainul Hasan Genggong dalam menjalani
                  kehidupan sehari-hari.
                </p>
                <ul className="space-y-2">
                  {[
                    "Ketaqwaan kepada Allah SWT",
                    "Keilmuan yang bermanfaat",
                    "Kemandirian hidup",
                    "Kepemimpinan yang bijak",
                    "Persaudaraan sesama muslim",
                    "Pengabdian kepada masyarakat",
                    "Cinta tanah air",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-cyan-100/50"
                    >
                      <div className="w-1.5 h-1.5 bg-teal-400 rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight mb-4">
              Tertarik Mendaftarkan{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Putra-Putri Anda?
              </span>
            </h2>
            <p className="text-cyan-100/40 max-w-lg mx-auto mb-8">
              Bergabunglah dengan keluarga besar Pesantren Zainul Hasan Genggong
              dan wujudkan generasi Rabbani yang berilmu dan berakhlak.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/register">
                <Button className="bg-gradient-to-r from-cyan-500 to-teal-400 text-[#041E2B] font-bold px-8 h-12 rounded-xl shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)] transition-all group">
                  Daftar Sekarang
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/kontak">
                <Button
                  variant="ghost"
                  className="text-cyan-100/70 border border-cyan-500/20 hover:border-cyan-500/40 hover:bg-white/5 font-semibold px-8 h-12 rounded-xl transition-all"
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

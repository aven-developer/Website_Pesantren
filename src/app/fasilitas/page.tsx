"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  ChevronRight,
  Sparkles,
  Building,
  BookOpen,
  Wifi,
  Utensils,
  Dumbbell,
  Stethoscope,
  Droplets,
  Trees,
  MonitorSmartphone,
  Shirt,
  ShieldCheck,
  Music,
  Microscope,
  Home,
  Car,
  Coffee,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Facility = {
  name: string;
  desc: string;
  icon: any;
  color: string;
  bgColor: string;
};

const facilityCategories = [
  {
    id: "utama",
    label: "Fasilitas Utama",
    facilities: [
      {
        name: "Masjid Jami'",
        desc: "Masjid utama pesantren berkapasitas 3.000+ jamaah, digunakan untuk sholat berjamaah, kajian kitab kuning, dan kegiatan keagamaan rutin.",
        icon: Building,
        color: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
      },
      {
        name: "Asrama Santri Putra & Putri",
        desc: "Asrama terpisah putra dan putri dengan sistem pengawasan 24 jam, dilengkapi tempat tidur, lemari, dan area belajar.",
        icon: Home,
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
      },
      {
        name: "Gedung Sekolah & Madrasah",
        desc: "Ruang kelas ber-AC dengan whiteboard interaktif untuk jenjang SD hingga Perguruan Tinggi.",
        icon: GraduationCap,
        color: "text-cyan-400",
        bgColor: "bg-cyan-500/10",
      },
      {
        name: "Perpustakaan",
        desc: "Koleksi 15.000+ buku mencakup kitab kuning klasik, literasi umum, jurnal akademik, dan area baca yang nyaman.",
        icon: BookOpen,
        color: "text-amber-400",
        bgColor: "bg-amber-500/10",
      },
    ] as Facility[],
  },
  {
    id: "penunjang",
    label: "Sarana Penunjang",
    facilities: [
      {
        name: "Laboratorium IPA & Komputer",
        desc: "Lab IPA lengkap dengan peralatan praktikum dan Lab Komputer dengan 60+ unit PC dan koneksi internet.",
        icon: Microscope,
        color: "text-violet-400",
        bgColor: "bg-violet-500/10",
      },
      {
        name: "Jaringan Internet & WiFi",
        desc: "Hotspot WiFi tersedia di area belajar, perpustakaan, dan ruang guru untuk mendukung pembelajaran digital.",
        icon: Wifi,
        color: "text-sky-400",
        bgColor: "bg-sky-500/10",
      },
      {
        name: "Studio Multimedia",
        desc: "Ruang produksi konten dakwah digital dilengkapi perangkat editing video, podcasting, dan streaming.",
        icon: MonitorSmartphone,
        color: "text-pink-400",
        bgColor: "bg-pink-500/10",
      },
      {
        name: "Laboratorium Bahasa",
        desc: "Lab bahasa untuk penguatan kemampuan bahasa Arab dan bahasa Inggris santri dengan metode audio-visual.",
        icon: Music,
        color: "text-indigo-400",
        bgColor: "bg-indigo-500/10",
      },
    ] as Facility[],
  },
  {
    id: "kesehatan",
    label: "Kesehatan & Olahraga",
    facilities: [
      {
        name: "Klinik Kesehatan Pesantren",
        desc: "Klinik 24 jam dengan tenaga medis profesional, ruang periksa, apotek, dan ambulans darurat.",
        icon: Stethoscope,
        color: "text-red-400",
        bgColor: "bg-red-500/10",
      },
      {
        name: "Lapangan Olahraga",
        desc: "Lapangan futsal, bola voli, bulu tangkis, dan trek lari. Digunakan untuk kegiatan olahraga rutin dan kompetisi antar-asrama.",
        icon: Dumbbell,
        color: "text-orange-400",
        bgColor: "bg-orange-500/10",
      },
      {
        name: "Aula Serbaguna",
        desc: "Aula berkapasitas 2.000 orang untuk Haflatul Imtihan, seminar, wisuda, dan acara besar pesantren.",
        icon: Building,
        color: "text-teal-400",
        bgColor: "bg-teal-500/10",
      },
      {
        name: "Sumber Air Bersih",
        desc: "Sistem pengelolaan air bersih mandiri dengan sumur bor dan tandon penampungan untuk kebutuhan seluruh pesantren.",
        icon: Droplets,
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
      },
    ] as Facility[],
  },
  {
    id: "kehidupan",
    label: "Kehidupan Santri",
    facilities: [
      {
        name: "Dapur & Kantin Pesantren",
        desc: "Dapur umum menyediakan makan 3x sehari bagi santri. Dilengkapi kantin dengan menu variatif dan harga terjangkau.",
        icon: Utensils,
        color: "text-yellow-400",
        bgColor: "bg-yellow-500/10",
      },
      {
        name: "Laundry Pesantren",
        desc: "Layanan cuci pakaian santri yang dikelola secara profesional untuk menjaga kebersihan dan kerapihan.",
        icon: Shirt,
        color: "text-purple-400",
        bgColor: "bg-purple-500/10",
      },
      {
        name: "Koperasi Santri",
        desc: "Unit usaha milik pesantren menyediakan kebutuhan sehari-hari santri mulai dari alat tulis hingga makanan ringan.",
        icon: Coffee,
        color: "text-amber-400",
        bgColor: "bg-amber-500/10",
      },
      {
        name: "Area Parkir & Keamanan",
        desc: "Area parkir luas untuk kendaraan wali santri dengan pos keamanan dan CCTV 24 jam di seluruh lingkungan pesantren.",
        icon: ShieldCheck,
        color: "text-green-400",
        bgColor: "bg-green-500/10",
      },
    ] as Facility[],
  },
  {
    id: "lingkungan",
    label: "Lingkungan",
    facilities: [
      {
        name: "Taman & Ruang Terbuka Hijau",
        desc: "Area taman asri di sekitar pesantren sebagai tempat bersantai, membaca, dan menikmati udara segar.",
        icon: Trees,
        color: "text-lime-400",
        bgColor: "bg-lime-500/10",
      },
      {
        name: "Area Parkir Kendaraan",
        desc: "Tempat parkir luas dan teratur untuk mobil dan motor wali santri saat kunjungan.",
        icon: Car,
        color: "text-slate-400",
        bgColor: "bg-slate-500/10",
      },
    ] as Facility[],
  },
];

export default function FasilitasPage() {
  const [activeTab, setActiveTab] = useState("utama");

  const activeCat = facilityCategories.find((c) => c.id === activeTab)!;

  return (
    <div className="min-h-screen flex flex-col bg-[#041E2B]">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-20 pb-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#041E2B] via-[#062a38] to-[#041E2B]" />
          <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px]" />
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
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
                Sarana & Prasarana
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4">
              Fasilitas{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Pesantren
              </span>
            </h1>
            <p className="text-lg text-cyan-100/40 max-w-2xl mx-auto">
              Lingkungan belajar yang nyaman dan lengkap untuk menunjang
              pendidikan, ibadah, dan kehidupan sehari-hari santri Pesantren
              Zainul Hasan Genggong.
            </p>

            <div className="flex items-center justify-center gap-2 mt-8 text-xs text-cyan-500/50">
              <a href="/" className="hover:text-cyan-400 transition-colors">
                Beranda
              </a>
              <ChevronRight className="h-3 w-3" />
              <span className="text-cyan-400 font-semibold">Fasilitas</span>
            </div>
          </div>
        </section>

        {/* Stats Highlight */}
        <section className="relative -mt-1">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4 py-10">
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {facilityCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={cn(
                    "py-3 px-3 rounded-xl text-xs font-bold transition-all text-center",
                    activeTab === cat.id
                      ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.08)]"
                      : "bg-white/[0.02] text-cyan-100/40 border border-cyan-500/5 hover:border-cyan-500/15 hover:text-cyan-100/60",
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities Grid */}
        <section className="pb-20 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                {activeCat.label}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              {activeCat.facilities.map((f) => (
                <div
                  key={f.name}
                  className="group bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-6 hover:border-cyan-500/25 transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.06)]"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300",
                        f.bgColor,
                      )}
                    >
                      <f.icon className={cn("h-7 w-7", f.color)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors leading-tight">
                        {f.name}
                      </h3>
                      <p className="text-sm text-cyan-100/40 mt-2 leading-relaxed">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* All Facilities Overview */}
        <section className="py-20 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                Ringkasan{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Seluruh Fasilitas
                </span>
              </h2>
              <p className="text-cyan-100/40 mt-2 text-sm">
                {facilityCategories.reduce(
                  (sum, c) => sum + c.facilities.length,
                  0,
                )}{" "}
                fasilitas tersedia untuk menunjang kegiatan santri
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-w-5xl mx-auto">
              {facilityCategories.flatMap((cat) =>
                cat.facilities.map((f) => (
                  <div
                    key={f.name}
                    className="group bg-white/[0.02] border border-cyan-500/8 rounded-xl p-4 text-center hover:border-cyan-500/20 hover:bg-white/[0.04] transition-all cursor-default"
                  >
                    <div
                      className={cn(
                        "w-10 h-10 mx-auto rounded-xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform",
                        f.bgColor,
                      )}
                    >
                      <f.icon className={cn("h-5 w-5", f.color)} />
                    </div>
                    <p className="text-[10px] font-bold text-cyan-100/60 leading-tight group-hover:text-cyan-400 transition-colors">
                      {f.name}
                    </p>
                  </div>
                )),
              )}
            </div>
          </div>
        </section>

        {/* Info Banner */}
        <section className="py-16 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto bg-gradient-to-br from-cyan-500/10 to-teal-500/5 border border-cyan-500/15 rounded-2xl p-8 text-center">
              <h3 className="text-xl font-black text-white mb-3">
                Ingin Melihat Langsung?
              </h3>
              <p className="text-sm text-cyan-100/40 mb-6 max-w-lg mx-auto">
                Kami mempersilakan orang tua dan calon santri untuk berkunjung
                langsung ke Pesantren Zainul Hasan Genggong dan melihat
                fasilitas secara nyata.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="/kontak">
                  <button className="bg-gradient-to-r from-cyan-500 to-teal-400 text-[#041E2B] font-bold px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all text-sm">
                    Jadwalkan Kunjungan
                  </button>
                </a>
                <a
                  href="https://maps.google.com/?q=Pesantren+Zainul+Hasan+Genggong"
                  target="_blank"
                >
                  <button className="text-cyan-100/70 border border-cyan-500/20 hover:border-cyan-500/40 hover:bg-white/5 font-semibold px-6 py-3 rounded-xl transition-all text-sm">
                    Lihat di Google Maps
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

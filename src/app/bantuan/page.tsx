"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  ChevronRight,
  HelpCircle,
  Search,
  BookOpen,
  CreditCard,
  User,
  MessageCircle,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Input } from "@/components/ui/input";

const faqs = [
  {
    kategori: "Pendaftaran",
    icon: User,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    pertanyaan: [
      {
        q: "Bagaimana cara mendaftar santri baru?",
        a: "Pendaftaran dapat dilakukan secara online melalui website ini pada menu Pendaftaran atau datang langsung ke kantor sekretariat pendaftaran di pondok pesantren.",
      },
      {
        q: "Apa saja syarat pendaftaran yang harus disiapkan?",
        a: "Syarat umum meliputi fotokopi KK, Akta Kelahiran, Ijazah terakhir, pas foto, dan kartu keluarga (dokumen asli harap ditunjukkan).",
      },
    ],
  },
  {
    kategori: "Pembayaran",
    icon: CreditCard,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    pertanyaan: [
      {
        q: "Bagaimana cara membayar SPP bulanan?",
        a: "Pembayaran SPP dapat dilakukan melalui transfer bank ke rekening resmi pondok pesantren, melalui virtual account di dashboard wali santri, atau dibayar tunai ke bagian keuangan pondok.",
      },
      {
        q: "Apakah ada rincian biaya awal masuk?",
        a: "Rincian biaya awal masuk (seperti uang pangkal, seragam, kasur, dsb.) dapat dilihat secara lengkap pada rincian saat mengakses menu formulir pendaftaran.",
      },
    ],
  },
  {
    kategori: "Akademik & Pendidikan",
    icon: BookOpen,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    pertanyaan: [
      {
        q: "Apa saja tingkat pendidikan yang tersedia?",
        a: "Kami menyediakan pendidikan formal tingkat SMP, MTs, MA, SMA, dan SMK dengan memadukan kurikulum pesantren salaf (mengaji kitab kuning) dan modern.",
      },
      {
        q: "Bagaimana cara melihat rapor, absensi, atau tahfidz santri?",
        a: "Wali santri dapat mengakses menu Dashboard akademik pada website ini untuk memantau nilai ujian, absensi kehadiran, dan perkembangan hafalan Qur'an secara real-time.",
      },
    ],
  },
  {
    kategori: "Umum & Aturan",
    icon: HelpCircle,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    pertanyaan: [
      {
        q: "Bagaimana aturan waktu kunjungan (sambang) santri?",
        a: "Waktu kunjungan wali santri biasanya diadakan setiap hari Jumat atau libur nasional yang ditentukan, mulai pukul 08.00 hingga 16.00 WIB. Diluar waktu tersebut izin khusus diperlukan.",
      },
      {
        q: "Apakah santri diperbolehkan membawa gadget/HP?",
        a: "Tidak, demi menjaga fokus pendidikan dan ibadah, santri tidak diperbolehkan membawa alat komunikasi elektronik apapun (HP/Gadget). Komunikasi bisa melalui fasilitas telepon pesantren.",
      },
      {
        q: "Apakah pesantren menyediakan fasilitas kesehatan?",
        a: "Ya, kami memiliki Pos Kesehatan Pesantren (Poskestren) yang buka 24 jam dengan petugas medis siaga, serta bekerjasama dengan puskesmas/rumah sakit terdekat.",
      },
    ],
  },
];

export default function BantuanPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeKategori, setActiveKategori] = useState<string>("Semua");
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const toggleFaq = (qs: string) => {
    setOpenFaq(openFaq === qs ? null : qs);
  };

  const filteredFaqs = faqs
    .map((group) => {
      return {
        ...group,
        pertanyaan: group.pertanyaan.filter(
          (p) =>
            p.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.a.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      };
    })
    .filter((group) => {
      if (activeKategori !== "Semua" && group.kategori !== activeKategori)
        return false;
      return group.pertanyaan.length > 0;
    });

  return (
    <div className="min-h-screen flex flex-col bg-[#041E2B]">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-20 pb-20 overflow-hidden">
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
              <HelpCircle className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
                Informasi & Solusi
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4">
              Pusat{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Bantuan
              </span>
            </h1>
            <p className="text-lg text-cyan-100/40 max-w-2xl mx-auto mb-8">
              Temukan jawaban atas pertanyaan seputar pendaftaran, biaya, sistem
              akademik, dan aturan pondok pesantren secara lengkap di sini.
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-cyan-500/50 group-focus-within:text-cyan-400 transition-colors" />
              </div>
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari topik atau kata kunci bantuan..."
                className="w-full bg-white/[0.03] border-cyan-500/20 text-cyan-100 placeholder:text-cyan-500/30 h-14 pl-12 rounded-2xl focus:border-cyan-500/50 text-base shadow-[0_4px_20px_-4px_rgba(34,211,238,0.1)] focus:shadow-[0_4px_30px_-4px_rgba(34,211,238,0.2)] transition-all"
              />
            </div>

            <div className="flex items-center justify-center gap-2 mt-8 text-xs text-cyan-500/50">
              <a href="/" className="hover:text-cyan-400 transition-colors">
                Beranda
              </a>
              <ChevronRight className="h-3 w-3" />
              <span className="text-cyan-400 font-semibold">Bantuan</span>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="relative -mt-1 pb-20">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-8 max-w-6xl">
            {/* Sidebar Kategori */}
            <div className="w-full lg:w-1/4">
              <div className="sticky top-28 bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-4 lg:p-6">
                <h3 className="text-xs uppercase font-bold text-cyan-100/60 tracking-widest mb-4">
                  Kategori
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setActiveKategori("Semua")}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3",
                      activeKategori === "Semua"
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                        : "text-cyan-100/60 hover:bg-white/[0.02] hover:text-cyan-100 border border-transparent",
                    )}
                  >
                    <HelpCircle className="h-4 w-4" />
                    Semua Topik
                  </button>
                  {faqs.map((f) => (
                    <button
                      key={f.kategori}
                      onClick={() => setActiveKategori(f.kategori)}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3",
                        activeKategori === f.kategori
                          ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                          : "text-cyan-100/60 hover:bg-white/[0.02] hover:text-cyan-100 border border-transparent",
                      )}
                    >
                      <f.icon className="h-4 w-4" />
                      {f.kategori}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQ List */}
            <div className="w-full lg:w-3/4 space-y-8">
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-16 bg-white/[0.02] border border-cyan-500/10 rounded-2xl">
                  <Search className="h-10 w-10 text-cyan-500/20 mx-auto mb-4" />
                  <p className="text-cyan-100/60 text-sm">
                    Topik yang Anda cari tidak ditemukan.
                  </p>
                  <p className="text-cyan-100/40 text-xs mt-2">
                    Coba gunakan kata kunci lain.
                  </p>
                </div>
              ) : (
                filteredFaqs.map((group) => (
                  <div
                    key={group.kategori}
                    className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center border",
                          group.bg,
                          group.border,
                        )}
                      >
                        <group.icon className={cn("h-4 w-4", group.color)} />
                      </div>
                      <h2 className="text-xl font-bold text-white">
                        {group.kategori}
                      </h2>
                    </div>

                    <div className="space-y-3">
                      {group.pertanyaan.map((p) => {
                        const isOpen = openFaq === p.q;
                        return (
                          <div
                            key={p.q}
                            className={cn(
                              "bg-white/[0.02] border transition-all rounded-2xl overflow-hidden cursor-pointer",
                              isOpen
                                ? "border-cyan-500/40 shadow-[0_0_15px_rgba(34,211,238,0.1)] bg-white/[0.04]"
                                : "border-cyan-500/10 hover:border-cyan-500/30 hover:bg-white/[0.04]",
                            )}
                            onClick={() => toggleFaq(p.q)}
                          >
                            <div className="p-5 flex justify-between items-center gap-4">
                              <h4
                                className={cn(
                                  "font-medium",
                                  isOpen ? "text-cyan-300" : "text-cyan-100",
                                )}
                              >
                                {p.q}
                              </h4>
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 text-cyan-500/50 transition-transform duration-300 shrink-0",
                                  isOpen && "rotate-180",
                                )}
                              />
                            </div>
                            <div
                              className={cn(
                                "grid transition-all duration-300 ease-in-out",
                                isOpen
                                  ? "grid-rows-[1fr] opacity-100"
                                  : "grid-rows-[0fr] opacity-0",
                              )}
                            >
                              <div className="overflow-hidden">
                                <p className="px-5 pb-5 text-sm text-cyan-100/60 leading-relaxed border-t border-cyan-500/10 pt-4 mt-1">
                                  {p.a}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Cta Section */}
        <section className="py-20 relative bg-[#062a38]/40 border-t border-cyan-500/10">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="h-8 w-8 text-cyan-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Masih Butuh Bantuan?
            </h2>
            <p className="text-cyan-100/60 mb-8 text-sm leading-relaxed">
              Jika Anda tidak menemukan jawaban atas pertanyaan Anda, silakan
              hubungi tim kami. Kami siap membantu Anda terkait informasi pondok
              pesantren.
            </p>
            <a
              href="/kontak"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-[#041E2B] font-bold shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:-translate-y-1 transition-all duration-300"
            >
              Hubungi Kami Sekarang
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

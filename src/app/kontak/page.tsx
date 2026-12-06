"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ChevronRight,
  Sparkles,
  MessageCircle,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function KontakPage() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    telpon: "",
    siapa: "",
    keperluan: "",
    pesan: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate sending
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({
        nama: "",
        email: "",
        telpon: "",
        siapa: "",
        keperluan: "",
        pesan: "",
      });
      setTimeout(() => setSent(false), 5000);
    }, 1500);
  };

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
              <MessageCircle className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
                Hubungi Kami
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4">
              Kontak{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Pesantren
              </span>
            </h1>
            <p className="text-lg text-cyan-100/40 max-w-2xl mx-auto">
              Silakan hubungi kami untuk informasi pendaftaran, kunjungan, atau
              pertanyaan lainnya seputar Pesantren Zainul Hasan Genggong.
            </p>

            <div className="flex items-center justify-center gap-2 mt-8 text-xs text-cyan-500/50">
              <a href="/" className="hover:text-cyan-400 transition-colors">
                Beranda
              </a>
              <ChevronRight className="h-3 w-3" />
              <span className="text-cyan-400 font-semibold">Kontak</span>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="relative -mt-1">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {[
                {
                  icon: MapPin,
                  label: "Alamat",
                  value:
                    "PIP Lt. 1, PZH Genggong, Pajarakan, Probolinggo, Jawa Timur 67281",
                  color: "text-emerald-400",
                  bg: "bg-emerald-500/10",
                },
                {
                  icon: Phone,
                  label: "Hotline",
                  value: "(0335) 842 241 – 842 248",
                  color: "text-cyan-400",
                  bg: "bg-cyan-500/10",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "info@pzhgenggong.or.id",
                  color: "text-blue-400",
                  bg: "bg-blue-500/10",
                },
                {
                  icon: Clock,
                  label: "Jam Operasional",
                  value: "Setiap Hari, 07.00 – 17.00 WIB",
                  color: "text-amber-400",
                  bg: "bg-amber-500/10",
                },
              ].map((c) => (
                <div
                  key={c.label}
                  className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-5 hover:border-cyan-500/20 transition-all group"
                >
                  <div
                    className={cn(
                      "w-11 h-11 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform",
                      c.bg,
                    )}
                  >
                    <c.icon className={cn("h-5 w-5", c.color)} />
                  </div>
                  <p className="text-[10px] text-cyan-500/50 uppercase font-bold tracking-widest mb-1">
                    {c.label}
                  </p>
                  <p className="text-sm text-cyan-100/70 font-medium leading-relaxed">
                    {c.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form + Map */}
        <section className="py-16 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Contact Form */}
              <div className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-6 md:p-8">
                <h2 className="text-xl font-black text-white mb-1">
                  Kirim Pesan
                </h2>
                <p className="text-xs text-cyan-100/40 mb-6">
                  Lengkapi form di bawah ini. Pesan Anda akan kami balas via
                  email.
                </p>

                {sent && (
                  <div className="mb-6 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-sm text-emerald-400 font-medium">
                    ✅ Pesan berhasil dikirim! Kami akan segera membalas via
                    email.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-[10px] uppercase font-bold text-cyan-100/60 tracking-widest">
                        Nama Lengkap *
                      </Label>
                      <Input
                        required
                        placeholder="Nama Anda"
                        value={form.nama}
                        onChange={(e) =>
                          setForm({ ...form, nama: e.target.value })
                        }
                        className="bg-white/[0.03] border-cyan-500/15 text-cyan-100 placeholder:text-cyan-800 h-11 rounded-xl focus:border-cyan-500/40"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[10px] uppercase font-bold text-cyan-100/60 tracking-widest">
                        Email *
                      </Label>
                      <Input
                        required
                        type="email"
                        placeholder="email@contoh.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="bg-white/[0.03] border-cyan-500/15 text-cyan-100 placeholder:text-cyan-800 h-11 rounded-xl focus:border-cyan-500/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-[10px] uppercase font-bold text-cyan-100/60 tracking-widest">
                        Nomor Telepon *
                      </Label>
                      <Input
                        required
                        placeholder="08xxxxxxxxxx"
                        value={form.telpon}
                        onChange={(e) =>
                          setForm({ ...form, telpon: e.target.value })
                        }
                        className="bg-white/[0.03] border-cyan-500/15 text-cyan-100 placeholder:text-cyan-800 h-11 rounded-xl focus:border-cyan-500/40"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-[10px] uppercase font-bold text-cyan-100/60 tracking-widest">
                        Siapa Anda
                      </Label>
                      <select
                        value={form.siapa}
                        onChange={(e) =>
                          setForm({ ...form, siapa: e.target.value })
                        }
                        className="w-full h-11 rounded-xl bg-white/[0.03] border border-cyan-500/15 text-cyan-100 px-3 text-sm focus:outline-none focus:border-cyan-500/40"
                      >
                        <option value="" className="bg-[#062030]">
                          — Pilih —
                        </option>
                        <option value="santri" className="bg-[#062030]">
                          Santri
                        </option>
                        <option value="walisantri" className="bg-[#062030]">
                          Wali Santri
                        </option>
                        <option value="masyarakat" className="bg-[#062030]">
                          Masyarakat Umum
                        </option>
                        <option value="alumni" className="bg-[#062030]">
                          Alumni
                        </option>
                        <option value="lainnya" className="bg-[#062030]">
                          Lainnya
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-[10px] uppercase font-bold text-cyan-100/60 tracking-widest">
                      Keperluan
                    </Label>
                    <Input
                      placeholder="Contoh: Informasi Pendaftaran"
                      value={form.keperluan}
                      onChange={(e) =>
                        setForm({ ...form, keperluan: e.target.value })
                      }
                      className="bg-white/[0.03] border-cyan-500/15 text-cyan-100 placeholder:text-cyan-800 h-11 rounded-xl focus:border-cyan-500/40"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-[10px] uppercase font-bold text-cyan-100/60 tracking-widest">
                      Pesan *
                    </Label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tuliskan pesan Anda di sini..."
                      value={form.pesan}
                      onChange={(e) =>
                        setForm({ ...form, pesan: e.target.value })
                      }
                      className="w-full rounded-xl bg-white/[0.03] border border-cyan-500/15 text-cyan-100 placeholder:text-cyan-800 px-3 py-2.5 text-sm focus:outline-none focus:border-cyan-500/40 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={sending}
                    className="w-full bg-gradient-to-r from-cyan-500 to-teal-400 text-[#041E2B] font-bold h-12 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all disabled:opacity-50"
                  >
                    {sending ? (
                      <span className="flex items-center gap-2">
                        <div className="h-4 w-4 border-2 border-[#041E2B] border-t-transparent rounded-full animate-spin" />
                        Mengirim...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-4 w-4" /> Kirim Pesan
                      </span>
                    )}
                  </Button>
                </form>
              </div>

              {/* Map + Social */}
              <div className="space-y-5">
                {/* Google Maps Embed */}
                <div className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.123!2d113.4276!3d-7.7401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7e2a3b3f5c5e7%3A0x1234567890abcdef!2sPesantren%20Zainul%20Hasan%20Genggong!5e0!3m2!1sid!2sid!4v1700000000000"
                    width="100%"
                    height="320"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                  />
                </div>

                {/* Quick Contact */}
                <div className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-6">
                  <h3 className="text-base font-bold text-white mb-4">
                    Hubungi Langsung
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="https://wa.me/6281234567890"
                      target="_blank"
                      className="flex items-center gap-3 p-3 rounded-xl bg-green-500/10 border border-green-500/15 hover:border-green-500/30 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <MessageCircle className="h-5 w-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-green-400">
                          WhatsApp
                        </p>
                        <p className="text-[10px] text-cyan-100/40">
                          Chat langsung dengan kami
                        </p>
                      </div>
                    </a>

                    <a
                      href="tel:0335842241"
                      className="flex items-center gap-3 p-3 rounded-xl bg-blue-500/10 border border-blue-500/15 hover:border-blue-500/30 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Phone className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-blue-400">
                          Telepon
                        </p>
                        <p className="text-[10px] text-cyan-100/40">
                          (0335) 842 241 – 842 248
                        </p>
                      </div>
                    </a>

                    <a
                      href="mailto:info@pzhgenggong.or.id"
                      className="flex items-center gap-3 p-3 rounded-xl bg-purple-500/10 border border-purple-500/15 hover:border-purple-500/30 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Mail className="h-5 w-5 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-purple-400">
                          Email
                        </p>
                        <p className="text-[10px] text-cyan-100/40">
                          info@pzhgenggong.or.id
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Social Media */}
                <div className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-6">
                  <h3 className="text-base font-bold text-white mb-4">
                    Media Sosial
                  </h3>
                  <div className="flex gap-3">
                    {[
                      {
                        icon: Facebook,
                        label: "Facebook",
                        href: "https://www.facebook.com/pzhgenggong",
                        color:
                          "bg-blue-600/20 text-blue-400 border-blue-500/20 hover:border-blue-500/40",
                      },
                      {
                        icon: Instagram,
                        label: "Instagram",
                        href: "https://www.instagram.com/pzhgenggong",
                        color:
                          "bg-pink-600/20 text-pink-400 border-pink-500/20 hover:border-pink-500/40",
                      },
                      {
                        icon: Youtube,
                        label: "YouTube",
                        href: "https://www.youtube.com/@pzhgenggong",
                        color:
                          "bg-red-600/20 text-red-400 border-red-500/20 hover:border-red-500/40",
                      },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        className={cn(
                          "flex-1 flex flex-col items-center gap-2 p-3 rounded-xl border transition-all group",
                          s.color,
                        )}
                      >
                        <s.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-bold">{s.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

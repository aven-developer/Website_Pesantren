"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  BookOpen,
  MapPin,
  Calendar,
  Users,
  GraduationCap,
  Star,
  ChevronRight,
  Landmark,
  ScrollText,
  Sparkles,
  Target,
  Eye,
  Heart,
} from "lucide-react";
import { cn } from "@/lib/utils";

const timeline = [
  {
    year: "1839 M",
    hijri: "1250 H",
    title: "Pendirian Pondok Pesantren Genggong",
    desc: 'KH. Zainul Abidin mendirikan Pondok Pesantren Genggong di Desa Karangbong, Kecamatan Pajarakan, Kabupaten Probolinggo. Nama "Genggong" berasal dari sekuntum bunga yang tumbuh di sekitar pesantren yang digunakan masyarakat untuk rias manten dan khitan.',
    icon: Landmark,
  },
  {
    year: "1839–1952",
    hijri: "113 Tahun",
    title: "Era Pondok Genggong",
    desc: "Nama Pondok Genggong diabadikan sejak kepemimpinan KH. Zainul Abidin sampai dengan kepemimpinan KH. Moh. Hasan selama 113 tahun.",
    icon: ScrollText,
  },
  {
    year: "1952 M",
    hijri: "",
    title: "Asrama Pelajar Islam Genggong (APIG)",
    desc: "Pada masa kepemimpinan KH. Hasan Saifourridzall, Pondok Pesantren Genggong diganti dengan nama Asrama Pelajar Islam Genggong (APIG) melihat semakin tingginya minat masyarakat untuk belajar di pesantren.",
    icon: GraduationCap,
  },
  {
    year: "1959 M",
    hijri: "1 Muharrom 1379 H",
    title: "Pesantren Zainul Hasan Genggong",
    desc: "KH. Hasan Saifourridzall menetapkan nama Pesantren Zainul Hasan Genggong, mengabadikan kedua nama pendiri pesantren: KH. Zainul Abidin dan KH. Mohammad Hasan.",
    icon: Star,
  },
];

const visiMisi = {
  visi: "Mewujudkan Pondok Pesantren yang melahirkan generasi Rabbani, berakhlakul karimah, berilmu amaliyah, dan beramal ilmiyah.",
  misi: [
    "Menyelenggarakan pendidikan diniyah dan formal yang berkualitas",
    "Membentuk santri yang berakhlakul karimah dan berwawasan luas",
    "Mengembangkan potensi santri dalam bidang ilmu agama dan teknologi",
    "Membangun jiwa kemandirian dan kepemimpinan pada setiap santri",
    "Melestarikan tradisi salaf dan mengadaptasi kemajuan modern",
  ],
};

const founders = [
  {
    name: "KH. Zainul Abidin",
    title: "Pendiri Pesantren",
    period: "1839 M",
    desc: "Alumnus Pesantren Sidoresmo Surabaya, keturunan Maghrobi. Terpanggil jiwanya untuk menebarkan ilmu pengetahuan agama melihat realitas masyarakat yang masih awam.",
  },
  {
    name: "KH. Mohammad Hasan",
    title: "Penerus Pertama",
    period: "Abad ke-19",
    desc: "Melanjutkan perjuangan KH. Zainul Abidin dalam mengembangkan pesantren dan memperluas dakwah Islam di wilayah Probolinggo.",
  },
  {
    name: "KH. Hasan Saifourridzall",
    title: "Pembaharu",
    period: "1952–1959 M",
    desc: "Menggagas perubahan nama pesantren dari APIG menjadi Pesantren Zainul Hasan Genggong untuk mengabadikan kedua pendiri sebelumnya.",
  },
];

export default function ProfilPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#041E2B]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#041E2B] via-[#062a38] to-[#041E2B]" />
          <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px]" />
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
                Profil Pesantren
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4">
              Sejarah & Latar Belakang
            </h1>
            <p className="text-lg text-cyan-100/40 max-w-2xl mx-auto">
              Pesantren Zainul Hasan Genggong, berdiri sejak tahun 1839 M / 1250
              H di Desa Karangbong, Kecamatan Pajarakan, Kabupaten Probolinggo.
            </p>

            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 mt-8 text-xs text-cyan-500/50">
              <a href="/" className="hover:text-cyan-400 transition-colors">
                Beranda
              </a>
              <ChevronRight className="h-3 w-3" />
              <span className="text-cyan-400 font-semibold">Profil</span>
            </div>
          </div>
        </section>

        {/* Latar Belakang */}
        <section className="py-20 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-3 space-y-6">
                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                  Berdirinya{" "}
                  <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                    Pesantren Zainul Hasan
                  </span>
                </h2>
                <div className="space-y-5 text-cyan-100/50 leading-relaxed text-[15px]">
                  <p>
                    Sejak awal pendiriannya dikenal dengan sebutan{" "}
                    <strong className="text-cyan-200/70">
                      Pondok Pesantren Genggong
                    </strong>{" "}
                    yang didirikan oleh{" "}
                    <strong className="text-cyan-200/70">
                      KH. Zainul Abidin
                    </strong>{" "}
                    pada tahun{" "}
                    <strong className="text-cyan-200/70">
                      1839 M / 1250 H
                    </strong>
                    , yang terletak di Desa Karangbong, Kecamatan Pajarakan,
                    Kabupaten Probolinggo.
                  </p>
                  <p>
                    Adapun motivasi pendirian pesantren tersebut merupakan
                    cita-cita mulia dan luhur yang didasarkan pada tanggung
                    jawab secara keilmuan setelah melihat realitas masyarakat
                    yang masih buta huruf dan sama sekali tidak mengenal ilmu
                    pengetahuan agama. Perilaku kehidupan masyarakat cenderung
                    bertentangan dengan nilai-nilai agama.
                  </p>
                  <p>
                    Berangkat dari dasar pemikiran tersebut, KH. Zainul Abidin —
                    beliau keturunan Maghrobi dan alumnus Pesantren Sidoresmo
                    Surabaya — merasa terpanggil jiwanya untuk mengamalkan ilmu
                    yang didapatnya kemudian dijadikan dasar berjuang dengan
                    menebarkan ilmu pengetahuan agama melalui kelembagaan berupa
                    institusi Pondok Pesantren Genggong.
                  </p>
                  <p>
                    Kata{" "}
                    <strong className="text-cyan-200/70">
                      &ldquo;Genggong&rdquo;
                    </strong>{" "}
                    berasal dari sekuntum bunga yang tumbuh di sekitar
                    pesantren. Bunga tersebut dipergunakan oleh masyarakat untuk
                    rias manten dan khitan.
                  </p>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="lg:col-span-2 space-y-4">
                {[
                  {
                    icon: Calendar,
                    label: "Tahun Berdiri",
                    value: "1839 M / 1250 H",
                  },
                  { icon: Users, label: "Pendiri", value: "KH. Zainul Abidin" },
                  {
                    icon: MapPin,
                    label: "Lokasi",
                    value: "Desa Karangbong, Kec. Pajarakan, Kab. Probolinggo",
                  },
                  {
                    icon: BookOpen,
                    label: "Nama Saat Ini",
                    value: "Pesantren Zainul Hasan Genggong",
                  },
                ].map((info) => (
                  <div
                    key={info.label}
                    className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-5 flex items-start gap-4 hover:border-cyan-500/20 transition-all"
                  >
                    <div className="p-2.5 bg-cyan-500/10 rounded-xl shrink-0">
                      <info.icon className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-cyan-500/50 uppercase font-bold tracking-widest">
                        {info.label}
                      </p>
                      <p className="text-sm text-cyan-100/80 font-semibold mt-0.5">
                        {info.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight">
                Kronologi{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Perjalanan
                </span>
              </h2>
              <p className="text-cyan-100/40 mt-3 max-w-lg mx-auto text-sm">
                Perubahan nama dan perkembangan pesantren dari masa ke masa.
              </p>
            </div>

            <div className="relative max-w-3xl mx-auto">
              {/* Vertical line */}
              <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/30 via-cyan-500/10 to-transparent md:-translate-x-px" />

              {timeline.map((item, i) => (
                <div
                  key={i}
                  className={cn(
                    "relative flex items-start gap-6 mb-12",
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse",
                  )}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-3 h-3 bg-cyan-400 rounded-full ring-4 ring-[#041E2B] -translate-x-1.5 md:-translate-x-1.5 mt-6 z-10" />

                  {/* Content */}
                  <div
                    className={cn(
                      "ml-16 md:ml-0 md:w-[calc(50%-2rem)]",
                      i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8",
                    )}
                  >
                    <div className="bg-white/[0.03] border border-cyan-500/10 rounded-2xl p-6 hover:border-cyan-500/20 transition-all">
                      <div
                        className={cn(
                          "flex items-center gap-3 mb-3",
                          i % 2 === 0 ? "md:justify-end" : "",
                        )}
                      >
                        <div className="p-2 bg-cyan-500/10 rounded-lg">
                          <item.icon className="h-4 w-4 text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-lg font-black text-cyan-400">
                            {item.year}
                          </p>
                          {item.hijri && (
                            <p className="text-[9px] text-cyan-600 uppercase tracking-widest">
                              {item.hijri}
                            </p>
                          )}
                        </div>
                      </div>
                      <h3 className="text-base font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-cyan-100/40 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visi & Misi */}
        <section className="py-20 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight">
                Visi &{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Misi
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Visi */}
              <div className="bg-white/[0.03] border border-cyan-500/10 rounded-2xl p-8 hover:border-cyan-500/20 transition-all">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-cyan-500/10 rounded-xl">
                    <Eye className="h-6 w-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">
                    Visi
                  </h3>
                </div>
                <p className="text-cyan-100/50 leading-relaxed italic text-lg border-l-2 border-cyan-500/30 pl-4">
                  &ldquo;{visiMisi.visi}&rdquo;
                </p>
              </div>

              {/* Misi */}
              <div className="bg-white/[0.03] border border-cyan-500/10 rounded-2xl p-8 hover:border-cyan-500/20 transition-all">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-teal-500/10 rounded-xl">
                    <Target className="h-6 w-6 text-teal-400" />
                  </div>
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">
                    Misi
                  </h3>
                </div>
                <ul className="space-y-3">
                  {visiMisi.misi.map((m, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 bg-teal-400 rounded-full shrink-0" />
                      <p className="text-sm text-cyan-100/50 leading-relaxed">
                        {m}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pendiri Pesantren */}
        <section className="py-20 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight">
                Tokoh{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Pendiri
                </span>
              </h2>
              <p className="text-cyan-100/40 mt-3 max-w-lg mx-auto text-sm">
                Para ulama yang telah berjasa dalam mendirikan dan mengembangkan
                pesantren.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {founders.map((f) => (
                <div
                  key={f.name}
                  className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-6 hover:border-cyan-500/20 transition-all group text-center"
                >
                  <div className="w-20 h-20 mx-auto mb-4 bg-cyan-500/10 rounded-full flex items-center justify-center group-hover:bg-cyan-500/15 transition-colors">
                    <Heart className="h-8 w-8 text-cyan-400/60" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {f.name}
                  </h3>
                  <p className="text-[10px] text-cyan-500 uppercase font-bold tracking-widest mt-1">
                    {f.title} • {f.period}
                  </p>
                  <p className="text-xs text-cyan-100/40 mt-3 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-20 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                Informasi{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Lainnya
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { label: "Lembaga Pendidikan", icon: GraduationCap },
                { label: "Jadwal Kegiatan", icon: Calendar },
                { label: "Organisasi Alumni", icon: Users },
                { label: "Hubungi Kami", icon: MapPin },
              ].map((link) => (
                <div
                  key={link.label}
                  className="bg-white/[0.02] border border-cyan-500/10 rounded-2xl p-5 text-center hover:border-cyan-500/20 hover:bg-white/[0.04] transition-all cursor-pointer group"
                >
                  <div className="p-3 bg-cyan-500/10 rounded-xl w-fit mx-auto mb-3 group-hover:bg-cyan-500/15 transition-colors">
                    <link.icon className="h-5 w-5 text-cyan-400" />
                  </div>
                  <p className="text-xs font-bold text-cyan-100/70 group-hover:text-cyan-400 transition-colors">
                    {link.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

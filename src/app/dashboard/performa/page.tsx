"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  BookOpen,
  ShieldCheck,
  CalendarDays,
  Trophy,
  TrendingUp,
  TrendingDown,
  User,
  Search,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type LeaderboardEntry = {
  santriId: string;
  nama: string;
  nis: string;
  totalPelanggaran: number;
  totalPrestasi: number;
  skorAkhir: number;
};

export default function PerformancePage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [hafalanCount, setHafalanCount] = useState(0);
  const [izinCount, setIzinCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [resPoin, resHafalan, resIzin] = await Promise.all([
        fetch("/api/disiplin/poin"),
        fetch("/api/akademik/hafalan"),
        fetch("/api/izin"),
      ]);
      const poinData = await resPoin.json();
      const hafalanData = await resHafalan.json();
      const izinData = await resIzin.json();
      setLeaderboard(Array.isArray(poinData) ? poinData : []);
      setHafalanCount(Array.isArray(hafalanData) ? hafalanData.length : 0);
      setIzinCount(Array.isArray(izinData) ? izinData.length : 0);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = leaderboard.filter(
    (s) =>
      s.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.nis.includes(searchTerm),
  );

  const topPrestasi = [...leaderboard]
    .sort((a, b) => b.totalPrestasi - a.totalPrestasi)
    .slice(0, 5);
  const topPelanggaran = [...leaderboard]
    .sort((a, b) => b.totalPelanggaran - a.totalPelanggaran)
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3 italic tracking-tighter">
          <BarChart3 className="h-8 w-8 text-teal-400" />
          PERFORMA SANTRI
        </h1>
        <p className="text-cyan-400/60 mt-1 uppercase text-[10px] tracking-[0.2em] font-black">
          Ringkasan Akademik, Kedisiplinan & Perizinan
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Santri Aktif",
            value: leaderboard.length,
            icon: User,
            color: "text-white",
            bg: "bg-cyan-500/10",
          },
          {
            label: "Total Setoran Hafalan",
            value: hafalanCount,
            icon: BookOpen,
            color: "text-teal-400",
            bg: "bg-teal-500/10",
          },
          {
            label: "Permohonan Izin",
            value: izinCount,
            icon: CalendarDays,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
          },
          {
            label: "Rata-Rata Skor",
            value:
              leaderboard.length > 0
                ? Math.round(
                    leaderboard.reduce((s, e) => s + e.skorAkhir, 0) /
                      leaderboard.length,
                  )
                : 0,
            icon: Trophy,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10",
          },
        ].map((s) => (
          <Card
            key={s.label}
            className="bg-cyan-950/40 border-cyan-500/10 overflow-hidden relative group"
          >
            <div className="absolute top-2 right-2 opacity-5 group-hover:opacity-10 transition-opacity">
              <s.icon size={60} />
            </div>
            <CardContent className="p-5">
              <div className={cn("inline-flex p-2.5 rounded-xl mb-3", s.bg)}>
                <s.icon className={cn("h-5 w-5", s.color)} />
              </div>
              <p className="text-3xl font-black text-white">{s.value}</p>
              <p className="text-[9px] text-cyan-600 uppercase font-bold tracking-widest mt-1">
                {s.label}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Top Students */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Prestasi */}
        <Card className="bg-cyan-950/40 border-cyan-500/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-xs font-black text-green-400 uppercase tracking-widest flex items-center gap-2">
              <TrendingUp className="h-4 w-4" /> Top 5 Prestasi
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {topPrestasi.map((s, i) => (
              <div
                key={s.santriId}
                className="flex items-center gap-3 p-3 rounded-xl bg-cyan-900/10 hover:bg-cyan-900/20 transition-colors"
              >
                <div
                  className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0",
                    i === 0
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-cyan-900/30 text-cyan-600",
                  )}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white uppercase truncate">
                    {s.nama}
                  </p>
                  <p className="text-[9px] text-cyan-600 font-mono">{s.nis}</p>
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-none text-[10px] font-bold">
                  +{s.totalPrestasi} poin
                </Badge>
              </div>
            ))}
            {topPrestasi.length === 0 && (
              <p className="text-center text-cyan-700 italic text-xs py-6">
                Belum ada data
              </p>
            )}
          </CardContent>
        </Card>

        {/* Top Pelanggaran */}
        <Card className="bg-cyan-950/40 border-cyan-500/10">
          <CardHeader className="pb-3">
            <CardTitle className="text-xs font-black text-red-400 uppercase tracking-widest flex items-center gap-2">
              <TrendingDown className="h-4 w-4" /> Top 5 Pelanggaran
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {topPelanggaran.map((s, i) => (
              <div
                key={s.santriId}
                className="flex items-center gap-3 p-3 rounded-xl bg-cyan-900/10 hover:bg-cyan-900/20 transition-colors"
              >
                <div
                  className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0",
                    i === 0
                      ? "bg-red-500/20 text-red-400"
                      : "bg-cyan-900/30 text-cyan-600",
                  )}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white uppercase truncate">
                    {s.nama}
                  </p>
                  <p className="text-[9px] text-cyan-600 font-mono">{s.nis}</p>
                </div>
                <Badge className="bg-red-500/20 text-red-400 border-none text-[10px] font-bold">
                  -{s.totalPelanggaran} poin
                </Badge>
              </div>
            ))}
            {topPelanggaran.length === 0 && (
              <p className="text-center text-cyan-700 italic text-xs py-6">
                Belum ada data
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Full Ranking */}
      <Card className="bg-cyan-950/40 border-cyan-500/10">
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle className="text-xs font-black text-cyan-100 uppercase tracking-widest flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-teal-400" /> Peringkat
            Keseluruhan
          </CardTitle>
          <div className="relative w-48">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-cyan-600" />
            <Input
              placeholder="Cari..."
              className="pl-7 h-8 text-xs bg-cyan-900/20 border-cyan-500/20 text-cyan-100"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="py-10 text-center">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-teal-500 border-t-transparent inline-block" />
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map((s, i) => (
                <div
                  key={s.santriId}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-cyan-900/10 transition-colors"
                >
                  <span className="w-6 text-center text-[10px] font-bold text-cyan-600">
                    #{i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white uppercase truncate">
                      {s.nama}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] font-mono">
                    <span className="text-green-400">+{s.totalPrestasi}</span>
                    <span className="text-red-400">-{s.totalPelanggaran}</span>
                    <span
                      className={cn(
                        "font-black text-sm min-w-[40px] text-right",
                        s.skorAkhir >= 0 ? "text-teal-400" : "text-red-400",
                      )}
                    >
                      {s.skorAkhir}
                    </span>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="text-center text-cyan-700 italic text-xs py-10">
                  Belum ada data performa santri.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

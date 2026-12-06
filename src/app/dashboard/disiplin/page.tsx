"use client";

import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Plus,
  Search,
  Trophy,
  AlertTriangle,
  Star,
  TrendingUp,
  TrendingDown,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type LeaderboardEntry = {
  santriId: string;
  nama: string;
  nis: string;
  totalPelanggaran: number;
  totalPrestasi: number;
  skorAkhir: number;
};

type SantriOption = { id: string; nama: string; nis: string };

export default function DisiplinPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [santriList, setSantriList] = useState<SantriOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    santriId: "",
    tipe: "PRESTASI",
    judul: "",
    poin: "",
    hukuman: "",
    keterangan: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resBoard, resSantri] = await Promise.all([
        fetch("/api/disiplin/poin"),
        fetch("/api/santri"),
      ]);
      const boardData = await resBoard.json();
      const santriData = await resSantri.json();
      setLeaderboard(Array.isArray(boardData) ? boardData : []);
      setSantriList(
        Array.isArray(santriData) ? santriData : santriData.data || [],
      );
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/disiplin/poin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setIsModalOpen(false);
        setForm({
          santriId: "",
          tipe: "PRESTASI",
          judul: "",
          poin: "",
          hukuman: "",
          keterangan: "",
        });
        fetchData();
      } else {
        const err = await res.json();
        alert(err.error || "Gagal menyimpan");
      }
    } catch {
      alert("Terjadi kesalahan sistem");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = leaderboard.filter(
    (s) =>
      s.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.nis.includes(searchTerm),
  );

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 italic tracking-tighter">
            <ShieldCheck className="h-8 w-8 text-teal-400" />
            KEDISIPLINAN
          </h1>
          <p className="text-cyan-400/60 mt-1 uppercase text-[10px] tracking-[0.2em] font-black">
            Sistem Poin Prestasi & Pelanggaran Santri
          </p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-teal-500 hover:bg-teal-400 text-cyan-950 font-bold px-6"
        >
          <Plus className="mr-2 h-5 w-5" /> Tambah Poin
        </Button>
      </div>

      {/* Leaderboard */}
      <div className="bg-cyan-950/40 border border-cyan-500/10 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-cyan-500/10 flex flex-col md:flex-row gap-3 items-center justify-between">
          <h2 className="text-xs font-black text-cyan-100 uppercase tracking-widest flex items-center gap-2">
            <Trophy className="h-4 w-4 text-yellow-400" /> Papan Peringkat
            Kedisiplinan
          </h2>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-600" />
            <Input
              placeholder="Cari santri..."
              className="pl-10 bg-cyan-900/20 border-cyan-500/20 text-white placeholder:text-cyan-700 text-xs"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="p-20 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent inline-block" />
          </div>
        ) : (
          <div className="divide-y divide-cyan-500/5">
            {filtered.map((s, i) => (
              <div
                key={s.santriId}
                className="flex items-center gap-4 p-4 hover:bg-cyan-900/10 transition-colors"
              >
                {/* Rank */}
                <div
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center font-black text-sm shrink-0",
                    i === 0
                      ? "bg-yellow-500/20 text-yellow-400 ring-2 ring-yellow-500/30"
                      : i === 1
                        ? "bg-gray-400/20 text-gray-300 ring-2 ring-gray-400/20"
                        : i === 2
                          ? "bg-amber-700/20 text-amber-500 ring-2 ring-amber-700/20"
                          : "bg-cyan-900/30 text-cyan-600",
                  )}
                >
                  {i + 1}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white uppercase truncate">
                    {s.nama}
                  </p>
                  <p className="text-[9px] text-cyan-600 font-mono">{s.nis}</p>
                </div>

                {/* Points */}
                <div className="flex items-center gap-6 text-xs shrink-0">
                  <div className="text-center">
                    <p className="text-green-400 font-bold font-mono flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" /> +{s.totalPrestasi}
                    </p>
                    <p className="text-[8px] text-cyan-700 uppercase">
                      Prestasi
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-red-400 font-bold font-mono flex items-center gap-1">
                      <TrendingDown className="h-3 w-3" /> -{s.totalPelanggaran}
                    </p>
                    <p className="text-[8px] text-cyan-700 uppercase">
                      Pelanggaran
                    </p>
                  </div>
                  <div className="text-center min-w-[60px]">
                    <p
                      className={cn(
                        "text-lg font-black font-mono",
                        s.skorAkhir >= 0 ? "text-teal-400" : "text-red-400",
                      )}
                    >
                      {s.skorAkhir}
                    </p>
                    <p className="text-[8px] text-cyan-700 uppercase">Skor</p>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="p-20 text-center text-cyan-700 italic text-xs">
                Belum ada data poin santri.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-cyan-950 border-cyan-500/30 max-w-lg">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white uppercase italic tracking-tighter flex items-center gap-2">
                <ShieldCheck className="text-teal-400 h-5 w-5" /> Tambah Poin
              </DialogTitle>
              <DialogDescription className="text-cyan-500 text-xs">
                Catat prestasi atau pelanggaran santri
              </DialogDescription>
            </DialogHeader>

            <div className="py-5 space-y-4">
              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-cyan-100">
                  Pilih Santri
                </Label>
                <select
                  className="w-full bg-cyan-900/20 border border-cyan-500/20 rounded-lg p-2 text-sm text-cyan-100"
                  value={form.santriId}
                  onChange={(e) =>
                    setForm({ ...form, santriId: e.target.value })
                  }
                  required
                >
                  <option value="">--- Pilih Santri ---</option>
                  {santriList.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nama} ({s.nis})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Tipe
                  </Label>
                  <Select
                    value={form.tipe}
                    onValueChange={(v) => setForm({ ...form, tipe: v })}
                  >
                    <SelectTrigger className="bg-cyan-900/20 border-cyan-500/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PRESTASI">⭐ Prestasi</SelectItem>
                      <SelectItem value="PELANGGARAN">
                        ⚠️ Pelanggaran
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Poin
                  </Label>
                  <Input
                    type="number"
                    className="bg-cyan-900/20 border-cyan-500/20 text-white font-mono"
                    placeholder="Contoh: 10"
                    value={form.poin}
                    onChange={(e) => setForm({ ...form, poin: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-cyan-100">
                  Judul / Nama Kegiatan
                </Label>
                <Input
                  className="bg-cyan-900/20 border-cyan-500/20 text-white"
                  placeholder="Contoh: Juara lomba, Telat shalat, dll"
                  value={form.judul}
                  onChange={(e) => setForm({ ...form, judul: e.target.value })}
                  required
                />
              </div>

              {form.tipe === "PELANGGARAN" && (
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Hukuman (opsional)
                  </Label>
                  <Input
                    className="bg-cyan-900/20 border-cyan-500/20 text-white"
                    placeholder="Contoh: Hafalan 1 halaman"
                    value={form.hukuman}
                    onChange={(e) =>
                      setForm({ ...form, hukuman: e.target.value })
                    }
                  />
                </div>
              )}

              {form.tipe === "PRESTASI" && (
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Keterangan (opsional)
                  </Label>
                  <Input
                    className="bg-cyan-900/20 border-cyan-500/20 text-white"
                    placeholder="Detail tambahan"
                    value={form.keterangan}
                    onChange={(e) =>
                      setForm({ ...form, keterangan: e.target.value })
                    }
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-cyan-500/10">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                className="border-cyan-500/20 text-cyan-100"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "font-bold",
                  form.tipe === "PRESTASI"
                    ? "bg-teal-500 hover:bg-teal-400 text-cyan-950"
                    : "bg-red-500 hover:bg-red-400 text-white",
                )}
              >
                {isSubmitting ? "Menyimpan..." : "Simpan Poin"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

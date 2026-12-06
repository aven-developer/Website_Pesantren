"use client";

import { useEffect, useState } from "react";
import {
  Wallet,
  ArrowUpCircle,
  ArrowDownCircle,
  Search,
  History,
  TrendingUp,
  Plus,
  Minus,
  CheckCircle2,
  Clock,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Transaksi = {
  id: string;
  jenis: "DEBIT" | "KREDIT";
  jumlah: number;
  keterangan: string | null;
  tanggal: string;
  santri: {
    nama: string;
    nis: string;
  };
};

type SantriTabungan = {
  id: string;
  saldo: number;
  santri: {
    id: string;
    nama: string;
    nis: string;
  };
};

export default function TabunganPage() {
  const [dataSantri, setDataSantri] = useState<SantriTabungan[]>([]);
  const [riwayat, setRiwayat] = useState<Transaksi[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"DEBIT" | "KREDIT">("DEBIT");
  const [selectedSantriId, setSelectedSantriId] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resTabungan, resRiwayat] = await Promise.all([
        fetch("/api/keuangan/tabungan"),
        fetch("/api/keuangan/tabungan/riwayat"),
      ]);
      const tabunganData = await resTabungan.json();
      const riwayatData = await resRiwayat.json();
      setDataSantri(tabunganData);
      setRiwayat(riwayatData);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSantriId || !amount) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/keuangan/tabungan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          santriId: selectedSantriId,
          jenis: modalType,
          jumlah: parseFloat(amount),
          keterangan: note,
        }),
      });

      if (res.ok) {
        setIsModalOpen(false);
        setAmount("");
        setNote("");
        fetchData();
      } else {
        const err = await res.json();
        alert(err.error || "Gagal memproses transaksi");
      }
    } catch (error) {
      alert("Sistem sedang bermasalah");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const filteredSantri = dataSantri.filter(
    (s) =>
      s.santri.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.santri.nis.includes(searchTerm),
  );

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 italic tracking-tighter">
            <Wallet className="h-8 w-8 text-teal-400" />
            TABUNGAN SANTRI
          </h1>
          <p className="text-cyan-400/60 mt-1 uppercase text-[10px] tracking-[0.2em] font-black">
            Cashless System Mini-Market & Kantin
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={() => {
              setModalType("DEBIT");
              setIsModalOpen(true);
            }}
            className="bg-teal-500 hover:bg-teal-400 text-cyan-950 font-bold px-6 border-none"
          >
            <Plus className="mr-2 h-5 w-5" /> Top-Up Saldo
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setModalType("KREDIT");
              setIsModalOpen(true);
            }}
            className="border-red-500/20 text-red-400 hover:bg-red-500/10"
          >
            <Minus className="mr-2 h-5 w-5" /> Tarik / Jajan
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Balances Table */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-cyan-950/40 border-cyan-500/10 backdrop-blur-md overflow-hidden">
            <CardHeader className="p-6 border-b border-cyan-500/10 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-black text-cyan-100 uppercase tracking-widest flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-teal-400" /> Daftar Saldo
                Santri
              </CardTitle>
              <div className="relative w-48">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-cyan-600" />
                <Input
                  placeholder="Cari Santri..."
                  className="pl-8 h-8 text-xs bg-cyan-900/20 border-cyan-500/20 text-cyan-100"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {loading ? (
                <div className="p-20 text-center">
                  <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
                </div>
              ) : (
                <Table>
                  <TableHeader className="bg-cyan-900/20">
                    <TableRow className="border-cyan-500/10">
                      <TableHead className="text-[10px] uppercase font-bold text-cyan-600 tracking-widest">
                        Santri
                      </TableHead>
                      <TableHead className="text-[10px] uppercase font-bold text-cyan-600 tracking-widest text-right">
                        Saldo Saat Ini
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSantri.map((s) => (
                      <TableRow
                        key={s.id}
                        className="border-cyan-500/5 hover:bg-cyan-900/10 cursor-pointer group"
                        onClick={() => setSelectedSantriId(s.santri.id)}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-cyan-900/30 flex items-center justify-center border border-cyan-500/20">
                              <User className="h-4 w-4 text-cyan-500 group-hover:text-teal-400" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white uppercase">
                                {s.santri.nama}
                              </p>
                              <p className="text-[9px] text-cyan-600 font-mono italic">
                                {s.santri.nis}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <p className="text-sm font-bold text-teal-400 font-mono tracking-tighter">
                            {formatIDR(s.saldo)}
                          </p>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Recent Activity */}
        <div className="space-y-6">
          <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
            <History className="h-4 w-4 text-teal-400" /> Aktivitas Terakhir
          </h3>
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-cyan-900 scrollbar-track-transparent">
            {riwayat.map((r) => (
              <div
                key={r.id}
                className="bg-cyan-950/40 border border-cyan-500/10 p-4 rounded-2xl flex items-center gap-4 group hover:border-teal-500/20 transition-all shadow-lg"
              >
                <div
                  className={cn(
                    "p-3 rounded-xl",
                    r.jenis === "DEBIT"
                      ? "bg-teal-500/10 text-teal-400"
                      : "bg-red-500/10 text-red-400",
                  )}
                >
                  {r.jenis === "DEBIT" ? (
                    <ArrowUpCircle size={20} />
                  ) : (
                    <ArrowDownCircle size={20} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-cyan-600 uppercase mb-1 flex items-center justify-between">
                    {r.santri.nama}
                    <span className="text-[8px] font-mono opacity-50">
                      {new Date(r.tanggal).toLocaleTimeString()}
                    </span>
                  </p>
                  <p className="text-xs text-white line-clamp-1">
                    {r.keterangan ||
                      (r.jenis === "DEBIT"
                        ? "Setoran Saldo"
                        : "Penarikan/Jajan")}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={cn(
                      "text-xs font-black font-mono tracking-tighter",
                      r.jenis === "DEBIT" ? "text-teal-400" : "text-red-400",
                    )}
                  >
                    {r.jenis === "DEBIT" ? "+" : "-"}
                    {formatIDR(r.jumlah)}
                  </p>
                </div>
              </div>
            ))}
            {riwayat.length === 0 && (
              <div className="p-10 text-center text-cyan-800 italic text-xs uppercase tracking-widest font-bold opacity-30">
                Belum ada riwayat
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Transaction Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-cyan-950 border-cyan-500/30 text-white">
          <form onSubmit={handleTransaction}>
            <DialogHeader>
              <DialogTitle className="text-xl font-bold uppercase italic tracking-tighter flex items-center gap-3">
                {modalType === "DEBIT" ? (
                  <>
                    <ArrowUpCircle className="text-teal-400" /> TOP-UP SALDO
                  </>
                ) : (
                  <>
                    <ArrowDownCircle className="text-red-400" /> TARIK SALDO /
                    JAJAN
                  </>
                )}
              </DialogTitle>
              <DialogDescription className="text-cyan-600 text-[10px] uppercase font-bold tracking-widest">
                Pastikan data santri dan nominal benar
              </DialogDescription>
            </DialogHeader>

            <div className="py-6 space-y-4">
              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-cyan-100">
                  Pilih Santri
                </Label>
                <select
                  className="w-full bg-cyan-900/20 border border-cyan-500/20 rounded-lg p-2 text-sm text-cyan-100 focus:outline-none focus:border-teal-500"
                  value={selectedSantriId}
                  onChange={(e) => setSelectedSantriId(e.target.value)}
                  required
                >
                  <option value="" className="bg-cyan-950">
                    --- Pilih Santri ---
                  </option>
                  {dataSantri.map((s) => (
                    <option
                      key={s.santri.id}
                      value={s.santri.id}
                      className="bg-cyan-950"
                    >
                      {s.santri.nama.toUpperCase()} ({s.santri.nis}) - [Saldo:{" "}
                      {formatIDR(s.saldo)}]
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-cyan-100">
                  Nominal Transaksi (IDR)
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600 font-bold text-sm">
                    Rp
                  </span>
                  <Input
                    type="number"
                    className="pl-10 bg-cyan-900/20 border-cyan-500/20 text-white font-mono"
                    placeholder="Contoh: 50000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-cyan-100">
                  Keterangan / Catatan
                </Label>
                <Input
                  className="bg-cyan-900/20 border-cyan-500/20 text-white"
                  placeholder="e.g. Setoran uang saku, Jajan kantin, dll"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-cyan-500/10">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setIsModalOpen(false)}
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "font-bold px-8 shadow-lg",
                  modalType === "DEBIT"
                    ? "bg-teal-500 hover:bg-teal-400 text-cyan-950"
                    : "bg-red-500 hover:bg-red-400 text-white",
                )}
              >
                {isSubmitting ? "Memproses..." : "Konfirmasi Transaksi"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

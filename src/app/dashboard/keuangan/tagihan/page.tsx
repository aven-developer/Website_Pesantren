"use client";

import { useEffect, useState } from "react";
import {
  Receipt,
  Plus,
  Search,
  Filter,
  MoreVertical,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  Wallet,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Tagihan = {
  id: string;
  judul: string;
  jenis: string;
  jumlah: number;
  sisaTagihan: number;
  status: string;
  jatuhTempo: string | null;
  santri: {
    nama: string;
    nis: string;
  };
  createdAt: string;
};

export default function TagihanKostPage() {
  const [tagihan, setTagihan] = useState<Tagihan[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generateData, setGenerateData] = useState({
    bulan: new Date().getMonth() + 1,
    tahun: new Date().getFullYear(),
    jumlah: 500000, // Default price for Kost
  });

  useEffect(() => {
    fetchTagihan();
  }, []);

  const fetchTagihan = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/keuangan/tagihan?jenis=KOST_MAKAN");
      const data = await res.json();
      setTagihan(data);
    } catch (error) {
      console.error("Failed to fetch bills:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayConfirm = async (id: string) => {
    if (!confirm("Konfirmasi pembayaran lunas secara manual?")) return;
    try {
      const res = await fetch(`/api/keuangan/tagihan/${id}`, {
        method: "PUT",
      });
      if (res.ok) {
        fetchTagihan();
      } else {
        alert("Gagal mengonfirmasi pembayaran");
      }
    } catch (error) {
      alert("Terjadi kesalahan sistem");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus tagihan ini?")) return;
    try {
      const res = await fetch(`/api/keuangan/tagihan/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchTagihan();
      } else {
        const err = await res.json();
        alert(err.error || "Gagal menghapus tagihan");
      }
    } catch (error) {
      alert("Terjadi kesalahan sistem");
    }
  };

  const handlePrint = (t: Tagihan) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Kwitansi - ${t.santri.nama}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; }
            .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; }
            .content { margin-top: 30px; }
            .row { display: flex; justify-content: space-between; margin-bottom: 10px; }
            .footer { margin-top: 50px; text-align: right; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>KWITANSI PEMBAYARAN</h2>
            <p>Pondok Pesantren Modern</p>
          </div>
          <div class="content">
            <div class="row"><span>No. Tagihan:</span> <span>${t.id}</span></div>
            <div class="row"><span>Nama Santri:</span> <span>${t.santri.nama}</span></div>
            <div class="row"><span>NIS:</span> <span>${t.santri.nis}</span></div>
            <div class="row"><span>Keterangan:</span> <span>${t.judul}</span></div>
            <div class="row"><span>Jumlah:</span> <span>${formatIDR(t.jumlah)}</span></div>
            <div class="row"><span>Status:</span> <span>${t.status}</span></div>
            <div class="row"><span>Tanggal Cetak:</span> <span>${new Date().toLocaleDateString("id-ID")}</span></div>
          </div>
          <div class="footer">
            <p>Bendahara Pesantren</p>
            <br><br><br>
            <p>( ........................... )</p>
          </div>
          <script>window.print(); setTimeout(window.close, 500);</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleExport = () => {
    const headers = ["Nama Santri", "NIS", "Judul", "Jumlah", "Sisa", "Status"];
    const rows = filteredTagihan.map((t) => [
      t.santri.nama,
      t.santri.nis,
      t.judul.replace(/,/g, ""),
      t.jumlah,
      t.sisaTagihan,
      t.status,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      headers.join(",") +
      "\n" +
      rows.map((e) => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `Laporan_Tagihan_${new Date().toISOString()}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintAll = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const tableRows = filteredTagihan
      .map(
        (t) => `
      <tr>
        <td>${t.santri.nama}</td>
        <td>${t.santri.nis}</td>
        <td>${t.judul}</td>
        <td>${formatIDR(t.jumlah)}</td>
        <td>${formatIDR(t.sisaTagihan)}</td>
        <td>${t.status}</td>
      </tr>
    `,
      )
      .join("");

    printWindow.document.write(`
      <html>
        <head>
          <title>Laporan Tagihan Kost</title>
          <style>
            body { font-family: sans-serif; padding: 20px; color: #333; }
            h1 { color: #083344; border-bottom: 2px solid #083344; padding-bottom: 10px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 10px; text-align: left; font-size: 12px; }
            th { background-color: #f8fafc; color: #083344; }
            .footer { margin-top: 30px; font-size: 10px; color: #666; text-align: right; }
          </style>
        </head>
        <body>
          <h1>Laporan Tagihan Kost</h1>
          <p>Tanggal: ${new Date().toLocaleDateString("id-ID")}</p>
          <table>
            <thead>
              <tr>
                <th>Nama Santri</th>
                <th>NIS</th>
                <th>Judul Tagihan</th>
                <th>Jumlah</th>
                <th>Sisa</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
          <div class="footer">Dicetak secara otomatis dari Sistem Manajemen Pondok</div>
          <script>window.print(); setTimeout(window.close, 500);</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/keuangan/tagihan/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...generateData,
          jenis: "KOST_MAKAN",
          judul: `Tagihan Kost ${getMonthName(generateData.bulan)} ${generateData.tahun}`,
        }),
      });

      if (res.ok) {
        const result = await res.json();
        alert(result.message);
        setIsGenerateModalOpen(false);
        fetchTagihan();
      } else {
        const err = await res.json();
        alert(err.error || "Gagal generate tagihan");
      }
    } catch (error) {
      alert("Terjadi kesalahan sistem");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getMonthName = (num: number) => {
    const months = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];
    return months[num - 1];
  };

  const filteredTagihan = tagihan.filter((t) => {
    const matchesSearch =
      t.santri.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.santri.nis.includes(searchTerm);
    const matchesStatus = statusFilter === "ALL" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: tagihan.reduce((acc, curr) => acc + curr.jumlah, 0),
    paid: tagihan
      .filter((t) => t.status === "LUNAS")
      .reduce((acc, curr) => acc + curr.jumlah, 0),
    unpaid: tagihan
      .filter((t) => t.status !== "LUNAS")
      .reduce((acc, curr) => acc + curr.sisaTagihan, 0),
  };

  const formatIDR = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 italic tracking-tighter">
            <Receipt className="h-8 w-8 text-teal-400" />
            TAGIHAN KOST
          </h1>
          <p className="text-cyan-400/60 mt-1 uppercase text-xs tracking-widest font-bold">
            Manajemen Pembayaran Makan & Asrama Santri
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="border-cyan-500/20 text-cyan-400 hover:bg-cyan-900/40"
            onClick={handlePrintAll}
          >
            <Download className="mr-2 h-4 w-4" /> Export PDF
          </Button>
          <Button
            onClick={() => setIsGenerateModalOpen(true)}
            className="bg-teal-500 hover:bg-teal-400 text-cyan-950 font-bold px-6 shadow-[0_0_20px_rgba(20,184,166,0.2)]"
          >
            <Plus className="mr-2 h-5 w-5" /> Generate Tagihan
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-cyan-950/40 border-cyan-500/10 overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Receipt size={80} className="text-teal-400" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-cyan-500 uppercase tracking-widest">
              Total Tagihan Bulan Ini
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-white">
              {formatIDR(stats.total)}
            </p>
            <p className="text-xs text-cyan-700 mt-1 italic">
              Berdasarkan data {tagihan.length} santri
            </p>
          </CardContent>
        </Card>

        <Card className="bg-cyan-950/40 border-cyan-500/10 overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <CheckCircle2 size={80} className="text-teal-400" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-cyan-500 uppercase tracking-widest">
              Sudah Terbayar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-teal-400">
              {formatIDR(stats.paid)}
            </p>
            <div className="mt-2 h-1.5 w-full bg-cyan-900/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-500 rounded-full"
                style={{ width: `${(stats.paid / stats.total) * 100 || 0}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-cyan-950/40 border-cyan-500/10 overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <AlertCircle size={80} className="text-red-400" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-cyan-500 uppercase tracking-widest">
              Tunggakan / Belum Lunas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-400">
              {formatIDR(stats.unpaid)}
            </p>
            <p className="text-xs text-red-900/60 mt-1 font-bold">
              Segera ingatkan wali santri
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Table */}
      <div className="bg-cyan-950/40 border border-cyan-500/10 rounded-2xl overflow-hidden backdrop-blur-md">
        <div className="p-6 border-b border-cyan-500/10 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-600" />
            <Input
              placeholder="Cari Nama Santri atau NIS..."
              className="pl-10 bg-cyan-900/20 border-cyan-500/20 text-white placeholder:text-cyan-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Filter className="h-4 w-4 text-cyan-500" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px] bg-cyan-900/20 border-cyan-500/20 text-cyan-100">
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent className="bg-cyan-950 border-cyan-500/20 text-cyan-100">
                <SelectItem value="ALL">Semua Status</SelectItem>
                <SelectItem value="BELUM_LUNAS">Belum Lunas</SelectItem>
                <SelectItem value="CICIL">Dicicil</SelectItem>
                <SelectItem value="LUNAS">Lunas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {loading ? (
          <div className="p-20 text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent" />
            <p className="mt-4 text-cyan-500 font-bold tracking-widest animate-pulse uppercase text-xs">
              Memuat Data Keuangan...
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-cyan-900/20">
              <TableRow className="border-cyan-500/10 hover:bg-transparent">
                <TableHead className="text-cyan-500 uppercase text-[10px] font-bold tracking-widest">
                  Detail Santri
                </TableHead>
                <TableHead className="text-cyan-500 uppercase text-[10px] font-bold tracking-widest">
                  Judul Tagihan
                </TableHead>
                <TableHead className="text-cyan-500 uppercase text-[10px] font-bold tracking-widest">
                  Jumlah
                </TableHead>
                <TableHead className="text-cyan-500 uppercase text-[10px] font-bold tracking-widest">
                  Sisa
                </TableHead>
                <TableHead className="text-cyan-500 uppercase text-[10px] font-bold tracking-widest">
                  Status
                </TableHead>
                <TableHead className="text-right text-cyan-500 uppercase text-[10px] font-bold tracking-widest">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTagihan.map((t) => (
                <TableRow
                  key={t.id}
                  className="border-cyan-500/5 hover:bg-cyan-900/20 transition-colors"
                >
                  <TableCell>
                    <div>
                      <p className="font-bold text-white text-sm uppercase">
                        {t.santri.nama}
                      </p>
                      <p className="text-[10px] text-cyan-600 font-mono tracking-tighter">
                        {t.santri.nis}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-cyan-100 text-xs font-medium">
                    {t.judul}
                  </TableCell>
                  <TableCell className="text-white font-mono text-xs">
                    {formatIDR(t.jumlah)}
                  </TableCell>
                  <TableCell className="text-red-400/80 font-mono text-xs">
                    {t.sisaTagihan > 0 ? formatIDR(t.sisaTagihan) : "-"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={cn(
                        "text-[9px] px-2 py-0 border-none font-bold tracking-widest",
                        t.status === "LUNAS"
                          ? "bg-teal-500/20 text-teal-400"
                          : t.status === "CICIL"
                            ? "bg-blue-500/20 text-blue-400"
                            : "bg-red-500/20 text-red-400",
                      )}
                    >
                      {t.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="hover:bg-cyan-900/50"
                        >
                          <MoreVertical className="h-4 w-4 text-cyan-600" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-cyan-950 border-cyan-500/20 text-cyan-100"
                      >
                        <DropdownMenuItem
                          className="cursor-pointer hover:bg-cyan-900"
                          onSelect={() => handlePayConfirm(t.id)}
                        >
                          Konfirmasi Bayar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="cursor-pointer hover:bg-cyan-900"
                          onSelect={() => handlePrint(t)}
                        >
                          Print Kwitansi
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="cursor-pointer hover:bg-red-900/20 text-red-400"
                          onSelect={() => handleDelete(t.id)}
                        >
                          Hapus Tagihan
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filteredTagihan.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-64 text-center">
                    <div className="flex flex-col items-center justify-center text-cyan-700 gap-3">
                      <Receipt className="h-12 w-12 opacity-10" />
                      <p className="text-sm font-medium italic">
                        Tidak ada data tagihan ditemukan.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Generate Bills Modal */}
      <Dialog open={isGenerateModalOpen} onOpenChange={setIsGenerateModalOpen}>
        <DialogContent className="max-w-md bg-cyan-950 border-cyan-500/30">
          <form onSubmit={handleGenerate}>
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white uppercase italic tracking-wider flex items-center gap-2">
                <Wallet className="h-5 w-5 text-teal-400" />
                Masal Generate Kost
              </DialogTitle>
              <DialogDescription className="text-cyan-500 text-xs">
                Sistem akan membuat tagihan Kost secara massal untuk seluruh
                santri aktif pada bulan yang dipilih.
              </DialogDescription>
            </DialogHeader>

            <div className="py-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-cyan-100 text-xs uppercase font-bold tracking-widest">
                    Bulan Pelunasan
                  </Label>
                  <Select
                    value={generateData.bulan.toString()}
                    onValueChange={(v) =>
                      setGenerateData({ ...generateData, bulan: parseInt(v) })
                    }
                  >
                    <SelectTrigger className="bg-cyan-900/20 border-cyan-500/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 12 }).map((_, i) => (
                        <SelectItem key={i + 1} value={(i + 1).toString()}>
                          {getMonthName(i + 1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-cyan-100 text-xs uppercase font-bold tracking-widest">
                    Tahun
                  </Label>
                  <Input
                    type="number"
                    className="bg-cyan-900/20 border-cyan-500/20 text-white"
                    value={generateData.tahun}
                    onChange={(e) =>
                      setGenerateData({
                        ...generateData,
                        tahun: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-cyan-100 text-xs uppercase font-bold tracking-widest">
                  Nominal Per Santri (IDR)
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600 font-bold text-sm">
                    Rp
                  </span>
                  <Input
                    type="number"
                    className="pl-10 bg-cyan-900/20 border-cyan-500/20 text-white font-mono"
                    value={generateData.jumlah}
                    onChange={(e) =>
                      setGenerateData({
                        ...generateData,
                        jumlah: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <div className="p-4 bg-teal-500/10 border border-teal-500/20 rounded-xl">
                <p className="text-[10px] text-teal-400 leading-relaxed italic">
                  *Tagihan akan dibuat dengan status "BELUM LUNAS". Santri yang
                  sudah memiliki tagihan pada bulan & tahun ini tidak akan
                  dibuat ulang (mencegah duplikat).
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-cyan-500/10">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsGenerateModalOpen(false)}
                className="border-cyan-500/20 text-cyan-100"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-teal-500 text-cyan-950 font-bold hover:bg-teal-400 min-w-[140px]"
              >
                {isSubmitting ? (
                  <div className="h-4 w-4 border-2 border-cyan-950 border-t-transparent animate-spin rounded-full mx-auto" />
                ) : (
                  "Proses Sekarang"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

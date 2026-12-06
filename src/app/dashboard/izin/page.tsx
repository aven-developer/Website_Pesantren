"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Plus,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  RotateCcw,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Izin = {
  id: string;
  alasan: string;
  tglKeluar: string;
  tglKembali: string;
  status: string;
  catatan: string | null;
  createdAt: string;
  santri: { nama: string; nis: string };
};

type SantriOption = { id: string; nama: string; nis: string };

export default function IzinPage() {
  const [izinList, setIzinList] = useState<Izin[]>([]);
  const [santriList, setSantriList] = useState<SantriOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    santriId: "",
    alasan: "",
    tglKeluar: "",
    tglKembali: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resIzin, resSantri] = await Promise.all([
        fetch("/api/izin"),
        fetch("/api/santri"),
      ]);
      const izinData = await resIzin.json();
      const santriData = await resSantri.json();
      setIzinList(Array.isArray(izinData) ? izinData : []);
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
      const res = await fetch("/api/izin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setIsModalOpen(false);
        setForm({ santriId: "", alasan: "", tglKeluar: "", tglKembali: "" });
        fetchData();
      } else {
        const err = await res.json();
        alert(err.error || "Gagal mengajukan izin");
      }
    } catch {
      alert("Terjadi kesalahan sistem");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    const catatan = status === "DITOLAK" ? prompt("Alasan penolakan:") : null;
    try {
      const res = await fetch(`/api/izin/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, catatan }),
      });
      if (res.ok) fetchData();
      else alert("Gagal memperbarui status");
    } catch {
      alert("Terjadi kesalahan sistem");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus data izin ini?")) return;
    try {
      const res = await fetch(`/api/izin/${id}`, { method: "DELETE" });
      if (res.ok) fetchData();
      else alert("Gagal menghapus");
    } catch {
      alert("Terjadi kesalahan sistem");
    }
  };

  const filtered = izinList.filter((i) => {
    const matchSearch =
      i.santri.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.alasan.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === "ALL" || i.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusIcon = (s: string) => {
    switch (s) {
      case "PENDING":
        return <Clock className="h-3.5 w-3.5 text-yellow-400" />;
      case "DISETUJUI":
        return <CheckCircle className="h-3.5 w-3.5 text-green-400" />;
      case "DITOLAK":
        return <XCircle className="h-3.5 w-3.5 text-red-400" />;
      case "KEMBALI":
        return <RotateCcw className="h-3.5 w-3.5 text-blue-400" />;
      default:
        return null;
    }
  };

  const statusColor = (s: string) => {
    switch (s) {
      case "PENDING":
        return "bg-yellow-500/20 text-yellow-400";
      case "DISETUJUI":
        return "bg-green-500/20 text-green-400";
      case "DITOLAK":
        return "bg-red-500/20 text-red-400";
      case "KEMBALI":
        return "bg-blue-500/20 text-blue-400";
      default:
        return "bg-cyan-500/20 text-cyan-400";
    }
  };

  const stats = {
    total: izinList.length,
    pending: izinList.filter((i) => i.status === "PENDING").length,
    disetujui: izinList.filter((i) => i.status === "DISETUJUI").length,
    kembali: izinList.filter((i) => i.status === "KEMBALI").length,
  };

  const handleExportPDF = () => {
    const w = window.open("", "_blank");
    if (!w) return;
    const rows = filtered
      .map(
        (i) =>
          "<tr><td>" +
          i.santri.nama +
          "</td><td>" +
          i.santri.nis +
          "</td><td>" +
          i.alasan +
          "</td><td>" +
          new Date(i.tglKeluar).toLocaleDateString("id-ID") +
          "</td><td>" +
          new Date(i.tglKembali).toLocaleDateString("id-ID") +
          "</td><td>" +
          i.status +
          "</td><td>" +
          (i.catatan || "-") +
          "</td></tr>",
      )
      .join("");
    w.document.write(
      "<html><head><title>Laporan Perizinan Santri</title><style>" +
        "body{font-family:sans-serif;padding:30px;color:#333}" +
        "h1{color:#083344;border-bottom:2px solid #083344;padding-bottom:10px}" +
        ".stats{display:flex;gap:20px;margin:20px 0}" +
        ".stat{border:1px solid #ddd;padding:12px;border-radius:8px;flex:1;text-align:center}" +
        ".stat h3{font-size:10px;color:#666;margin:0}.stat p{font-size:18px;font-weight:bold;margin:4px 0 0}" +
        "table{width:100%;border-collapse:collapse;margin-top:20px}" +
        "th,td{border:1px solid #ddd;padding:7px;text-align:left;font-size:11px}" +
        "th{background:#f8fafc;color:#083344}" +
        ".footer{margin-top:30px;font-size:9px;color:#999;text-align:right}" +
        "</style></head><body>" +
        "<h1>Laporan Perizinan Santri</h1>" +
        "<p>Tanggal cetak: " +
        new Date().toLocaleDateString("id-ID") +
        "</p>" +
        "<div class='stats'>" +
        "<div class='stat'><h3>Total</h3><p>" +
        stats.total +
        "</p></div>" +
        "<div class='stat'><h3>Menunggu</h3><p>" +
        stats.pending +
        "</p></div>" +
        "<div class='stat'><h3>Disetujui</h3><p>" +
        stats.disetujui +
        "</p></div>" +
        "<div class='stat'><h3>Kembali</h3><p>" +
        stats.kembali +
        "</p></div>" +
        "</div>" +
        "<table><thead><tr><th>Nama</th><th>NIS</th><th>Alasan</th><th>Keluar</th><th>Kembali</th><th>Status</th><th>Catatan</th></tr></thead>" +
        "<tbody>" +
        rows +
        "</tbody></table>" +
        "<div class='footer'>Dicetak otomatis dari Sistem Manajemen Pondok Pesantren</div>" +
        "<script>window.print();</script></body></html>",
    );
    w.document.close();
  };

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 italic tracking-tighter">
            <CalendarDays className="h-8 w-8 text-teal-400" />
            E-IZIN SANTRI
          </h1>
          <p className="text-cyan-400/60 mt-1 uppercase text-[10px] tracking-[0.2em] font-black">
            Permohonan Izin Keluar & Pulang Santri
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="border-cyan-500/20 text-cyan-400"
            onClick={handleExportPDF}
          >
            <Download className="mr-2 h-4 w-4" /> Download PDF
          </Button>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-teal-500 hover:bg-teal-400 text-cyan-950 font-bold px-6"
          >
            <Plus className="mr-2 h-5 w-5" /> Ajukan Izin
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Izin", value: stats.total, color: "text-white" },
          { label: "Menunggu", value: stats.pending, color: "text-yellow-400" },
          {
            label: "Disetujui",
            value: stats.disetujui,
            color: "text-green-400",
          },
          {
            label: "Sudah Kembali",
            value: stats.kembali,
            color: "text-blue-400",
          },
        ].map((s) => (
          <Card key={s.label} className="bg-cyan-950/40 border-cyan-500/10">
            <CardContent className="p-4">
              <p className={cn("text-2xl font-black", s.color)}>{s.value}</p>
              <p className="text-[9px] text-cyan-600 uppercase font-bold tracking-widest">
                {s.label}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table */}
      <div className="bg-cyan-950/40 border border-cyan-500/10 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-cyan-500/10 flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-600" />
            <Input
              placeholder="Cari santri atau alasan..."
              className="pl-10 bg-cyan-900/20 border-cyan-500/20 text-white placeholder:text-cyan-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40 bg-cyan-900/20 border-cyan-500/20 text-cyan-100 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-cyan-950 border-cyan-500/20 text-cyan-100">
              <SelectItem value="ALL">Semua</SelectItem>
              <SelectItem value="PENDING">Menunggu</SelectItem>
              <SelectItem value="DISETUJUI">Disetujui</SelectItem>
              <SelectItem value="DITOLAK">Ditolak</SelectItem>
              <SelectItem value="KEMBALI">Kembali</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {loading ? (
          <div className="p-20 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent inline-block" />
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-cyan-900/20">
              <TableRow className="border-cyan-500/10">
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Santri
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Alasan
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Keluar
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Kembali
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Status
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest text-right">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((i) => (
                <TableRow
                  key={i.id}
                  className="border-cyan-500/5 hover:bg-cyan-900/20"
                >
                  <TableCell>
                    <p className="text-xs font-bold text-white uppercase">
                      {i.santri.nama}
                    </p>
                    <p className="text-[9px] text-cyan-600 font-mono">
                      {i.santri.nis}
                    </p>
                  </TableCell>
                  <TableCell className="text-cyan-100 text-xs max-w-[200px] truncate">
                    {i.alasan}
                  </TableCell>
                  <TableCell className="text-cyan-300 text-[10px] font-mono">
                    {new Date(i.tglKeluar).toLocaleDateString("id-ID")}
                  </TableCell>
                  <TableCell className="text-cyan-300 text-[10px] font-mono">
                    {new Date(i.tglKembali).toLocaleDateString("id-ID")}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={cn(
                        "text-[9px] border-none font-bold gap-1 flex items-center w-fit",
                        statusColor(i.status),
                      )}
                    >
                      {statusIcon(i.status)} {i.status}
                    </Badge>
                    {i.catatan && (
                      <p className="text-[9px] text-cyan-700 italic mt-1">
                        {i.catatan}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-cyan-500 text-xs hover:bg-cyan-900/40"
                        >
                          Aksi ▾
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-cyan-950 border-cyan-500/20 text-cyan-100"
                      >
                        {i.status === "PENDING" && (
                          <>
                            <DropdownMenuItem
                              onSelect={() =>
                                handleUpdateStatus(i.id, "DISETUJUI")
                              }
                              className="cursor-pointer text-green-400"
                            >
                              <CheckCircle className="mr-2 h-3.5 w-3.5" />{" "}
                              Setujui
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onSelect={() =>
                                handleUpdateStatus(i.id, "DITOLAK")
                              }
                              className="cursor-pointer text-red-400"
                            >
                              <XCircle className="mr-2 h-3.5 w-3.5" /> Tolak
                            </DropdownMenuItem>
                          </>
                        )}
                        {i.status === "DISETUJUI" && (
                          <DropdownMenuItem
                            onSelect={() => handleUpdateStatus(i.id, "KEMBALI")}
                            className="cursor-pointer text-blue-400"
                          >
                            <RotateCcw className="mr-2 h-3.5 w-3.5" /> Tandai
                            Kembali
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          onSelect={() => handleDelete(i.id)}
                          className="cursor-pointer text-red-400"
                        >
                          <XCircle className="mr-2 h-3.5 w-3.5" /> Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-40 text-center text-cyan-700 italic text-xs"
                  >
                    Belum ada data perizinan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Add Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-cyan-950 border-cyan-500/30 max-w-lg">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white uppercase italic tracking-tighter flex items-center gap-2">
                <CalendarDays className="text-teal-400 h-5 w-5" /> Ajukan Izin
                Santri
              </DialogTitle>
              <DialogDescription className="text-cyan-500 text-xs">
                Isi formulir permohonan izin keluar/pulang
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
              <div className="space-y-2">
                <Label className="text-xs uppercase font-bold text-cyan-100">
                  Alasan Izin
                </Label>
                <Input
                  className="bg-cyan-900/20 border-cyan-500/20 text-white"
                  placeholder="Contoh: Acara keluarga, Sakit, dll"
                  value={form.alasan}
                  onChange={(e) => setForm({ ...form, alasan: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Tanggal Keluar
                  </Label>
                  <Input
                    type="date"
                    className="bg-cyan-900/20 border-cyan-500/20 text-white"
                    value={form.tglKeluar}
                    onChange={(e) =>
                      setForm({ ...form, tglKeluar: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Tanggal Kembali
                  </Label>
                  <Input
                    type="date"
                    className="bg-cyan-900/20 border-cyan-500/20 text-white"
                    value={form.tglKembali}
                    onChange={(e) =>
                      setForm({ ...form, tglKembali: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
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
                className="bg-teal-500 text-cyan-950 font-bold hover:bg-teal-400"
              >
                {isSubmitting ? "Mengirim..." : "Kirim Permohonan"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

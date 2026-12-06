"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  Star,
  CheckCircle,
  Pencil,
  Trash2,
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

type Hafalan = {
  id: string;
  santriId: string;
  jenis: string;
  juz: number | null;
  surat: string | null;
  ayat: string | null;
  predikat: string | null;
  tanggal: string;
  santri: { nama: string; nis: string };
};

type SantriOption = { id: string; nama: string; nis: string };

const emptyForm = {
  santriId: "",
  jenis: "ZIYADAH",
  juz: "",
  surat: "",
  ayat: "",
  predikat: "LANCAR",
};

export default function AkademikPage() {
  const [hafalan, setHafalan] = useState<Hafalan[]>([]);
  const [santriList, setSantriList] = useState<SantriOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [jenisFilter, setJenisFilter] = useState("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resH, resS] = await Promise.all([
        fetch("/api/akademik/hafalan"),
        fetch("/api/santri"),
      ]);
      const hData = await resH.json();
      const sData = await resS.json();
      setHafalan(Array.isArray(hData) ? hData : []);
      setSantriList(Array.isArray(sData) ? sData : sData.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  const openEdit = (h: Hafalan) => {
    setEditingId(h.id);
    setForm({
      santriId: h.santriId,
      jenis: h.jenis,
      juz: h.juz?.toString() || "",
      surat: h.surat || "",
      ayat: h.ayat || "",
      predikat: h.predikat || "LANCAR",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const url = editingId
        ? `/api/akademik/hafalan/${editingId}`
        : "/api/akademik/hafalan";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setIsModalOpen(false);
        setForm(emptyForm);
        setEditingId(null);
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

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus data hafalan ini?")) return;
    try {
      const res = await fetch(`/api/akademik/hafalan/${id}`, {
        method: "DELETE",
      });
      if (res.ok) fetchData();
      else alert("Gagal menghapus");
    } catch {
      alert("Terjadi kesalahan");
    }
  };

  const filtered = hafalan.filter((h) => {
    const matchSearch =
      h.santri.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      h.santri.nis.includes(searchTerm);
    const matchJenis = jenisFilter === "ALL" || h.jenis === jenisFilter;
    return matchSearch && matchJenis;
  });

  const stats = {
    total: hafalan.length,
    ziyadah: hafalan.filter((h) => h.jenis === "ZIYADAH").length,
    murojaah: hafalan.filter((h) => h.jenis === "MUROJAAH").length,
    lancar: hafalan.filter((h) => h.predikat === "LANCAR").length,
  };

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 italic tracking-tighter">
            <BookOpen className="h-8 w-8 text-teal-400" />
            MONITORING HAFALAN
          </h1>
          <p className="text-cyan-400/60 mt-1 uppercase text-[10px] tracking-[0.2em] font-black">
            Pencatatan Ziyadah & Murojaah Santri
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-teal-500 hover:bg-teal-400 text-cyan-950 font-bold px-6"
        >
          <Plus className="mr-2 h-5 w-5" /> Tambah Setoran
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: "Total Setoran",
            value: stats.total,
            icon: BookOpen,
            color: "text-white",
          },
          {
            label: "Ziyadah",
            value: stats.ziyadah,
            icon: Plus,
            color: "text-teal-400",
          },
          {
            label: "Murojaah",
            value: stats.murojaah,
            icon: Star,
            color: "text-blue-400",
          },
          {
            label: "Predikat Lancar",
            value: stats.lancar,
            icon: CheckCircle,
            color: "text-green-400",
          },
        ].map((s) => (
          <Card key={s.label} className="bg-cyan-950/40 border-cyan-500/10">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-cyan-900/30 rounded-xl">
                <s.icon className={cn("h-5 w-5", s.color)} />
              </div>
              <div>
                <p className="text-2xl font-black text-white">{s.value}</p>
                <p className="text-[9px] text-cyan-600 uppercase font-bold tracking-widest">
                  {s.label}
                </p>
              </div>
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
              placeholder="Cari santri..."
              className="pl-10 bg-cyan-900/20 border-cyan-500/20 text-white placeholder:text-cyan-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-cyan-500" />
            <Select value={jenisFilter} onValueChange={setJenisFilter}>
              <SelectTrigger className="w-40 bg-cyan-900/20 border-cyan-500/20 text-cyan-100 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-cyan-950 border-cyan-500/20 text-cyan-100">
                <SelectItem value="ALL">Semua Jenis</SelectItem>
                <SelectItem value="ZIYADAH">Ziyadah</SelectItem>
                <SelectItem value="MUROJAAH">Murojaah</SelectItem>
              </SelectContent>
            </Select>
          </div>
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
                  Jenis
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Juz
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Surat
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Ayat
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Predikat
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest">
                  Tanggal
                </TableHead>
                <TableHead className="text-[10px] uppercase text-cyan-500 font-bold tracking-widest text-right">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((h) => (
                <TableRow
                  key={h.id}
                  className="border-cyan-500/5 hover:bg-cyan-900/20"
                >
                  <TableCell>
                    <p className="text-xs font-bold text-white uppercase">
                      {h.santri.nama}
                    </p>
                    <p className="text-[9px] text-cyan-600 font-mono">
                      {h.santri.nis}
                    </p>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={cn(
                        "text-[9px] border-none font-bold",
                        h.jenis === "ZIYADAH"
                          ? "bg-teal-500/20 text-teal-400"
                          : "bg-blue-500/20 text-blue-400",
                      )}
                    >
                      {h.jenis}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-cyan-100 text-xs font-mono">
                    {h.juz ?? "-"}
                  </TableCell>
                  <TableCell className="text-cyan-100 text-xs">
                    {h.surat || "-"}
                  </TableCell>
                  <TableCell className="text-cyan-100 text-xs font-mono">
                    {h.ayat || "-"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={cn(
                        "text-[9px] border-none font-bold",
                        h.predikat === "LANCAR"
                          ? "bg-green-500/20 text-green-400"
                          : h.predikat === "KURANG"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400",
                      )}
                    >
                      {h.predikat || "-"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-cyan-600 text-[10px]">
                    {new Date(h.tanggal).toLocaleDateString("id-ID")}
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
                        <DropdownMenuItem
                          onSelect={() => openEdit(h)}
                          className="cursor-pointer"
                        >
                          <Pencil className="mr-2 h-3.5 w-3.5 text-teal-400" />{" "}
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() => handleDelete(h.id)}
                          className="cursor-pointer text-red-400"
                        >
                          <Trash2 className="mr-2 h-3.5 w-3.5" /> Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="h-40 text-center text-cyan-700 italic text-xs"
                  >
                    Belum ada data setoran hafalan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-cyan-950 border-cyan-500/30 max-w-lg">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white uppercase italic tracking-tighter flex items-center gap-2">
                <BookOpen className="text-teal-400 h-5 w-5" />
                {editingId ? "Edit Setoran Hafalan" : "Tambah Setoran Hafalan"}
              </DialogTitle>
              <DialogDescription className="text-cyan-500 text-xs">
                {editingId
                  ? "Perbarui data setoran hafalan"
                  : "Catat setoran hafalan santri hari ini"}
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
                  disabled={!!editingId}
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
                    Jenis
                  </Label>
                  <Select
                    value={form.jenis}
                    onValueChange={(v) => setForm({ ...form, jenis: v })}
                  >
                    <SelectTrigger className="bg-cyan-900/20 border-cyan-500/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ZIYADAH">Ziyadah (Tambah)</SelectItem>
                      <SelectItem value="MUROJAAH">Murojaah (Ulang)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Predikat
                  </Label>
                  <Select
                    value={form.predikat}
                    onValueChange={(v) => setForm({ ...form, predikat: v })}
                  >
                    <SelectTrigger className="bg-cyan-900/20 border-cyan-500/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LANCAR">Lancar</SelectItem>
                      <SelectItem value="KURANG">Kurang Lancar</SelectItem>
                      <SelectItem value="TIDAK_LANCAR">Tidak Lancar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Juz
                  </Label>
                  <Input
                    type="number"
                    className="bg-cyan-900/20 border-cyan-500/20 text-white"
                    placeholder="1-30"
                    value={form.juz}
                    onChange={(e) => setForm({ ...form, juz: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Surat
                  </Label>
                  <Input
                    className="bg-cyan-900/20 border-cyan-500/20 text-white"
                    placeholder="Al-Baqarah"
                    value={form.surat}
                    onChange={(e) =>
                      setForm({ ...form, surat: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase font-bold text-cyan-100">
                    Ayat
                  </Label>
                  <Input
                    className="bg-cyan-900/20 border-cyan-500/20 text-white"
                    placeholder="1-10"
                    value={form.ayat}
                    onChange={(e) => setForm({ ...form, ayat: e.target.value })}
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
                {isSubmitting
                  ? "Menyimpan..."
                  : editingId
                    ? "Update Setoran"
                    : "Simpan Setoran"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

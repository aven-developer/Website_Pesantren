"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  GraduationCap,
  MapPin,
  Calendar,
  Phone,
  ArrowUpDown,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

type Santri = {
  id: string;
  nis: string;
  nama: string;
  gender: string;
  status: string;
  kamar?: { nama: string; gedung: string };
  wali: { nama: string };
  sekolahAsal?: string;
  kelas?: string;
  tahunMasuk?: number;
};

export default function SantriPage() {
  const [santri, setSantri] = useState<Santri[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [walis, setWalis] = useState<{ id: string; nama: string }[]>([]);
  const [rooms, setRooms] = useState<
    { id: string; nama: string; gedung: string }[]
  >([]);
  const [selectedSantri, setSelectedSantri] = useState<any>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    nis: "",
    nama: "",
    gender: "LAKI_LAKI",
    waliId: "",
    kamarId: "",
    nisn: "",
    nik: "",
    tempatLahir: "",
    tanggalLahir: "",
    alamat: "",
    sekolahAsal: "",
    kelas: "",
    tahunMasuk: "2024",
    kurikulum: "Salafiyah",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchSantri();
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [waliRes, roomRes] = await Promise.all([
        fetch("/api/wali"),
        fetch("/api/kamar"),
      ]);
      setWalis(await waliRes.json());
      setRooms(await roomRes.json());
    } catch (error) {
      console.error("Failed to fetch form data:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const url = isEditModalOpen
        ? `/api/santri/${selectedSantri.id}`
        : "/api/santri";
      const method = isEditModalOpen ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsAddModalOpen(false);
        setIsEditModalOpen(false);
        fetchSantri();
        resetForm();
      } else {
        const err = await res.json();
        alert(
          err.error ||
            `Gagal ${isEditModalOpen ? "mengubah" : "menambah"} santri`,
        );
      }
    } catch (error) {
      alert("Terjadi kesalahan sistem");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      nis: "",
      nama: "",
      gender: "LAKI_LAKI",
      waliId: "",
      kamarId: "",
      nisn: "",
      nik: "",
      tempatLahir: "",
      tanggalLahir: "",
      alamat: "",
      sekolahAsal: "",
      kelas: "",
      tahunMasuk: "2024",
      kurikulum: "Salafiyah",
    });
    setSelectedSantri(null);
  };

  const handleEdit = (s: any) => {
    setSelectedSantri(s);
    setFormData({
      nis: s.nis || "",
      nama: s.nama || "",
      gender: s.gender || "LAKI_LAKI",
      waliId: s.waliId || "",
      kamarId: s.kamarId || "none",
      nisn: s.nisn || "",
      nik: s.nik || "",
      tempatLahir: s.tempatLahir || "",
      tanggalLahir: s.tanggalLahir
        ? new Date(s.tanggalLahir).toISOString().split("T")[0]
        : "",
      alamat: s.alamat || "",
      sekolahAsal: s.sekolahAsal || "",
      kelas: s.kelas || "",
      tahunMasuk: s.tahunMasuk?.toString() || "2024",
      kurikulum: s.kurikulum || "Salafiyah",
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedSantri) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/santri/${selectedSantri.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setIsDeleteModalOpen(false);
        fetchSantri();
      } else {
        const err = await res.json();
        alert(err.error || "Gagal menghapus santri");
      }
    } catch (error) {
      alert("Terjadi kesalahan sistem");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fetchSantri = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/santri");
      const data = await res.json();
      setSantri(data);
    } catch (error) {
      console.error("Failed to fetch santri:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSantri = santri.filter((s) => {
    const matchesSearch =
      s.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.nis.includes(searchTerm);
    const matchesStatus = statusFilter === "ALL" || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "AKTIF":
        return "success";
      case "KELUAR":
        return "destructive";
      case "CUTI":
        return "warning";
      default:
        return "default";
    }
  };

  const SantriForm = ({ type = "add" }: { type?: "add" | "edit" }) => (
    <form onSubmit={handleSubmit}>
      <DialogHeader className="p-6 pb-0">
        <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
          {type === "add" ? "Pendaftaran Santri Baru" : "Edit Data Santri"}
        </DialogTitle>
        <DialogDescription className="text-cyan-500">
          Lengkapi formulir di bawah ini dengan data yang valid.
        </DialogDescription>
      </DialogHeader>

      <div className="p-6 space-y-8">
        {/* Section 1: Identitas Dasar */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-widest border-b border-teal-500/20 pb-2">
            1. Identitas Dasar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-cyan-100">
                NIS (Internal) <span className="text-red-500">*</span>
              </Label>
              <Input
                required
                placeholder="Contoh: 20240001"
                className="bg-cyan-900/20 border-cyan-500/20 focus:border-teal-500"
                value={formData.nis}
                onChange={(e) =>
                  setFormData({ ...formData, nis: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label className="text-cyan-100">
                Nama Lengkap <span className="text-red-500">*</span>
              </Label>
              <Input
                required
                placeholder="Nama sesuai ijazah"
                className="bg-cyan-900/20 border-cyan-500/20 focus:border-teal-500"
                value={formData.nama}
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label className="text-cyan-100">
                Jenis Kelamin <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.gender}
                onValueChange={(v) => setFormData({ ...formData, gender: v })}
              >
                <SelectTrigger className="bg-cyan-900/20 border-cyan-500/20">
                  <SelectValue placeholder="Pilih..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LAKI_LAKI">Laki-laki</SelectItem>
                  <SelectItem value="PEREMPUAN">Perempuan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-cyan-100">
                Status <span className="text-red-500">*</span>
              </Label>
              <Badge
                variant={formData.nis ? "success" : "default"}
                className="h-10 w-full justify-center"
              >
                AKTIF
              </Badge>
            </div>
          </div>
        </div>

        {/* Section 2: Administrasi Nasional */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-widest border-b border-teal-500/20 pb-2">
            2. Administrasi Nasional
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-cyan-100">NISN (Nasional)</Label>
              <Input
                placeholder="10 digit nomor NISN"
                className="bg-cyan-900/20 border-cyan-500/20"
                value={formData.nisn}
                onChange={(e) =>
                  setFormData({ ...formData, nisn: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label className="text-cyan-100">NIK (Sesuai KK)</Label>
              <Input
                placeholder="16 digit nomor NIK"
                className="bg-cyan-900/20 border-cyan-500/20"
                value={formData.nik}
                onChange={(e) =>
                  setFormData({ ...formData, nik: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        {/* Section 3: Kelahiran & Alamat */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-widest border-b border-teal-500/20 pb-2">
            3. Kelahiran & Alamat
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-cyan-100">Tempat Lahir</Label>
              <Input
                placeholder="Contoh: Probolinggo"
                className="bg-cyan-900/20 border-cyan-500/20"
                value={formData.tempatLahir}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tempatLahir: e.target.value,
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label className="text-cyan-100">Tanggal Lahir</Label>
              <Input
                type="date"
                className="bg-cyan-900/20 border-cyan-500/20"
                value={formData.tanggalLahir}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tanggalLahir: e.target.value,
                  })
                }
              />
            </div>
            <div className="col-span-1 md:col-span-2 space-y-2">
              <Label className="text-cyan-100">Alamat Lengkap</Label>
              <Input
                placeholder="Nama jalan, RT/RW, Desa, Kecamatan"
                className="bg-cyan-900/20 border-cyan-500/20"
                value={formData.alamat}
                onChange={(e) =>
                  setFormData({ ...formData, alamat: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        {/* Section 4: Akademik & Relasi */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-widest border-b border-teal-500/20 pb-2">
            4. Akademik & Plotting
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-cyan-100">Sekolah Asal</Label>
              <Input
                placeholder="Contoh: SMPN 1 Kraksaan"
                className="bg-cyan-900/20 border-cyan-500/20"
                value={formData.sekolahAsal}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    sekolahAsal: e.target.value,
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label className="text-cyan-100">Kelas</Label>
              <Input
                placeholder="Contoh: 7A / X-IPA"
                className="bg-cyan-900/20 border-cyan-500/20"
                value={formData.kelas}
                onChange={(e) =>
                  setFormData({ ...formData, kelas: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label className="text-cyan-100">
                Wali Santri <span className="text-red-500">*</span>
              </Label>
              {walis.length === 0 ? (
                <div className="text-xs text-amber-400 bg-amber-400/10 p-2 rounded border border-amber-400/20">
                  Belum ada data Wali. Silakan buat Wali di database terlebih
                  dahulu.
                </div>
              ) : (
                <Select
                  required
                  value={formData.waliId}
                  onValueChange={(v) => setFormData({ ...formData, waliId: v })}
                >
                  <SelectTrigger className="bg-cyan-900/20 border-cyan-500/20">
                    <SelectValue placeholder="Pilih Wali..." />
                  </SelectTrigger>
                  <SelectContent>
                    {walis.map((w) => (
                      <SelectItem key={w.id} value={w.id}>
                        {w.nama}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
            <div className="space-y-2">
              <Label className="text-cyan-100">Kamar / Asrama</Label>
              <Select
                value={formData.kamarId || "none"}
                onValueChange={(v) => setFormData({ ...formData, kamarId: v })}
              >
                <SelectTrigger className="bg-cyan-900/20 border-cyan-500/20">
                  <SelectValue placeholder="Pilih Kamar (Opsional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">--- Kosong ---</SelectItem>
                  {rooms.map((r) => (
                    <SelectItem key={r.id} value={r.id}>
                      {r.nama} ({r.gedung})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-cyan-500/10 flex justify-end gap-3 sticky bottom-0 bg-cyan-950/80 backdrop-blur-md">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setIsAddModalOpen(false);
            setIsEditModalOpen(false);
            resetForm();
          }}
        >
          Batal
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-teal-500 text-cyan-950 font-bold hover:bg-teal-400 px-8 disabled:opacity-50"
        >
          {isSubmitting ? (
            <div className="h-5 w-5 border-2 border-cyan-950 border-t-transparent animate-spin rounded-full shadow-[0_0_10px_rgba(20,184,166,0.5)]" />
          ) : type === "add" ? (
            "Simpan Data"
          ) : (
            "Update Data"
          )}
        </Button>
      </div>
    </form>
  );

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-teal-400 font-sans" />
            Manajemen Santri
          </h1>
          <p className="text-cyan-400/60 mt-1">
            Kelola data biodata, akademik, dan asrama santri.
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setIsAddModalOpen(true);
          }}
          className="bg-teal-500 hover:bg-teal-400 text-cyan-950 font-bold px-6 shadow-[0_0_20px_rgba(20,184,166,0.2)]"
        >
          <Plus className="mr-2 h-5 w-5" /> Tambah Santri
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-cyan-400/70 text-sm font-medium">
              Total Santri
            </span>
            <Users className="h-5 w-5 text-teal-400" />
          </div>
          <p className="text-3xl font-bold text-white">{santri.length}</p>
        </div>
        <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-cyan-400/70 text-sm font-medium">
              Santri Putra
            </span>
            <div className="h-5 w-5 text-blue-400 font-bold">L</div>
          </div>
          <p className="text-3xl font-bold text-white">
            {santri.filter((s) => s.gender === "LAKI_LAKI").length}
          </p>
        </div>
        <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-cyan-400/70 text-sm font-medium">
              Santri Putri
            </span>
            <div className="h-5 w-5 text-pink-400 font-bold">P</div>
          </div>
          <p className="text-3xl font-bold text-white">
            {santri.filter((s) => s.gender === "PEREMPUAN").length}
          </p>
        </div>
      </div>

      {/* Filters & Actions */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-cyan-900/20 p-4 rounded-xl border border-cyan-500/10">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-500/50" />
          <Input
            placeholder="Cari nama atau NIS..."
            className="pl-10 bg-cyan-950/50 border-cyan-500/20 text-cyan-100 placeholder:text-cyan-800"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-40 bg-cyan-950/50 border-cyan-500/20 text-cyan-100">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Semua Status</SelectItem>
              <SelectItem value="AKTIF">Aktif</SelectItem>
              <SelectItem value="KELUAR">Keluar</SelectItem>
              <SelectItem value="CUTI">Cuti</SelectItem>
              <SelectItem value="LULUS">Lulus</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="border-cyan-500/20 hover:bg-cyan-900/50"
          >
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Santri Table */}
      <div className="bg-cyan-950/40 border border-cyan-500/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md">
        {loading ? (
          <div className="p-20 text-center">
            <div className="animate-spin h-10 w-10 border-4 border-teal-500 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-cyan-400 animate-pulse font-sans">
              Memuat data santri...
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-cyan-900/30">
              <TableRow>
                <TableHead>Santri</TableHead>
                <TableHead>NIS</TableHead>
                <TableHead>Kelas/Pendidikan</TableHead>
                <TableHead>Kamar</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSantri.map((s) => (
                <TableRow key={s.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-cyan-800 flex items-center justify-center text-teal-400 font-bold border border-teal-500/20">
                        {s.nama.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white text-base">
                          {s.nama}
                        </p>
                        <p className="text-xs text-cyan-500">
                          {s.gender === "LAKI_LAKI" ? "Putra" : "Putri"}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-cyan-400">
                    {s.nis}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <p className="text-sm text-cyan-100">{s.kelas || "-"}</p>
                      <p className="text-xs text-cyan-500 italic">
                        {s.sekolahAsal || "-"}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    {s.kamar ? (
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-cyan-100">
                          {s.kamar.nama}
                        </p>
                        <p className="text-[10px] text-cyan-500 uppercase tracking-tighter">
                          {s.kamar.gedung}
                        </p>
                      </div>
                    ) : (
                      <span className="text-xs text-cyan-700 italic">
                        Belum ada kamar
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(s.status) as any}>
                      {s.status}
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
                          <MoreVertical className="h-4 w-4 text-cyan-400" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-cyan-950 border-cyan-500/20 text-cyan-100"
                      >
                        <DropdownMenuItem
                          className="cursor-pointer hover:bg-cyan-900"
                          onClick={() => {
                            setSelectedSantri(s);
                            setIsViewModalOpen(true);
                          }}
                        >
                          <Eye className="mr-2 h-4 w-4 text-teal-400" /> Lihat
                          Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="cursor-pointer hover:bg-cyan-900"
                          onClick={() => handleEdit(s)}
                        >
                          <Edit className="mr-2 h-4 w-4 text-blue-400" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="cursor-pointer hover:bg-red-900/20 text-red-400"
                          onClick={() => {
                            setSelectedSantri(s);
                            setIsDeleteModalOpen(true);
                          }}
                        >
                          <Trash2 className="mr-2 h-4 w-4" /> Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filteredSantri.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-64 text-center">
                    <div className="flex flex-col items-center justify-center text-cyan-600 gap-2">
                      <Search className="h-10 w-10 opacity-20" />
                      <p>Tidak ada data santri ditemukan.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Add Santri Dialog */}
      <Dialog
        open={isAddModalOpen}
        onOpenChange={(open) => {
          setIsAddModalOpen(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="max-w-3xl bg-cyan-950 border-cyan-500/30 max-h-[90vh] overflow-y-auto overflow-x-hidden p-0">
          <SantriForm type="add" />
        </DialogContent>
      </Dialog>

      {/* Edit Santri Dialog */}
      <Dialog
        open={isEditModalOpen}
        onOpenChange={(open) => {
          setIsEditModalOpen(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="max-w-3xl bg-cyan-950 border-cyan-500/30 max-h-[90vh] overflow-y-auto overflow-x-hidden p-0">
          <SantriForm type="edit" />
        </DialogContent>
      </Dialog>

      {/* View Detail Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-2xl bg-cyan-950 border-cyan-500/30 p-0 overflow-hidden">
          {selectedSantri && (
            <>
              <DialogHeader className="p-6 bg-gradient-to-br from-cyan-900/50 to-cyan-950 border-b border-cyan-500/10">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-cyan-800 flex items-center justify-center text-teal-400 text-2xl font-bold border-2 border-teal-500/30">
                    {selectedSantri.nama.charAt(0)}
                  </div>
                  <div>
                    <DialogTitle className="text-2xl font-bold text-white uppercase italic tracking-wider">
                      {selectedSantri.nama}
                    </DialogTitle>
                    <div className="flex gap-2 mt-1">
                      <Badge
                        variant="outline"
                        className="border-cyan-500/30 text-cyan-400"
                      >
                        NIS: {selectedSantri.nis}
                      </Badge>
                      <Badge
                        variant={getStatusVariant(selectedSantri.status) as any}
                      >
                        {selectedSantri.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </DialogHeader>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[60vh] overflow-y-auto">
                <div className="space-y-4">
                  <h4 className="text-teal-400 font-bold text-sm uppercase tracking-widest border-b border-teal-500/10 pb-1">
                    Biodata
                  </h4>
                  <div className="space-y-2">
                    <p className="text-xs text-cyan-500 uppercase">
                      Jenis Kelamin
                    </p>
                    <p className="text-cyan-100">
                      {selectedSantri.gender === "LAKI_LAKI"
                        ? "Laki-laki"
                        : "Perempuan"}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-cyan-500 uppercase">
                      Tempat, Tgl Lahir
                    </p>
                    <p className="text-cyan-100">
                      {selectedSantri.tempatLahir || "-"},{" "}
                      {selectedSantri.tanggalLahir
                        ? new Date(
                            selectedSantri.tanggalLahir,
                          ).toLocaleDateString("id-ID")
                        : "-"}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-cyan-500 uppercase">Alamat</p>
                    <p className="text-cyan-100 text-sm">
                      {selectedSantri.alamat || "-"}
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-teal-400 font-bold text-sm uppercase tracking-widest border-b border-teal-500/10 pb-1">
                    Akademik
                  </h4>
                  <div className="space-y-2">
                    <p className="text-xs text-cyan-500 uppercase">
                      Sekolah Asal
                    </p>
                    <p className="text-cyan-100">
                      {selectedSantri.sekolahAsal || "-"}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-cyan-500 uppercase">Kelas</p>
                    <p className="text-cyan-100">
                      {selectedSantri.kelas || "-"}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-cyan-500 uppercase">Kamar</p>
                    <p className="text-cyan-100">
                      {selectedSantri.kamar?.nama || "Belum ada kamar"} (
                      {selectedSantri.kamar?.gedung || "-"})
                    </p>
                  </div>
                </div>
                <div className="col-span-full space-y-4">
                  <h4 className="text-teal-400 font-bold text-sm uppercase tracking-widest border-b border-teal-500/10 pb-1">
                    Administrasi
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-cyan-500 uppercase">
                        Wali Santri
                      </p>
                      <p className="text-cyan-100">
                        {selectedSantri.wali?.nama || "-"}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-cyan-500 uppercase">
                        NISN / NIK
                      </p>
                      <p className="text-cyan-100 text-sm">
                        {selectedSantri.nisn || "-"} /{" "}
                        {selectedSantri.nik || "-"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-cyan-900/20 border-t border-cyan-500/10 flex justify-end">
                <Button
                  onClick={() => setIsViewModalOpen(false)}
                  className="bg-cyan-800 hover:bg-cyan-700"
                >
                  Tutup
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="max-w-md bg-cyan-950 border-red-500/30">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
              <Trash2 className="h-5 w-5 text-red-500" /> Hapus Santri
            </DialogTitle>
            <DialogDescription className="text-cyan-500">
              Apakah Anda yakin ingin menghapus data{" "}
              <strong>{selectedSantri?.nama}</strong>? Tindakan ini tidak dapat
              dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Batal
            </Button>
            <Button
              disabled={isSubmitting}
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-500 text-white font-bold"
            >
              {isSubmitting ? "Menghapus..." : "Ya, Hapus"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  Home,
  Plus,
  Building2,
  Users,
  MoreVertical,
  Edit,
  Trash2,
  DoorOpen,
  ArrowRightLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type Kamar = {
  id: string;
  nama: string;
  gedung: string;
  blok: string;
  kapasitas: number;
  gender: string;
  _count: { santri: number };
  santri?: { id: string; nama: string; nis: string }[];
};

export default function KamarPage() {
  const [kamar, setKamar] = useState<Kamar[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedKamar, setSelectedKamar] = useState<Kamar | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nama: "",
    gedung: "",
    blok: "",
    kapasitas: "10",
    gender: "LAKI_LAKI",
  });

  useEffect(() => {
    fetchKamar();
  }, []);

  const fetchKamar = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/kamar");
      const data = await res.json();
      setKamar(data);
    } catch (error) {
      console.error("Failed to fetch rooms:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const url = isEditModalOpen
        ? `/api/kamar/${selectedKamar?.id}`
        : "/api/kamar";
      const method = isEditModalOpen ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsAddModalOpen(false);
        setIsEditModalOpen(false);
        fetchKamar();
        resetForm();
      } else {
        const err = await res.json();
        alert(
          err.error ||
            `Gagal ${isEditModalOpen ? "mengubah" : "menambah"} kamar`,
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
      nama: "",
      gedung: "",
      blok: "",
      kapasitas: "10",
      gender: "LAKI_LAKI",
    });
    setSelectedKamar(null);
  };

  const handleEdit = (room: Kamar) => {
    setSelectedKamar(room);
    setFormData({
      nama: room.nama,
      gedung: room.gedung,
      blok: room.blok || "",
      kapasitas: room.kapasitas.toString(),
      gender: room.gender,
    });
    setIsEditModalOpen(true);
  };

  const handleView = async (room: Kamar) => {
    setSelectedKamar(room);
    setIsViewModalOpen(true);
    try {
      const res = await fetch(`/api/kamar/${room.id}`);
      const data = await res.json();
      setSelectedKamar(data);
    } catch (error) {
      console.error("Failed to fetch room details:", error);
    }
  };

  const handleDelete = async () => {
    if (!selectedKamar) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/kamar/${selectedKamar.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setIsDeleteModalOpen(false);
        fetchKamar();
        setSelectedKamar(null);
      } else {
        const err = await res.json();
        alert(err.error || "Gagal menghapus kamar");
      }
    } catch (error) {
      alert("Terjadi kesalahan sistem");
    } finally {
      setIsSubmitting(false);
    }
  };

  const KamarForm = ({ type = "add" }: { type?: "add" | "edit" }) => (
    <form onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle className="text-xl font-bold text-white">
          {type === "add" ? "Tambah Kamar Baru" : "Edit Kamar"}
        </DialogTitle>
        <DialogDescription className="text-cyan-500">
          Masukkan detil kamar baru untuk asrama santri.
        </DialogDescription>
      </DialogHeader>

      <div className="py-6 space-y-4">
        <div className="space-y-2">
          <Label className="text-cyan-100">Nama/Nomor Kamar</Label>
          <Input
            required
            placeholder="Contoh: Kamar 01 / Abu Bakar"
            className="bg-cyan-900/20 border-cyan-500/20 text-white"
            value={formData.nama}
            onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-cyan-100">Gedung</Label>
            <Input
              required
              placeholder="Contoh: Gedung A"
              className="bg-cyan-900/20 border-cyan-500/20 text-white"
              value={formData.gedung}
              onChange={(e) =>
                setFormData({ ...formData, gedung: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label className="text-cyan-100">Blok/Lantai</Label>
            <Input
              placeholder="Contoh: Lt. 1"
              className="bg-cyan-900/20 border-cyan-500/20 text-white"
              value={formData.blok}
              onChange={(e) =>
                setFormData({ ...formData, blok: e.target.value })
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-cyan-100">Kapasitas</Label>
            <Input
              type="number"
              required
              className="bg-cyan-900/20 border-cyan-500/20 text-white"
              value={formData.kapasitas}
              onChange={(e) =>
                setFormData({ ...formData, kapasitas: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label className="text-cyan-100">Peruntukan</Label>
            <Select
              value={formData.gender}
              onValueChange={(v) => setFormData({ ...formData, gender: v })}
            >
              <SelectTrigger className="bg-cyan-900/20 border-cyan-500/20 text-white">
                <SelectValue placeholder="Pilih..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="LAKI_LAKI">PUTRA</SelectItem>
                <SelectItem value="PEREMPUAN">PUTRI</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-cyan-500/10">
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
          className="bg-teal-500 text-cyan-950 font-bold hover:bg-teal-400 min-w-[100px]"
        >
          {isSubmitting ? (
            <div className="h-5 w-5 border-2 border-cyan-950 border-t-transparent animate-spin rounded-full mx-auto" />
          ) : type === "add" ? (
            "Simpan Kamar"
          ) : (
            "Update Kamar"
          )}
        </Button>
      </div>
    </form>
  );

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Home className="h-8 w-8 text-teal-400" />
            Manajemen Kamar
          </h1>
          <p className="text-cyan-400/60 mt-1">
            Kelola data gedung, kamar, dan ploting asrama santri.
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setIsAddModalOpen(true);
          }}
          className="bg-teal-500 hover:bg-teal-400 text-cyan-950 font-bold px-6 shadow-[0_0_20px_rgba(20,184,166,0.2)]"
        >
          <Plus className="mr-2 h-5 w-5" /> Tambah Kamar
        </Button>
      </div>

      {/* Rooms Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-48 rounded-2xl bg-cyan-900/10 border border-cyan-500/10 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kamar.map((room) => {
            const occupancyRate = (room._count.santri / room.kapasitas) * 100;
            const isFull = room._count.santri >= room.kapasitas;

            return (
              <Card
                key={room.id}
                className="bg-cyan-950/40 border-cyan-500/10 hover:border-teal-500/30 transition-all group overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 rounded-xl bg-cyan-900/30 text-teal-400 group-hover:scale-110 transition-transform">
                        <DoorOpen className="h-6 w-6" />
                      </div>
                      <Badge
                        variant={
                          room.gender === "LAKI_LAKI"
                            ? "default"
                            : "destructive"
                        }
                        className="text-[10px] px-2 py-0"
                      >
                        {room.gender === "LAKI_LAKI" ? "PUTRA" : "PUTRI"}
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors uppercase">
                        {room.nama}
                      </h3>
                      <p className="text-sm text-cyan-500 flex items-center gap-1.5 mt-1">
                        <Building2 className="h-3 w-3" />
                        {room.gedung} {room.blok && `| ${room.blok}`}
                      </p>
                    </div>

                    <div className="mt-6 space-y-2">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-cyan-400/70 italic">
                          Kapasitas: {room._count.santri}/{room.kapasitas}
                        </span>
                        <span
                          className={cn(
                            "font-bold",
                            isFull ? "text-red-400" : "text-teal-400",
                          )}
                        >
                          {Math.round(occupancyRate)}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-cyan-900 rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-500",
                            isFull ? "bg-red-500" : "bg-teal-500",
                          )}
                          style={{ width: `${occupancyRate}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex border-t border-cyan-500/10 bg-cyan-900/10 py-2 px-1">
                    <Button
                      variant="ghost"
                      className="flex-1 text-xs text-cyan-400 hover:text-teal-400"
                      onClick={() => handleView(room)}
                    >
                      <Users className="mr-2 h-3.5 w-3.5" /> Daftar Santri
                    </Button>
                    <div className="w-px bg-cyan-500/10 h-8 self-center" />
                    <Button
                      variant="ghost"
                      className="flex-1 text-xs text-cyan-400 hover:text-teal-400"
                    >
                      <ArrowRightLeft className="mr-2 h-3.5 w-3.5" /> Pindah
                      Plot
                    </Button>
                    <div className="w-px bg-cyan-500/10 h-8 self-center" />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-cyan-400 hover:text-teal-400"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-cyan-950 border-cyan-500/20 text-cyan-100"
                      >
                        <DropdownMenuItem
                          className="cursor-pointer hover:bg-cyan-900"
                          onClick={() => handleEdit(room)}
                        >
                          <Edit className="mr-2 h-3.5 w-3.5 text-blue-400" />{" "}
                          Edit Kamar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="cursor-pointer hover:bg-red-900/20 text-red-400"
                          onClick={() => {
                            setSelectedKamar(room);
                            setIsDeleteModalOpen(true);
                          }}
                        >
                          <Trash2 className="mr-2 h-3.5 w-3.5" /> Hapus Kamar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add Kamar Dialog */}
      <Dialog
        open={isAddModalOpen}
        onOpenChange={(open) => {
          setIsAddModalOpen(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="max-w-md bg-cyan-950 border-cyan-500/30">
          <KamarForm type="add" />
        </DialogContent>
      </Dialog>

      {/* Edit Kamar Dialog */}
      <Dialog
        open={isEditModalOpen}
        onOpenChange={(open) => {
          setIsEditModalOpen(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="max-w-md bg-cyan-950 border-cyan-500/30">
          <KamarForm type="edit" />
        </DialogContent>
      </Dialog>

      {/* View Detail Modal (Student List) */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-lg bg-cyan-950 border-cyan-500/30 font-sans">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white uppercase tracking-tight">
              Daftar Santri - {selectedKamar?.nama}
            </DialogTitle>
            <DialogDescription className="text-cyan-500">
              {selectedKamar?.gedung} | Kapasitas:{" "}
              {selectedKamar?._count?.santri}/{selectedKamar?.kapasitas}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {selectedKamar?.santri && selectedKamar.santri.length > 0 ? (
                selectedKamar.santri.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-cyan-900/20 border border-cyan-500/10"
                  >
                    <div>
                      <p className="font-bold text-white text-sm uppercase">
                        {s.nama}
                      </p>
                      <p className="text-xs text-cyan-500 font-mono italic">
                        {s.nis}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-teal-500/20 text-teal-400 text-[10px]"
                    >
                      PENGHUNI
                    </Badge>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-cyan-600 italic">
                  Belum ada santri di kamar ini.
                </div>
              )}
            </div>
          </div>
          <div className="flex justify-end pt-4 border-t border-cyan-500/10">
            <Button
              onClick={() => setIsViewModalOpen(false)}
              className="bg-cyan-800 hover:bg-cyan-700"
            >
              Tutup
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="max-w-md bg-cyan-950 border-red-500/30 font-sans">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
              <Trash2 className="h-5 w-5 text-red-500" /> Hapus Kamar
            </DialogTitle>
            <DialogDescription className="text-cyan-500">
              Apakah Anda yakin ingin menghapus{" "}
              <strong>{selectedKamar?.nama}</strong>? Tindakan ini permanen.
            </DialogDescription>
          </DialogHeader>

          {selectedKamar?._count?.santri && selectedKamar._count.santri > 0 && (
            <div className="p-3 bg-red-900/20 border border-red-500/20 rounded-lg text-xs text-red-400 mt-2">
              <strong>Peringatan!</strong> Kamar ini masih berisi{" "}
              {selectedKamar._count.santri} santri. Anda tidak dapat menghapus
              kamar yang masih berpenghuni.
            </div>
          )}

          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Batal
            </Button>
            <Button
              disabled={
                isSubmitting ||
                (selectedKamar?._count?.santri
                  ? selectedKamar._count.santri > 0
                  : false)
              }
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

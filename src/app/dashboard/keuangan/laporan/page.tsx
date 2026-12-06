"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Download,
  FileSpreadsheet,
  Banknote,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type TagihanItem = {
  id: string;
  judul: string;
  jenis: string;
  jumlah: number;
  sisaTagihan: number;
  status: string;
  createdAt: string;
  santri: { nama: string; nis: string };
};

export default function LaporanKeuanganPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [tagihan, setTagihan] = useState<TagihanItem[]>([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/keuangan/tagihan");
      const tagihanData = await res.json();
      const list = Array.isArray(tagihanData) ? tagihanData : [];
      setTagihan(list);

      const totalIncome = list
        .filter((t: any) => t.status === "LUNAS")
        .reduce((acc: number, curr: any) => acc + curr.jumlah, 0);
      const pendingIncome = list
        .filter((t: any) => t.status !== "LUNAS")
        .reduce((acc: number, curr: any) => acc + curr.sisaTagihan, 0);

      setData({
        totalIncome,
        pendingIncome,
        activeBills: list.length,
        completionRate:
          list.length > 0
            ? (list.filter((t: any) => t.status === "LUNAS").length /
                list.length) *
              100
            : 0,
      });
    } catch (error) {
      console.error("Failed to fetch reports:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatIDR = (num: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);

  const handleExportExcel = () => {
    const headers = [
      "Nama Santri",
      "NIS",
      "Judul",
      "Jenis",
      "Jumlah",
      "Sisa",
      "Status",
      "Tanggal",
    ];
    const rows = tagihan.map((t) => [
      t.santri.nama,
      t.santri.nis,
      t.judul,
      t.jenis,
      t.jumlah,
      t.sisaTagihan,
      t.status,
      new Date(t.createdAt).toLocaleDateString("id-ID"),
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      headers.join(",") +
      "\n" +
      rows.map((r) => r.join(",")).join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute(
      "download",
      "Laporan_Keuangan_" + new Date().toISOString().slice(0, 10) + ".csv",
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    const w = window.open("", "_blank");
    if (!w) return;
    const tableRows = tagihan
      .map(
        (t) =>
          "<tr><td>" +
          t.santri.nama +
          "</td><td>" +
          t.santri.nis +
          "</td><td>" +
          t.judul +
          "</td><td>" +
          formatIDR(t.jumlah) +
          "</td><td>" +
          formatIDR(t.sisaTagihan) +
          "</td><td>" +
          t.status +
          "</td></tr>",
      )
      .join("");
    w.document.write(
      "<html><head><title>Laporan Keuangan</title><style>" +
        "body{font-family:sans-serif;padding:30px;color:#333}" +
        "h1{color:#083344;border-bottom:2px solid #083344;padding-bottom:10px}" +
        ".stats{display:flex;gap:20px;margin:20px 0}" +
        ".stat{border:1px solid #ddd;padding:15px;border-radius:8px;flex:1;text-align:center}" +
        ".stat h3{font-size:11px;color:#666;margin:0}.stat p{font-size:20px;font-weight:bold;margin:5px 0 0}" +
        "table{width:100%;border-collapse:collapse;margin-top:20px}" +
        "th,td{border:1px solid #ddd;padding:8px;text-align:left;font-size:11px}" +
        "th{background:#f8fafc;color:#083344}" +
        ".footer{margin-top:30px;font-size:9px;color:#999;text-align:right}" +
        "</style></head><body>" +
        "<h1>Laporan Keuangan Pondok Pesantren</h1>" +
        "<p>Tanggal cetak: " +
        new Date().toLocaleDateString("id-ID") +
        "</p>" +
        "<div class='stats'>" +
        "<div class='stat'><h3>Total Pendapatan</h3><p>" +
        formatIDR(data?.totalIncome || 0) +
        "</p></div>" +
        "<div class='stat'><h3>Total Piutang</h3><p>" +
        formatIDR(data?.pendingIncome || 0) +
        "</p></div>" +
        "<div class='stat'><h3>Efisiensi</h3><p>" +
        Math.round(data?.completionRate || 0) +
        "%</p></div>" +
        "<div class='stat'><h3>Tagihan Aktif</h3><p>" +
        (data?.activeBills || 0) +
        "</p></div>" +
        "</div>" +
        "<table><thead><tr><th>Nama</th><th>NIS</th><th>Judul</th><th>Jumlah</th><th>Sisa</th><th>Status</th></tr></thead>" +
        "<tbody>" +
        tableRows +
        "</tbody></table>" +
        "<div class='footer'>Dicetak otomatis dari Sistem Manajemen Pondok Pesantren</div>" +
        "<script>window.print();</script></body></html>",
    );
    w.document.close();
  };

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white italic tracking-tighter flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-teal-400" />
            LAPORAN KEUANGAN
          </h1>
          <p className="text-cyan-400/60 uppercase text-[10px] tracking-widest font-bold">
            Ikhtisar Pendapatan & Tunggakan Operasional
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="border-cyan-500/20 text-cyan-400"
            onClick={handleExportExcel}
          >
            <FileSpreadsheet className="mr-2 h-4 w-4" /> Excel
          </Button>
          <Button
            className="bg-teal-500 text-cyan-950 font-bold"
            onClick={handleExportPDF}
          >
            <Download className="mr-2 h-4 w-4" /> PDF Report
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-cyan-950/40 border-cyan-500/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">
              Total Pendapatan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-2xl font-black text-white font-mono">
                {formatIDR(data?.totalIncome || 0)}
              </p>
              <div className="p-2 bg-teal-500/10 rounded-lg">
                <ArrowUpRight className="text-teal-400 h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-cyan-950/40 border-cyan-500/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">
              Total Piutang
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-2xl font-black text-white font-mono">
                {formatIDR(data?.pendingIncome || 0)}
              </p>
              <div className="p-2 bg-red-500/10 rounded-lg">
                <ArrowDownRight className="text-red-400 h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-cyan-950/40 border-cyan-500/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">
              Efisiensi Koleksi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-2xl font-black text-white font-mono">
                {Math.round(data?.completionRate || 0)}%
              </p>
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Activity className="text-blue-400 h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-cyan-950/40 border-cyan-500/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">
              Jumlah Tagihan Aktif
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-2xl font-black text-white font-mono">
                {data?.activeBills || 0}
              </p>
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Banknote className="text-purple-400 h-4 w-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction Log */}
      <div className="bg-cyan-950/40 border border-cyan-500/10 rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-cyan-500/10 flex items-center justify-between">
          <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Calendar className="text-teal-400 h-4 w-4" /> Riwayat Tagihan
          </h3>
        </div>
        {loading ? (
          <div className="p-20 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent inline-block" />
          </div>
        ) : tagihan.length > 0 ? (
          <div className="divide-y divide-cyan-500/5">
            {tagihan.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between p-4 hover:bg-cyan-900/10"
              >
                <div className="flex-1">
                  <p className="text-xs font-bold text-white uppercase">
                    {t.santri.nama}
                  </p>
                  <p className="text-[9px] text-cyan-600">{t.judul}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-mono font-bold text-white">
                    {formatIDR(t.jumlah)}
                  </p>
                  <p
                    className={cn(
                      "text-[9px] font-bold",
                      t.status === "LUNAS" ? "text-teal-400" : "text-red-400",
                    )}
                  >
                    {t.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-cyan-800 italic uppercase text-[10px] font-bold tracking-widest">
              Belum ada data tagihan.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

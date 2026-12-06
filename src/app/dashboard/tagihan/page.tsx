"use client";

import { useEffect, useState } from "react";
import {
  Receipt,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Script from "next/script";

declare global {
  interface Window {
    snap: any;
  }
}

type Tagihan = {
  id: string;
  judul: string;
  jumlah: number;
  sisaTagihan: number;
  status: string;
  santri: {
    nama: string;
    nis: string;
  };
};

export default function WaliTagihanPage() {
  const [tagihan, setTagihan] = useState<Tagihan[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPaying, setIsPaying] = useState<string | null>(null);

  useEffect(() => {
    fetchTagihan();
  }, []);

  const fetchTagihan = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/keuangan/tagihan");
      const data = await res.json();
      setTagihan(data);
    } catch (error) {
      console.error("Failed to fetch bills:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async (billId: string) => {
    setIsPaying(billId);
    try {
      const res = await fetch("/api/keuangan/pembayaran/midtrans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tagihanId: billId }),
      });

      const data = await res.json();

      if (data.token) {
        window.snap.pay(data.token, {
          onSuccess: (result: any) => {
            console.log("Payment success", result);
            fetchTagihan();
          },
          onPending: (result: any) => {
            console.log("Payment pending", result);
            fetchTagihan();
          },
          onError: (result: any) => {
            console.error("Payment error", result);
          },
          onClose: () => {
            setIsPaying(null);
          },
        });
      } else {
        alert(data.error || "Gagal mendapatkan token pembayaran");
      }
    } catch (error) {
      alert("Terjadi kesalahan sistem");
    } finally {
      setIsPaying(null);
    }
  };

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen">
      <Script
        src="https://app.sandbox.midtrans.com/snap/snap.js"
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
      />

      <div className="max-w-4xl mx-auto w-full space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-white italic tracking-tighter flex items-center gap-3">
            <Receipt className="h-8 w-8 text-teal-400" />
            TAGIHAN ANAK
          </h1>
          <p className="text-cyan-400/60 uppercase text-[10px] tracking-widest font-bold">
            Daftar tagihan bulanan santri yang harus diselesaikan
          </p>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent inline-block" />
            <p className="mt-4 text-cyan-700 text-xs uppercase tracking-widest font-bold">
              Menghubungkan ke sistem finansial...
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {tagihan.length === 0 ? (
              <Card className="bg-cyan-950/40 border-cyan-500/10 p-12 text-center">
                <CheckCircle2 className="h-16 w-16 text-teal-500/20 mx-auto mb-4" />
                <p className="text-cyan-100 font-bold italic">
                  Semua tagihan sudah lunas. Terima kasih!
                </p>
              </Card>
            ) : (
              tagihan.map((t) => (
                <Card
                  key={t.id}
                  className={cn(
                    "bg-cyan-950/40 border-cyan-500/10 overflow-hidden group transition-all duration-300",
                    t.status !== "LUNAS"
                      ? "hover:border-teal-500/30 shadow-xl"
                      : "opacity-60",
                  )}
                >
                  <div className="flex flex-col md:flex-row items-stretch md:items-center">
                    <div className="p-6 flex-1 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <h3 className="text-lg font-bold text-white uppercase tracking-tight">
                            {t.judul}
                          </h3>
                          <div className="flex items-center gap-2 text-cyan-500">
                            <User className="h-3.5 w-3.5" />
                            <span className="text-xs font-bold uppercase">
                              {t.santri.nama} ({t.santri.nis})
                            </span>
                          </div>
                        </div>
                        <Badge
                          className={cn(
                            "px-3 py-1 text-[10px] font-black tracking-widest border-none",
                            t.status === "LUNAS"
                              ? "bg-teal-500/20 text-teal-400"
                              : "bg-red-500/20 text-red-400",
                          )}
                        >
                          {t.status}
                        </Badge>
                      </div>

                      <div className="flex items-end justify-between border-t border-cyan-500/5 pt-4">
                        <div className="space-y-1">
                          <p className="text-[10px] text-cyan-700 uppercase font-black">
                            Jumlah Tagihan
                          </p>
                          <p className="text-2xl font-black text-white font-mono tracking-tighter">
                            {formatIDR(t.jumlah)}
                          </p>
                        </div>
                        {t.sisaTagihan > 0 && (
                          <div className="text-right">
                            <p className="text-[10px] text-red-900 uppercase font-black">
                              Sisa Yang Harus Dibayar
                            </p>
                            <p className="text-xl font-black text-red-400 font-mono tracking-tighter italic">
                              {formatIDR(t.sisaTagihan)}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-cyan-900/10 md:w-48 flex items-center justify-center p-6 border-t md:border-t-0 md:border-l border-cyan-500/10">
                      {t.status === "LUNAS" ? (
                        <div className="flex flex-col items-center gap-2 text-teal-500/50">
                          <ShieldCheck size={32} />
                          <span className="text-[10px] font-bold uppercase italic">
                            LUNAS
                          </span>
                        </div>
                      ) : (
                        <Button
                          onClick={() => handlePay(t.id)}
                          disabled={isPaying === t.id}
                          className="w-full bg-teal-500 hover:bg-teal-400 text-cyan-950 font-black flex items-center justify-center gap-2 py-6 rounded-xl group-hover:scale-105 transition-transform"
                        >
                          {isPaying === t.id ? (
                            <div className="h-5 w-5 border-2 border-cyan-950 border-t-transparent animate-spin rounded-full" />
                          ) : (
                            <>
                              <CreditCard size={18} />
                              BAYAR
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        <div className="bg-teal-500/5 border border-teal-500/10 rounded-2xl p-6 flex gap-4 items-start">
          <AlertCircle className="text-teal-500 h-5 w-5 mt-0.5 shrink-0" />
          <div className="space-y-1">
            <p className="text-xs text-teal-400 font-bold uppercase italic">
              Pembayaran Aman via Midtrans
            </p>
            <p className="text-xs text-cyan-700 leading-relaxed italic">
              Sistem kami terhubung langsung dengan gateway pembayaran nasional.
              Anda dapat membayar menggunakan Transfer Bank, E-Wallet
              (GoPay/ShopeePay), atau QRIS. Status tagihan akan diperbarui
              secara otomatis dalam hitungan detik setelah pembayaran berhasil.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

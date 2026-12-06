"use client";

import { Receipt, Wallet, BarChart3, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "Tagihan Kost",
    description: "Kelola tagihan makan & asrama santri",
    href: "/dashboard/keuangan/tagihan",
    icon: Receipt,
    color: "text-teal-400",
    bg: "bg-teal-500/10",
    ring: "ring-teal-500/20",
  },
  {
    title: "Tabungan Santri",
    description: "Sistem tabungan & top-up saldo santri",
    href: "/dashboard/keuangan/tabungan",
    icon: Wallet,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    ring: "ring-blue-500/20",
  },
  {
    title: "Laporan Keuangan",
    description: "Ringkasan pemasukan & tunggakan",
    href: "/dashboard/keuangan/laporan",
    icon: BarChart3,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    ring: "ring-purple-500/20",
  },
];

export default function KeuanganPage() {
  return (
    <div className="flex flex-col gap-8 p-6 pt-24 md:ml-64 bg-cyan-950/20 min-h-screen">
      <div>
        <h1 className="text-3xl font-bold text-white italic tracking-tighter flex items-center gap-3">
          <Wallet className="h-8 w-8 text-teal-400" />
          KEUANGAN
        </h1>
        <p className="text-cyan-400/60 mt-1 uppercase text-[10px] tracking-[0.2em] font-black">
          Pusat Manajemen Keuangan Pondok Pesantren
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Card
              className={cn(
                "bg-cyan-950/40 border-cyan-500/10 hover:ring-2 transition-all cursor-pointer group h-full",
                item.ring,
              )}
            >
              <CardContent className="p-6 flex flex-col gap-4">
                <div
                  className={cn("inline-flex p-3 rounded-xl w-fit", item.bg)}
                >
                  <item.icon className={cn("h-6 w-6", item.color)} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">{item.title}</h2>
                  <p className="text-xs text-cyan-600 mt-1">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs text-cyan-700 group-hover:text-teal-400 transition-colors mt-auto">
                  Buka <ArrowRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

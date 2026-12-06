"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Home,
  BookOpen,
  Receipt,
  Wallet,
  BarChart3,
  LogOut,
  GraduationCap,
  Settings,
  ShieldCheck,
  CalendarDays,
  CircleHelp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";

interface SidebarItem {
  icon: any;
  label: string;
  href: string;
  roles?: string[];
}

const sidebarItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  {
    icon: Users,
    label: "Data Santri",
    href: "/dashboard/santri",
    roles: ["ADMIN", "PENGURUS"],
  },
  { icon: GraduationCap, label: "Akademik", href: "/dashboard/akademik" },
  {
    icon: Home,
    label: "Kamar & Plotting",
    href: "/dashboard/kamar",
    roles: ["ADMIN", "PENGURUS"],
  },
  {
    icon: Receipt,
    label: "Tagihan Kost",
    href: "/dashboard/keuangan/tagihan",
    roles: ["ADMIN", "PENGURUS", "WALI_SANTRI"],
  },
  {
    icon: Wallet,
    label: "Tabungan",
    href: "/dashboard/keuangan/tabungan",
  },
  { icon: CalendarDays, label: "Riwayat Izin", href: "/dashboard/izin" },
  { icon: ShieldCheck, label: "Kedisiplinan", href: "/dashboard/disiplin" },
  { icon: BarChart3, label: "Performa Santri", href: "/dashboard/performa" },
  {
    icon: Settings,
    label: "Pengaturan",
    href: "/dashboard/settings",
    roles: ["ADMIN"],
  },
  { icon: CircleHelp, label: "Bantuan", href: "/bantuan" },
];

export function DashboardSidebar({ role }: { role: string }) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 border-r border-cyan-500/10 bg-cyan-950/50 backdrop-blur-xl md:block">
      <div className="flex h-full flex-col pt-20">
        <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide">
          <nav className="space-y-1">
            {sidebarItems.map((item) => {
              // Filter based on roles if specified
              if (item.roles && !item.roles.includes(role)) return null;

              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 group",
                    isActive
                      ? "bg-teal-500/20 text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.1)] border-r-2 border-teal-500"
                      : "text-cyan-100/60 hover:bg-cyan-900/50 hover:text-cyan-100",
                  )}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5 transition-colors",
                      isActive
                        ? "text-teal-400"
                        : "text-cyan-500/50 group-hover:text-cyan-400",
                    )}
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-cyan-500/10 p-4">
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="h-5 w-5" />
            Keluar Sistem
          </button>
        </div>
      </div>
    </aside>
  );
}

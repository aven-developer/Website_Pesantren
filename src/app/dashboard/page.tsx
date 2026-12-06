import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  Users,
  Home,
  BookOpen,
  CreditCard,
  LogOut,
  Bell,
  Settings,
  ChevronRight,
  GraduationCap,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { DashboardNavbar } from "@/components/dashboard/DashboardNavbar";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  // Ambil statistik dari database
  const [totalSantri, totalKamar, santriAktif] = await Promise.all([
    prisma.santri.count(),
    prisma.kamar.count(),
    prisma.santri.count({ where: { status: "AKTIF" } }),
  ]);

  const stats = [
    {
      label: "Total Santri",
      value: totalSantri,
      icon: Users,
      color: "from-teal-500 to-cyan-500",
      bg: "bg-teal-500/10",
    },
    {
      label: "Santri Aktif",
      value: santriAktif,
      icon: UserCheck,
      color: "from-green-500 to-emerald-500",
      bg: "bg-green-500/10",
    },
    {
      label: "Total Kamar",
      value: totalKamar,
      icon: Home,
      color: "from-blue-500 to-indigo-500",
      bg: "bg-blue-500/10",
    },
    {
      label: "Tingkat Hunian",
      value:
        totalKamar > 0
          ? `${Math.round((santriAktif / totalKamar) * 10)}%`
          : "0%",
      icon: TrendingUp,
      color: "from-purple-500 to-pink-500",
      bg: "bg-purple-500/10",
    },
  ];

  const quickLinks = [
    {
      label: "Data Santri",
      desc: "Kelola biodata santri",
      href: "/dashboard/santri",
      icon: GraduationCap,
    },
    {
      label: "Manajemen Kamar",
      desc: "Kelola kamar & plotting",
      href: "/dashboard/kamar",
      icon: Home,
    },
    {
      label: "Keuangan",
      desc: "SPP & tagihan",
      href: "/dashboard/keuangan",
      icon: CreditCard,
    },
    {
      label: "Akademik",
      desc: "Hafalan & prestasi",
      href: "/dashboard/akademik",
      icon: BookOpen,
    },
  ];

  const roleName: Record<string, string> = {
    ADMIN: "Administrator",
    PENGURUS: "Pengurus",
    WALI_SANTRI: "Wali Santri",
    SANTRI: "Santri",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-950 via-slate-900 to-cyan-950">
      <DashboardNavbar session={session} />

      <div className="flex">
        <DashboardSidebar role={session.user.role || "WALI_SANTRI"} />

        {/* Main Content */}
        <main className="flex-1 p-6 pt-24 md:ml-64">
          {/* Welcome Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-teal-600 to-cyan-700 p-6 mb-8 shadow-[0_0_30px_rgba(20,184,166,0.3)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <p className="text-cyan-200 text-sm font-medium mb-1">
                {roleName[session.user.role || "WALI_SANTRI"]}
              </p>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Selamat Datang, {session.user.name?.split(" ")[0]}! 👋
              </h1>
              <p className="text-cyan-100/80 text-sm">
                Sistem Informasi Pondok Pesantren Zainul Hasan Genggong
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-cyan-900/30 border border-cyan-500/20 rounded-xl p-4 backdrop-blur-sm hover:border-cyan-500/40 transition-all"
              >
                <div
                  className={`${stat.bg} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}
                >
                  <stat.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <p
                  className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-cyan-300/60 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Quick Links */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-cyan-100 mb-4">Menu Cepat</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group bg-cyan-900/30 border border-cyan-500/20 rounded-xl p-4 backdrop-blur-sm hover:border-teal-400/50 hover:bg-teal-900/20 transition-all duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="bg-teal-500/10 w-10 h-10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-teal-500/20 transition-colors">
                      <link.icon className="w-5 h-5 text-teal-400" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-cyan-600 group-hover:text-teal-400 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="font-semibold text-cyan-100 text-sm group-hover:text-teal-400 transition-colors">
                    {link.label}
                  </p>
                  <p className="text-xs text-cyan-300/50 mt-0.5">{link.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Info Session (Debug / Info) */}
          <div className="bg-cyan-900/20 border border-cyan-500/10 rounded-xl p-4 text-xs text-cyan-400/60">
            <p>
              ✅ Login sebagai:{" "}
              <span className="text-teal-400 font-semibold">
                {session.user.email}
              </span>{" "}
              | Role:{" "}
              <span className="text-teal-400 font-semibold">
                {session.user.role || "WALI_SANTRI"}
              </span>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

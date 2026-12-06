"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, LogIn, UserPlus, LayoutDashboard } from "lucide-react";
import { useState, useEffect } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Beranda", href: "/" },
  { name: "Profil", href: "/profil" },
  { name: "Pendidikan", href: "/pendidikan" },
  { name: "Fasilitas", href: "/fasilitas" },
  { name: "Bantuan", href: "/bantuan" },
  { name: "Kontak", href: "/kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        scrolled
          ? "bg-[#062030]/95 backdrop-blur-xl border-b border-cyan-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent",
      )}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <img
              src="/favicon.ico"
              alt="Logo"
              className="h-9 w-9 object-contain drop-shadow-[0_0_12px_rgba(34,211,238,0.9)] group-hover:drop-shadow-[0_0_20px_rgba(34,211,238,1)] transition-all"
            />
          </div>
          <div className="hidden sm:block">
            <span className="text-xl font-black text-cyan-400 tracking-tight">
              ZAINUL
            </span>
            <span className="text-xl font-black text-white tracking-tight">
              {" "}
              HASAN
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-1">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-300",
                  isActive
                    ? "bg-cyan-400/15 text-cyan-400 shadow-[inset_0_0_20px_rgba(34,211,238,0.1)]"
                    : "text-cyan-100/70 hover:text-white hover:bg-white/5",
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {status === "loading" ? (
            <div className="h-10 w-24 bg-cyan-900/30 animate-pulse rounded-xl" />
          ) : session ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard">
                <Button className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 font-semibold text-sm px-5 h-10 rounded-xl transition-all">
                  <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                </Button>
              </Link>
              <Button
                onClick={() => signOut()}
                variant="ghost"
                className="text-cyan-100/60 hover:text-red-400 hover:bg-red-500/10 font-semibold text-sm px-4 h-10 rounded-xl"
              >
                Keluar
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button
                  variant="ghost"
                  className="text-cyan-100 hover:text-white hover:bg-white/10 font-semibold text-sm px-5 h-10 rounded-xl border border-transparent hover:border-cyan-500/20 transition-all"
                >
                  <LogIn className="mr-2 h-4 w-4" /> Masuk
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-gradient-to-r from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-[#062030] font-bold text-sm px-6 h-10 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all">
                  <UserPlus className="mr-2 h-4 w-4" /> Daftar
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-cyan-400 p-2 hover:bg-white/5 rounded-xl transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300",
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="bg-[#062030]/98 backdrop-blur-xl border-t border-cyan-500/10 p-4 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block text-sm font-semibold p-3 rounded-xl transition-colors",
                pathname === item.href
                  ? "bg-cyan-400/15 text-cyan-400"
                  : "text-cyan-100/70 hover:bg-white/5 hover:text-white",
              )}
            >
              {item.name}
            </Link>
          ))}
          <div className="border-t border-cyan-500/10 pt-3 mt-3 space-y-2">
            {session ? (
              <>
                <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold h-12 rounded-xl">
                    <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                  </Button>
                </Link>
                <Button
                  onClick={() => {
                    signOut();
                    setIsOpen(false);
                  }}
                  className="w-full bg-red-500/10 text-red-400 border border-red-500/20 font-semibold h-12 rounded-xl mt-2"
                >
                  Keluar
                </Button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-white/5 border border-cyan-500/20 text-cyan-100 font-semibold h-12 rounded-xl">
                    <LogIn className="mr-2 h-4 w-4" /> Masuk
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-gradient-to-r from-cyan-500 to-teal-400 text-[#062030] font-bold h-12 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.3)] mt-2">
                    <UserPlus className="mr-2 h-4 w-4" /> Daftar Sekarang
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

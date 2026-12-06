"use client";

import { Session } from "next-auth";
import { signOut } from "next-auth/react";
import {
  Bell,
  Search,
  Menu,
  User,
  LogOut,
  Settings,
  HelpCircle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface DashboardNavbarProps {
  session: Session;
}

export function DashboardNavbar({ session }: DashboardNavbarProps) {
  return (
    <header className="fixed top-0 z-40 w-full border-b border-cyan-500/20 bg-cyan-950/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-cyan-400"
          >
            <Menu className="h-6 w-6" />
          </Button>
          <div className="relative hidden md:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-cyan-500/50" />
            <Input
              type="search"
              placeholder="Cari..."
              className="w-64 bg-cyan-900/20 border-cyan-500/20 pl-9 text-sm text-cyan-100 placeholder:text-cyan-500/50 focus-visible:ring-teal-500/50"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-cyan-400 hover:bg-cyan-900/50"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.8)]" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-10 w-10 rounded-full border border-teal-500/30 p-0 overflow-hidden hover:bg-cyan-900/50"
              >
                {session.user?.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || "Avatar"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-500 to-cyan-600 text-white font-bold">
                    {session.user?.name?.charAt(0) || "U"}
                  </div>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 border-cyan-500/20 bg-cyan-950 text-cyan-100 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
            >
              <DropdownMenuLabel className="font-normal text-xs text-cyan-500 opacity-70">
                Akun Saya
              </DropdownMenuLabel>
              <div className="px-2 py-1.5">
                <p className="text-sm font-bold text-white">
                  {session.user?.name}
                </p>
                <p className="text-xs text-cyan-400 truncate">
                  {session.user?.email}
                </p>
              </div>
              <DropdownMenuSeparator className="bg-cyan-500/10" />
              <DropdownMenuItem className="hover:bg-cyan-900/50 focus:bg-cyan-900/50 cursor-pointer">
                <User className="mr-2 h-4 w-4 text-teal-400" />
                <span>Profil</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-cyan-900/50 focus:bg-cyan-900/50 cursor-pointer">
                <Settings className="mr-2 h-4 w-4 text-teal-400" />
                <span>Pengaturan</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-cyan-900/50 focus:bg-cyan-900/50 cursor-pointer">
                <HelpCircle className="mr-2 h-4 w-4 text-teal-400" />
                <span>Bantuan</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-cyan-500/10" />
              <DropdownMenuItem
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 cursor-pointer"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Keluar</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

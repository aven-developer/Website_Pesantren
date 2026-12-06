import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
  Rocket,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-cyan-950 border-t border-teal-500/20 text-cyan-100/80">
      <div className="container py-12 md:py-16 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              PONDOK<span className="text-teal-400">WEB</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              Membangun generasi Rabbani dengan teknologi terkini. Sistem
              manajemen pesantren modern dan terpercaya.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 text-primary">Pendidikan</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">
                Tahfidz Quran
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Kitab Kuning
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Bahasa Arab & Inggris
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Formal (SMP/SMA)
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-primary">Informasi</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">
                Pendaftaran (PSB)
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Biaya Pendidikan
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Prestasi Santri
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Karir
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-primary">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-1" />
                <span>
                  Jl. Pesantren No. 99, Kota Santri, Jawa Barat, Indonesia
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@pondokweb.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground text-center md:text-left">
            © 2024 Sipren (Sistem Pesantren). All rights reserved.
          </p>
          <div className="flex gap-4">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
              <Facebook className="h-4 w-4 text-primary" />
            </div>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
              <Instagram className="h-4 w-4 text-primary" />
            </div>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
              <Twitter className="h-4 w-4 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

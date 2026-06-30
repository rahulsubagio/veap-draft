import Link from "next/link";
import { MapPin, Mail, Phone, Globe, MessageCircle, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <img src="/logo.png" alt="VEAP Logo" className="h-10 w-auto object-contain brightness-0 invert" />
            </Link>
            <p className="text-sm text-slate-400">
              Pusat riset teknologi pertanian modern terintegrasi IoT di UPN Veteran Yogyakarta.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Globe size={20} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Share2 size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Tautan Cepat</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors">Beranda</Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-blue-400 transition-colors">Tentang Kami</Link>
              </li>
              <li>
                <Link href="#research" className="hover:text-blue-400 transition-colors">Publikasi Riset</Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-blue-400 transition-colors">Portal IoT</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="text-white font-semibold text-lg">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <span>
                  Jl. SWK 104 (Lingkar Utara), Condongcatur, Yogyakarta 55283<br />
                  Daerah Istimewa Yogyakarta, Indonesia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <a href="mailto:info@veap.upnyk.ac.id" className="hover:text-blue-400 transition-colors">
                  info@veap.upnyk.ac.id
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-500 shrink-0" />
                <span>+62 274 486733</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} VEAP - UPN "Veteran" Yogyakarta. Hak Cipta Dilindungi.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privasi</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

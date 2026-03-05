import { Mail, Phone, MapPin, Headphones, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[hsl(230,25%,12%)] text-[hsl(220,14%,75%)] text-sm">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Customer Service */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-semibold text-base">
              <Headphones className="w-4 h-4" />
              <span>Customer Service Center</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>merchantservice@mobicom.mn</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>+976 7577-1977</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>MobiFinance LLC, Ulaanbaatar, Mongolia</span>
            </div>
          </div>

          {/* Social */}
          <div className="flex items-end md:justify-center gap-4">
            <a href="#" className="hover:text-white transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="hover:text-white transition-colors"><Youtube className="w-4 h-4" /></a>
          </div>

          {/* Empty for balance */}
          <div />
        </div>

        <div className="border-t border-[hsl(230,15%,20%)] mt-8 pt-5 text-center text-xs text-[hsl(220,10%,50%)]">
          ©2020 - Powered by MobiFinance. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

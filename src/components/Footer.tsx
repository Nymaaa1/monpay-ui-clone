import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[hsl(var(--monpay-dark))] text-white/70">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm leading-relaxed">
          {/* Contact */}
          <div className="space-y-2">
            <h4 className="text-white font-semibold text-sm mb-3">Холбоо барих</h4>
            <p>И-мэйл: merchantservice@mobicom.mn</p>
            <p>Утас: +976 7577 1010</p>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <h4 className="text-white font-semibold text-sm mb-3">Хаяг</h4>
            <p>Монгол Улс, Улаанбаатар хот</p>
            <p>Сүхбаатар дүүрэг, 1-р хороо</p>
            <p>Моби Финанс ХХК</p>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Сошиал</h4>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/50 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-white/50 hover:text-white transition-colors" aria-label="YouTube">
                <Youtube size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider + Copyright */}
        <div className="border-t border-white/10 mt-8 pt-6 text-center text-xs text-white/40">
          ©2020 - Powered by MobiFinance. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import iconEmail from "@/assets/img/icon/icon-email.png";
import iconPhone from "@/assets/img/icon/icon-phone-contact.png";
import iconLocation from "@/assets/img/icon/icon-location-pin.png";
import iconHeadset from "@/assets/img/icon/icon-headset.png";

const docLinks = [
  { label: "Mini App API", to: "/guide/mini-app" },
  { label: "Merchant QR API", to: "/guide/merchant-qr" },
  { label: "User QR API", to: "/guide/user-qr" },
  { label: "Deep Link API", to: "/guide/deep-link" },
  { label: "TAN Code API", to: "/guide/tan-code" },
];

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/monpay", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com/monpay", label: "Twitter" },
  { icon: Instagram, href: "https://www.instagram.com/monpay", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/monpay", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background:
          "linear-gradient(135deg, hsl(263,84%,55%) 0%, hsl(240,80%,58%) 35%, hsl(220,90%,56%) 60%, hsl(187,94%,43%) 100%)",
      }}
    >
      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          padding: "40px 15px 20px",
          color: "#fff",
        }}
      >
        {/* Main grid: 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Column 1 — Contact */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <img src={iconHeadset} alt="" className="w-7 h-7" style={{ filter: "brightness(0) invert(1)" }} />
              <span className="text-[15px] font-semibold tracking-wide">
                Хэрэглэгчийн үйлчилгээний төв
              </span>
            </div>

            <div className="flex items-center gap-2">
              <img src={iconEmail} alt="" className="w-[18px] h-[18px]" style={{ filter: "brightness(0) invert(1)" }} />
              <span className="text-[13px] opacity-90">merchantservice@mobicom.mn</span>
            </div>

            <div className="flex items-center gap-2">
              <img src={iconPhone} alt="" className="w-[18px] h-[18px]" style={{ filter: "brightness(0) invert(1)" }} />
              <span className="text-[13px] opacity-90">+976 7577-1977</span>
            </div>

            <div className="flex items-start gap-2">
              <img src={iconLocation} alt="" className="w-[18px] h-[18px] mt-0.5" style={{ filter: "brightness(0) invert(1)" }} />
              <span className="text-[13px] opacity-90 leading-relaxed">
                Монгол улс, Улаанбаатар хот,<br />
                Сүхбаатар дүүрэг, Энхтайваны өргөн чөлөө
              </span>
            </div>
          </div>

          {/* Column 2 — Documentation */}
          <div className="space-y-3">
            <span className="text-[14px] font-semibold tracking-wide uppercase opacity-90">
              Documentation
            </span>
            <ul className="space-y-2">
              {docLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[13px] opacity-75 hover:opacity-100 transition-opacity"
                    style={{ color: "#fff", textDecoration: "none" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Social */}
          <div className="space-y-3">
            <span className="text-[14px] font-semibold tracking-wide uppercase opacity-90">
              Social
            </span>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="opacity-75 hover:opacity-100 transition-opacity"
                  style={{ color: "#fff" }}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.25)",
            margin: "28px 0 16px",
          }}
        />

        {/* Copyright */}
        <p className="text-center text-[12px] m-0 opacity-70">
          ©2020 - Powered by MobiFinance. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

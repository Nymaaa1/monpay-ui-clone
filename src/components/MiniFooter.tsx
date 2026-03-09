import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import iconEmail from "@/assets/img/icon/icon-email.png";
import iconPhone from "@/assets/img/icon/icon-phone-contact.png";
import iconLocation from "@/assets/img/icon/icon-location-pin.png";
import iconHeadset from "@/assets/img/icon/icon-headset.png";
import mainImg from "@/assets/img/logo/logo_candydevelopers.png";

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/monpay", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com/monpay", label: "Twitter" },
  { icon: Instagram, href: "https://www.instagram.com/monpay", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/monpay", label: "YouTube" },
];

export default function MiniFooter() {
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="space-y-3">
            <img
              src={mainImg}
              alt="MonPay"
              width={"80px"}
            />
          </div>
        </div>
        <div
          style={{
            height: 1,
            background: "rgba(255,255,255,0.25)",
            margin: "28px 0 16px",
          }}
        />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-8 w-full">
          <p className="text-center text-[12px] m-0 opacity-70">
            ©2020 - Powered by MobiFinance. All rights reserved.
          </p>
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
    </footer>
  );
}

import { useTranslation } from "@/context/LanguageContext";

import logoCodapay from "@/assets/logos/logo_codapay.png";
import logoCu from "@/assets/logos/logo_cu.png";
import logoTicket from "@/assets/logos/logo_ticket.png";
import logoEbarimt from "@/assets/logos/logo_ebarimt.png";
import logoShoppy from "@/assets/logos/logo_shoppy.png";
import logoZeromn from "@/assets/logos/logo_zeromn.png";
import logoQpay from "@/assets/logos/logo_qpay.png";
import logoTomntoms from "@/assets/logos/logo_tomntoms.png";
import logoInternom from "@/assets/logos/logo_internom.png";
import logoHippo from "@/assets/logos/logo_hippo.png";
import logoUbcab from "@/assets/logos/logo_ubcab.png";

const logos = [
  { src: logoCodapay, alt: "Codapay" },
  { src: logoCu, alt: "CU" },
  { src: logoTicket, alt: "Ticket" },
  { src: logoEbarimt, alt: "eBarimt" },
  { src: logoShoppy, alt: "Shoppy" },
  { src: logoZeromn, alt: "Zero MN" },
  { src: logoQpay, alt: "QPay" },
  { src: logoTomntoms, alt: "Tom N Toms" },
  { src: logoInternom, alt: "Internom" },
  { src: logoHippo, alt: "Hippo" },
  { src: logoUbcab, alt: "UBCab" },
];

export default function Partners() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-foreground mb-14 text-center lg:text-left tracking-tight">
          {t("partners.title")}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-14">
          {logos.map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              className="h-9 md:h-11 object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

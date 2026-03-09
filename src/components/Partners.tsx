import { useTranslation } from "@/context/LanguageContext";

import logoCodapay from "@/assets/img/logo/logo_codapay.png";
import logoCu from "@/assets/img/logo/logo_cu.png";
import logoTicket from "@/assets/img/logo/logo_ticket.png";
import logoEbarimt from "@/assets/img/logo/logo_ebarimt.png";
import logoShoppy from "@/assets/img/logo/logo_shoppy.png";
import logoZeromn from "@/assets/img/logo/logo_zeromn.png";
import logoQpay from "@/assets/img/logo/logo_qpay.png";
import logoTomntoms from "@/assets/img/logo/logo_tomntoms.png";
import logoInternom from "@/assets/img/logo/logo_internom.png";
import logoHippo from "@/assets/img/logo/logo_hippo.png";
import logoUbcab from "@/assets/img/logo/logo_ubcab.png";
import logoJargaldefacto from "@/assets/img/logo/logo_jargaldefacto.png";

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
  { src: logoJargaldefacto, alt: "Jargaldefacto" },
];

export default function Partners() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-foreground mb-14 text-center lg:text-left tracking-tight">
          {t("partners.title")}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-2">
          {logos.map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              className="h-100 md:h-24"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

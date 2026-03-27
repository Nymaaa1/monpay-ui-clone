import { Link } from "react-router-dom";
import { useTranslation } from "@/context/LanguageContext";
import cardImage1 from "@/assets/img/other/card-image-1.png";
import cardImage2 from "@/assets/img/other/card-image-2.png";
import cardImage3 from "@/assets/img/other/card-image-3.png";
import cardImage4 from "@/assets/img/other/card-image-4.png";
import cardImage5 from "@/assets/img/other/card-image-5.png";

const cards = [
  { key: "miniApp", image: cardImage1, to: "/guide/mini-app" },
  { key: "merchantQr", image: cardImage2, to: "/guide/merchant-qr" },
  { key: "userQr", image: cardImage5, to: "/guide/user-qr" },
  { key: "deepLink", image: cardImage3, to: "/guide/deep-link" },
  { key: "tanCode", image: cardImage4, to: "/guide/tan-code" },
];

export default function APICards() {
  const { t } = useTranslation();

  return (
    <section className="relative py-20 -mt-6">
      <div className="absolute inset-0 hero-gradient-bottom pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {cards.map((card) => (
            <Link
              key={card.key}
              to={card.to}
              className="group bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 p-6 flex flex-col items-center text-center hover:-translate-y-1 border border-border/50"
            >
              <img
                src={card.image}
                alt={t(`cards.${card.key}.title`)}
                className="w-52 h-52 object-contain mb-5"
                loading="lazy"
              />
              <h3 className="text-primary text-[15px] mb-2" style={{ fontSize: "16px", color:"#3C008C" }}>
                {t(`cards.${card.key}.title`)}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontSize: "12px" }}>
                {t(`cards.${card.key}.desc`)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { useTranslation } from "@/context/LanguageContext";
import cardImage1 from "@/assets/card-image-1.png";
import cardImage2 from "@/assets/card-image-2.png";
import cardImage3 from "@/assets/card-image-3.png";
import cardImage4 from "@/assets/card-image-4.png";
import cardImage5 from "@/assets/card-image-5.png";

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
    <section className="relative py-16 -mt-8">
      {/* Background gradient decoration */}
      <div className="absolute inset-0 hero-gradient-bottom pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {cards.map((card) => (
            <Link
              key={card.key}
              to={card.to}
              className="group bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center text-center hover:-translate-y-1"
            >
              <img
                src={card.image}
                alt={t(`cards.${card.key}.title`)}
                className="w-28 h-28 object-contain mb-4"
                loading="lazy"
              />
              <h3 className="text-primary font-semibold text-base mb-2">
                {t(`cards.${card.key}.title`)}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {t(`cards.${card.key}.desc`)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

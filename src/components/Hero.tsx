import { Link } from "react-router-dom";
import { useTranslation } from "@/context/LanguageContext";
import laptopImg from "@/assets/laptop.png";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero-gradient relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 w-full flex flex-col lg:flex-row items-center gap-12">
        {/* Left text */}
        <div className="flex-1 z-10">
          <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            {t("hero.title")}
          </h1>
          <p className="text-white/80 text-base md:text-lg mb-8 max-w-lg">
            {t("hero.subtitle")}
          </p>
          <Link
            to="/guide/mini-app"
            className="inline-block border border-white/60 text-white px-8 py-3 rounded hover:bg-white/10 transition-colors text-sm font-medium"
          >
            {t("hero.cta")}
          </Link>
        </div>

        {/* Right laptop image */}
        <div className="flex-1 flex justify-center z-10">
          <div className="relative">
            <img
              src={laptopImg}
              alt="MonPay API Platform Demo"
              className="w-full max-w-lg drop-shadow-2xl"
              loading="lazy"
            />
            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-secondary/80 flex items-center justify-center cursor-pointer hover:bg-secondary transition-colors">
                <div className="w-0 h-0 border-l-[12px] border-l-white border-y-[8px] border-y-transparent ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full">
          <path d="M0,120 Q720,0 1440,120 L1440,120 L0,120 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

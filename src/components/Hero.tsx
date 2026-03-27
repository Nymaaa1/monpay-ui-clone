import { Link } from "react-router-dom";
import { useState } from "react";
import { useTranslation } from "@/context/LanguageContext";
import laptopImg from "@/assets/laptop.png";
import playButtonImg from "@/assets/img/other/play-button.png";
import APICards from "./APICards";
import backImage from "@/assets/img/other/home-bg.png";

export default function Hero() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <section
      className="hero-gradient relative min-h-screen flex flex-col overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${backImage})`, backgroundPosition: "center bottom 0px", }}
    >
      {/* <div className="absolute top-10 right-10 w-[500px] h-[500px] rounded-full bg-white/[0.04] blur-3xl" /> */}
      {/* <div className="absolute -bottom-20 left-1/4 w-[600px] h-[600px] rounded-full bg-secondary/[0.08] blur-3xl" /> */}

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 w-full flex flex-col lg:flex-row items-center gap-16">
        {/* Left text */}
        <div className="flex-1 z-10">
          <h1 className="text-white text-3xl md:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight mb-6">
            {t("hero.title")}
          </h1>
          <p className="text-white/75 text-base md:text-lg leading-relaxed mb-10 max-w-md">
            {t("hero.subtitle")}
          </p>
          <Link
            to="/guide/mini-app"
            className="btn btn-secondary"
          >
            {t("hero.cta")}
          </Link>
        </div>

        {/* Right laptop image */}
        <div className="flex-1 flex justify-center z-10">
          <div className="relative">
            {/* <img
              src={laptopImg}
              alt="MonPay API Platform Demo"
              className="w-full max-w-lg drop-shadow-2xl"
              loading="lazy"
            /> */}
            <div className="col-md-6" style={{ position: "relative" }}>
              <img src={laptopImg} width="100%" />
              <div className="play-btn" onClick={() => setOpen(true)}>
                <img src={playButtonImg} style={{ width: "100%" }}
                  //  onclick="$('#videoModal').modal('show')"
                  title="{{ 'Видео тоглуулах' | trans }}"
                  // src="{{ asset('stat/img/other/play-button.png') }}"
                  width="80px" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0,100 Q720,0 1440,100 L1440,100 L0,100 Z" fill="hsl(0 0% 100%)" />
        </svg>
      </div>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          onClick={() => setOpen(false)} // backdrop click close
        >
          <div
            className="relative w-[90%] max-w-5xl"
            onClick={(e) => e.stopPropagation()} // video click not close
          >
            <div className="aspect-video">
              <iframe
                className="w-full h-full rounded-xl"
                src="https://www.youtube.com/embed/sTfnv7903k0?autoplay=1"
                allow="autoplay; encrypted-media"
                allowFullScreen
                title="video"
              />
            </div>
          </div>
        </div>
      )}
      <div className="pb-0">
        <APICards />
      </div>
    </section>
  );
}

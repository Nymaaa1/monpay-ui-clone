import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "@/context/LanguageContext";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Header() {
  const { t, language, setLanguage } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const headerBg = isHome ? "absolute top-0 left-0" : "fixed top-0 left-0 right-0 bg-monpay-dark";

  const navItems = [
    { label: t("nav.openApi"), to: "/guide/mini-app" },
    { label: t("nav.uxGuide"), to: "/guide/ux-guide" },
    { label: t("nav.terms"), to: "/guide/terms" },
    { label: t("nav.help"), to: "/guide/help" },
  ];

  return (
    <header className={`w-full z-50 ${headerBg}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-xs">M</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-xs font-medium tracking-wider opacity-80">monpay</span>
              <span className="text-white text-lg font-semibold -mt-1">developers</span>
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-white/90 hover:text-white text-sm font-medium transition-colors"
            >
              {item.label}
            </Link>
          ))}
          {/* Language toggle */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="text-white/90 hover:text-white text-sm font-medium flex items-center gap-1 transition-colors"
            >
              {language.toUpperCase()} <ChevronDown className="w-3 h-3" />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-8 bg-white rounded-md shadow-lg py-1 min-w-[60px]">
                <button
                  onClick={() => { setLanguage("mn"); setLangOpen(false); }}
                  className="block w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted"
                >
                  MN
                </button>
                <button
                  onClick={() => { setLanguage("en"); setLangOpen(false); }}
                  className="block w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted"
                >
                  EN
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-monpay-dark/95 backdrop-blur-sm border-t border-white/10 px-6 pb-6">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-white/90 hover:text-white text-sm font-medium border-b border-white/10"
            >
              {item.label}
            </Link>
          ))}
          <div className="flex gap-4 pt-3">
            <button
              onClick={() => { setLanguage("mn"); setMobileOpen(false); }}
              className={`text-sm font-medium ${language === "mn" ? "text-white" : "text-white/50"}`}
            >
              MN
            </button>
            <button
              onClick={() => { setLanguage("en"); setMobileOpen(false); }}
              className={`text-sm font-medium ${language === "en" ? "text-white" : "text-white/50"}`}
            >
              EN
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

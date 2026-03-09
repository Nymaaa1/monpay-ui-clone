import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "@/context/LanguageContext";
import { Menu, X, ChevronDown, ChevronRight, BookOpen } from "lucide-react";
import mainImg from "@/assets/img/logo/logo_candydevelopers.png";
import DocsSidebar from "@/components/DocsSidebar";

export default function Header() {
  const { t, language, setLanguage } = useTranslation();
  const [docsOpen, setDocsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const headerBg = isHome
    ? "absolute top-0 left-0 right-0"
    : "fixed top-0 left-0 right-0 bg-monpay-dark";

  const navItems = [
    { label: t("nav.uxGuide"), to: "/guide/ux-guide" },
    { label: t("nav.terms"), to: "/guide/terms" },
    { label: t("nav.help"), to: "/guide/help" },
  ];

  return (
    <>
      <header className={`w-full z-50 ${headerBg}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <img src={mainImg} alt="MonPay" width="180px" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {/* Open API — desktop goes directly */}
            <Link
              to="/guide/mini-app"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-200"
            >
              {t("nav.openApi")}
            </Link>

            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}

            {/* Language toggle */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="text-white/80 hover:text-white text-sm font-medium flex items-center gap-1 transition-colors"
              >
                {language.toUpperCase()} <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-9 bg-card rounded-xl shadow-card border border-border py-1 min-w-[64px] overflow-hidden z-50">
                  <button
                    onClick={() => { setLanguage("mn"); setLangOpen(false); }}
                    className="block w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    MN
                  </button>
                  <button
                    onClick={() => { setLanguage("en"); setLangOpen(false); }}
                    className="block w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    EN
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile right side */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => { setDocsOpen(true); }}
              className="text-white p-1"
            >
              {docsOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile docs drawer */}
      {docsOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          onClick={() => setDocsOpen(false)}
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-72 bg-background shadow-xl overflow-y-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-4 h-16 border-b border-border shrink-0 bg-background sticky top-0 z-10">
              <span className="text-sm font-semibold text-foreground">{t("nav.openApi")}</span>
              <button
                onClick={() => setDocsOpen(false)}
                className="text-muted-foreground hover:text-foreground p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>


            {/* Sidebar content */}
            <DocsSidebar className="!block h-full sticky-none" mobile={true} />
          </div>
        </div>
      )}
    </>
  );
}
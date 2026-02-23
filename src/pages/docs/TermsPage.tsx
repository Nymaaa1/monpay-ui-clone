import { useTranslation } from "@/context/LanguageContext";
import { useEffect, useState } from "react";

const sectionIds = [
  "section1", "section2", "section3", "section4",
  "section5", "section6", "section7", "section8",
];

export default function TermsPage() {
  const { t, language } = useTranslation();
  const [activeSection, setActiveSection] = useState("section1");

  const sections = sectionIds.map((id) => ({
    id,
    titleKey: `docs.terms.${id}Title`,
  }));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const section2Items: string[] = (() => {
    try {
      const raw = t("docs.terms.section2Items");
      return typeof raw === "string" ? JSON.parse(raw) : (raw as unknown as string[]);
    } catch {
      return [];
    }
  })();

  return (
    <article className="flex gap-8">
      {/* Anchor sidebar */}
      <nav className="hidden xl:block w-48 shrink-0 sticky top-20 self-start">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          {t("docs.terms.tocTitle")}
        </h3>
        <ul className="space-y-1">
          {sections.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => scrollTo(s.id)}
                className={`text-left text-sm w-full px-3 py-1.5 rounded-md transition-colors ${
                  activeSection === s.id
                    ? "text-primary font-medium bg-primary/5"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(s.titleKey)}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Main content */}
      <div className="flex-1 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">{t("docs.terms.title")}</h1>
        <p className="text-sm text-muted-foreground mb-8">{t("docs.terms.lastUpdated")}</p>

        {/* Section 1 */}
        <section id="section1" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-semibold text-foreground mb-3">{t("docs.terms.section1Title")}</h2>
          <p className="text-foreground/80 leading-relaxed">{t("docs.terms.section1Content")}</p>
        </section>

        {/* Section 2 */}
        <section id="section2" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-semibold text-foreground mb-3">{t("docs.terms.section2Title")}</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">{t("docs.terms.section2Content")}</p>
          <ul className="space-y-2">
            {section2Items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-foreground/80">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Section 3 */}
        <section id="section3" className="mb-10 scroll-mt-20">
          <h2 className="text-xl font-semibold text-foreground mb-3">{t("docs.terms.section3Title")}</h2>
          <p className="text-foreground/80 leading-relaxed mb-4">{t("docs.terms.section3Content")}</p>
          <div className="bg-primary/5 border border-primary/20 rounded-lg px-4 py-3">
            <p className="text-sm font-medium text-primary">{t("docs.terms.section3Highlight")}</p>
          </div>
        </section>

        {/* Sections 4–8 */}
        {["section4", "section5", "section6", "section7", "section8"].map((id) => (
          <section key={id} id={id} className="mb-10 scroll-mt-20">
            <h2 className="text-xl font-semibold text-foreground mb-3">{t(`docs.terms.${id}Title`)}</h2>
            <p className="text-foreground/80 leading-relaxed">{t(`docs.terms.${id}Content`)}</p>
          </section>
        ))}

        {/* Contact */}
        <div className="border-t border-border pt-6 mt-4">
          <p className="text-muted-foreground text-sm">
            {t("docs.terms.contactNote")?.split("merchantservice@mobicom.mn")[0]}
            <a href="mailto:merchantservice@mobicom.mn" className="text-primary hover:underline">
              merchantservice@mobicom.mn
            </a>
            {t("docs.terms.contactNote")?.split("merchantservice@mobicom.mn")[1]}
          </p>
        </div>
      </div>
    </article>
  );
}

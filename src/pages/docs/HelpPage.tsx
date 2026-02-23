import { useTranslation } from "@/context/LanguageContext";
import { useState } from "react";
import { Search, Code2, CreditCard, UserCog, ShieldCheck, ChevronDown } from "lucide-react";

const categoryIcons = {
  api: Code2,
  payments: CreditCard,
  account: UserCog,
  security: ShieldCheck,
};

const categoryKeys = ["api", "payments", "account", "security"] as const;

export default function HelpPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faq: { q: string; a: string }[] = (() => {
    try {
      const raw = t("docs.help.faq");
      return typeof raw === "string" ? JSON.parse(raw) : (raw as unknown as { q: string; a: string }[]);
    } catch {
      return [];
    }
  })();

  const filteredFaq = searchQuery
    ? faq.filter(
        (item) =>
          item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.a.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faq;

  return (
    <article className="max-w-3xl">
      <h1 className="text-3xl font-bold text-foreground mb-6">{t("docs.help.title")}</h1>

      {/* Search bar */}
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder={t("docs.help.searchPlaceholder")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
      </div>

      {/* Category cards */}
      {!searchQuery && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-foreground mb-4">{t("docs.help.categoriesTitle")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categoryKeys.map((key) => {
              const Icon = categoryIcons[key];
              return (
                <div
                  key={key}
                  className="border border-border rounded-lg p-5 hover:border-primary/40 hover:shadow-sm transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {t(`docs.help.categories.${key}.title`)}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{t(`docs.help.categories.${key}.desc`)}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* FAQ accordion */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-foreground mb-4">{t("docs.help.faqTitle")}</h2>
        <div className="border border-border rounded-lg divide-y divide-border">
          {filteredFaq.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-foreground hover:bg-muted/50 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
          {filteredFaq.length === 0 && (
            <p className="px-5 py-4 text-sm text-muted-foreground">No results found.</p>
          )}
        </div>
      </section>

      {/* Contact */}
      <section className="border border-border rounded-lg p-6 bg-muted/30">
        <h2 className="text-lg font-semibold text-foreground mb-2">{t("docs.help.contactTitle")}</h2>
        <p className="text-sm text-muted-foreground mb-3">{t("docs.help.contactDesc")}</p>
        <a
          href={`mailto:${t("docs.help.contactEmail")}`}
          className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline"
        >
          📧 {t("docs.help.contactEmail")}
        </a>
      </section>
    </article>
  );
}

import { useTranslation } from "@/context/LanguageContext";

export default function DeepLinkPage() {
  const { t } = useTranslation();
  return (
    <article>
      <h1 className="text-3xl font-bold text-foreground mb-8">{t("docs.deepLink.title")}</h1>
      <section>
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.deepLink.introTitle")}</h2>
        <p className="text-foreground leading-relaxed">{t("docs.deepLink.introP1")}</p>
      </section>
    </article>
  );
}

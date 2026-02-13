import { useTranslation } from "@/context/LanguageContext";

export default function MerchantQrPage() {
  const { t } = useTranslation();
  return (
    <article>
      <h1 className="text-3xl font-bold text-foreground mb-8">{t("docs.merchantQr.title")}</h1>
      <section>
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.merchantQr.introTitle")}</h2>
        <p className="text-foreground leading-relaxed">{t("docs.merchantQr.introP1")}</p>
      </section>
    </article>
  );
}

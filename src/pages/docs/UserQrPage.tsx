import { useTranslation } from "@/context/LanguageContext";

export default function UserQrPage() {
  const { t } = useTranslation();
  return (
    <article>
      <h1 className="text-3xl font-bold text-foreground mb-8">{t("docs.userQr.title")}</h1>
      <section>
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.userQr.introTitle")}</h2>
        <p className="text-foreground leading-relaxed">{t("docs.userQr.introP1")}</p>
      </section>
    </article>
  );
}

import { useTranslation } from "@/context/LanguageContext";

export default function UxGuidePage() {
  const { t } = useTranslation();
  return (
    <article>
      <h1 className="text-3xl font-bold text-foreground mb-8">{t("sidebar.uxGuide")}</h1>
      <p className="text-foreground leading-relaxed">
        {t("nav.uxGuide")} - UX guidelines and recommendations for integrating MonPay payment flows into your application.
      </p>
    </article>
  );
}

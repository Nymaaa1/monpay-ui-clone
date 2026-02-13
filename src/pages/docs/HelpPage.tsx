import { useTranslation } from "@/context/LanguageContext";

export default function HelpPage() {
  const { t } = useTranslation();
  return (
    <article>
      <h1 className="text-3xl font-bold text-foreground mb-8">{t("sidebar.helpSupport")}</h1>
      <p className="text-foreground leading-relaxed">
        For support, contact us at <a href="mailto:merchantservice@mobicom.mn" className="text-primary hover:underline">merchantservice@mobicom.mn</a>
      </p>
    </article>
  );
}

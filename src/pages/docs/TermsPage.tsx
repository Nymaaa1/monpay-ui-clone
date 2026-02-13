import { useTranslation } from "@/context/LanguageContext";

export default function TermsPage() {
  const { t } = useTranslation();
  return (
    <article>
      <h1 className="text-3xl font-bold text-foreground mb-8">{t("sidebar.termsOfService")}</h1>
      <p className="text-foreground leading-relaxed">
        Terms of service for using the MonPay Open API platform.
      </p>
    </article>
  );
}

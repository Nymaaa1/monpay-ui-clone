import { useTranslation } from "@/context/LanguageContext";

export default function MiniAppPage() {
  const { t } = useTranslation();

  return (
    <article>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">{t("docs.miniApp.title")}</h1>
        <a
          href="https://wallet.candy.mn/rest/files/miniapp.postman_collection.json"
          className="flex items-center gap-2 border border-primary text-primary px-4 py-2 rounded-lg hover:bg-primary/5 transition-colors text-sm font-medium"
          target="_blank"
          rel="noopener noreferrer"
        >
          🔥 {t("docs.miniApp.downloadPostman")}
        </a>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.miniApp.introTitle")}</h2>
        <p className="text-foreground leading-relaxed mb-4">{t("docs.miniApp.introP1")}</p>
        <p className="text-foreground leading-relaxed mb-4">{t("docs.miniApp.introP2")}</p>
        <ol className="list-decimal list-inside space-y-2 text-foreground">
          <li>
            {t("docs.miniApp.step1")}{" "}
            <a href="https://merchant.monpay.mn/mn/online-register" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
              https://merchant.monpay.mn/mn/online-register
            </a>
          </li>
          <li>
            {t("docs.miniApp.step2")} ({t("docs.miniApp.contactEmail")}{" "}
            <a href="mailto:merchantservice@mobicom.mn" className="text-primary hover:underline">
              merchantservice@mobicom.mn
            </a>)
          </li>
        </ol>
      </section>

      <section className="mb-8">
        <p className="text-foreground mb-2">Endpoint specifications:</p>
        <ul className="list-disc list-inside space-y-1 text-foreground">
          <li>{t("docs.miniApp.tokenEndpoint")} <code className="bg-muted px-2 py-0.5 rounded text-sm">https://z-wallet.monpay.mn/v2/oauth/token</code></li>
          <li>{t("docs.miniApp.resourceEndpoint")} <code className="bg-muted px-2 py-0.5 rounded text-sm">https://z-wallet.monpay.mn/v2/api/oauth/*</code></li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.miniApp.principleTitle")}</h2>
        <p className="text-foreground leading-relaxed">{t("docs.miniApp.principleDesc")}</p>
      </section>
    </article>
  );
}

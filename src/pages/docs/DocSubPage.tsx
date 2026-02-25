import { useTranslation } from "@/context/LanguageContext";

export default function DocSubPage({ section, page }: { section: string; page: string }) {
  const { t } = useTranslation();

  const titles: Record<string, string> = {
    token: "Get Access Token",
    "user-info": "User Info",
    "create-invoice": "Create Invoice",
    "check-invoice": "Check Invoice",
    webhook: "Payment Web Hook",
    create: "Create QR / Invoice",
    check: "Check Transaction",
    scan: "Scan QR",
    generate: "QR Generate",
    "check-purchase": "QR Check Purchase",
    customer: "Customer",
    reward: "Reward",
    sell: "Sell",
    "sell-confirm": "Sell Confirm",
    "sell-card": "Sell Card",
    transaction: "Transaction",
  };

  return (
    <article>
      <h1 className="text-3xl font-bold text-foreground mb-8">
        {titles[page] || page}
      </h1>
      <div className="bg-muted rounded-lg p-6">
        <p className="text-muted-foreground text-sm">
          Documentation content for <strong>{section} → {titles[page] || page}</strong> will be displayed here.
        </p>
        <div className="mt-4 bg-background rounded p-4 border">
          <p className="text-xs text-muted-foreground font-mono">
            API endpoint documentation, request/response examples, and code samples.
          </p>
        </div>
      </div>
    </article>
  );
}

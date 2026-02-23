import { useTranslation } from "@/context/LanguageContext";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

function CodeBlock({ title, code }: { title: string; code: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg overflow-hidden border border-border mb-4">
      <div className="flex items-center justify-between bg-[hsl(230,25%,12%)] px-4 py-2">
        <span className="text-xs font-mono text-white/60">{title}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? t("docs.miniApp.copySuccess") : t("docs.miniApp.copy")}
        </button>
      </div>
      <pre className="bg-[hsl(230,25%,8%)] text-[hsl(187,94%,75%)] text-sm p-4 overflow-x-auto font-mono leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const endpoints = [
  { method: "POST", url: "/v2/oauth/token", desc: "getAccessToken" },
  { method: "GET", url: "/v2/api/oauth/user-info", desc: "getUserInfo" },
  { method: "POST", url: "/v2/api/oauth/invoice", desc: "createInvoice" },
  { method: "GET", url: "/v2/api/oauth/invoice/{id}", desc: "checkInvoice" },
  { method: "POST", url: "/webhook", desc: "webhookCallback" },
];

const endpointDescriptions: Record<string, Record<string, string>> = {
  getAccessToken: { mn: "Access token авах", en: "Get access token" },
  getUserInfo: { mn: "Хэрэглэгчийн мэдээлэл авах", en: "Get user information" },
  createInvoice: { mn: "Нэхэмжлэх үүсгэх", en: "Create a new invoice" },
  checkInvoice: { mn: "Нэхэмжлэхийн төлөв шалгах", en: "Check invoice status" },
  webhookCallback: { mn: "Төлбөрийн мэдэгдэл хүлээн авах", en: "Receive payment notification" },
};

const errorCodes = [
  { code: "200", meaning: { mn: "Амжилттай", en: "Success" } },
  { code: "400", meaning: { mn: "Буруу хүсэлт", en: "Bad Request" } },
  { code: "401", meaning: { mn: "Зөвшөөрөлгүй", en: "Unauthorized" } },
  { code: "403", meaning: { mn: "Хориглогдсон", en: "Forbidden" } },
  { code: "404", meaning: { mn: "Олдсонгүй", en: "Not Found" } },
  { code: "500", meaning: { mn: "Серверийн алдаа", en: "Internal Server Error" } },
];

const tokenRequestCode = `POST /v2/oauth/token HTTP/1.1
Host: z-wallet.monpay.mn
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials
&client_id=YOUR_CLIENT_ID
&client_secret=YOUR_CLIENT_SECRET`;

const tokenResponseCode = `{
  "access_token": "eyJhbGciOiJSUzI1NiIs...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "openid"
}`;

const invoiceRequestCode = `POST /v2/api/oauth/invoice HTTP/1.1
Host: z-wallet.monpay.mn
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "amount": 1000,
  "description": "Test payment",
  "callback_url": "https://your-site.com/webhook"
}`;

const invoiceResponseCode = `{
  "code": 0,
  "info": "success",
  "result": {
    "id": "INV-20240101-001",
    "amount": 1000,
    "status": "PENDING",
    "qr_code": "data:image/png;base64,..."
  }
}`;

export default function MiniAppPage() {
  const { t, language } = useTranslation();

  return (
    <article className="max-w-3xl">
      {/* Header */}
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

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-3">{t("docs.miniApp.overviewTitle")}</h2>
        <p className="text-foreground/80 leading-relaxed mb-4">{t("docs.miniApp.overviewDesc")}</p>
        <p className="text-foreground/80 leading-relaxed mb-4">{t("docs.miniApp.introP2")}</p>
        <ol className="list-decimal list-inside space-y-2 text-foreground/80">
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

      {/* Authentication */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-3">{t("docs.miniApp.authTitle")}</h2>
        <p className="text-foreground/80 leading-relaxed mb-4">{t("docs.miniApp.authDesc")}</p>
        <ol className="list-decimal list-inside space-y-2 text-foreground/80 mb-4">
          <li>{t("docs.miniApp.authStep1")}</li>
          <li>{t("docs.miniApp.authStep2")}</li>
          <li>{t("docs.miniApp.authStep3")}</li>
        </ol>
        <div className="mb-4">
          <p className="text-foreground/80 text-sm mb-1">{t("docs.miniApp.tokenEndpoint")} <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">https://z-wallet.monpay.mn/v2/oauth/token</code></p>
          <p className="text-foreground/80 text-sm">{t("docs.miniApp.resourceEndpoint")} <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">https://z-wallet.monpay.mn/v2/api/oauth/*</code></p>
        </div>
      </section>

      {/* Endpoints Table */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.miniApp.endpointsTitle")}</h2>
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">Method</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">URL</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {endpoints.map((ep) => (
                <tr key={ep.url} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${
                      ep.method === "POST" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                    }`}>
                      {ep.method}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-foreground/70">{ep.url}</td>
                  <td className="px-4 py-3 text-foreground/80">{endpointDescriptions[ep.desc]?.[language] ?? ep.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Error Codes */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-3">{t("docs.miniApp.errorsTitle")}</h2>
        <p className="text-foreground/80 leading-relaxed mb-4">{t("docs.miniApp.errorsDesc")}</p>
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">Code</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {errorCodes.map((ec) => (
                <tr key={ec.code} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-mono font-bold text-foreground">{ec.code}</td>
                  <td className="px-4 py-3 text-foreground/80">{ec.meaning[language]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Code Examples */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.miniApp.examplesTitle")}</h2>

        <h3 className="text-base font-medium text-foreground mb-2">Get Access Token — Request</h3>
        <CodeBlock title="HTTP" code={tokenRequestCode} />

        <h3 className="text-base font-medium text-foreground mb-2 mt-6">Get Access Token — Response</h3>
        <CodeBlock title="JSON" code={tokenResponseCode} />

        <h3 className="text-base font-medium text-foreground mb-2 mt-6">Create Invoice — Request</h3>
        <CodeBlock title="HTTP" code={invoiceRequestCode} />

        <h3 className="text-base font-medium text-foreground mb-2 mt-6">Create Invoice — Response</h3>
        <CodeBlock title="JSON" code={invoiceResponseCode} />
      </section>

      {/* Operating Principles */}
      <section>
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.miniApp.principleTitle")}</h2>
        <p className="text-foreground/80 leading-relaxed">{t("docs.miniApp.principleDesc")}</p>
      </section>
    </article>
  );
}

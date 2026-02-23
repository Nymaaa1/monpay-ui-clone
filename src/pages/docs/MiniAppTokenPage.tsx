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

const tokenRequestCode = `POST /v2/oauth/token HTTP/1.1
Host: z-wallet.monpay.mn
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials
&client_id=YOUR_CLIENT_ID
&client_secret=YOUR_CLIENT_SECRET`;

const tokenResponseCode = `{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "openid"
}`;

const curlExample = `curl -X POST https://z-wallet.monpay.mn/v2/oauth/token \\
  -H "Content-Type: application/x-www-form-urlencoded" \\
  -d "grant_type=client_credentials" \\
  -d "client_id=YOUR_CLIENT_ID" \\
  -d "client_secret=YOUR_CLIENT_SECRET"`;

const errorResponseCode = `{
  "error": "invalid_client",
  "error_description": "Client authentication failed"
}`;

export default function MiniAppTokenPage() {
  const { t, language } = useTranslation();

  const isMn = language === "mn";

  return (
    <article className="max-w-3xl">
      <h1 className="text-3xl font-bold text-foreground mb-2">Get Access Token</h1>
      <p className="text-muted-foreground mb-8">
        {isMn
          ? "OAuth 2.0 Client Credentials ашиглан access token авах"
          : "Obtain an access token using OAuth 2.0 Client Credentials"}
      </p>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-3">
          {isMn ? "Тайлбар" : "Overview"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Mini App API-тай холбогдохын тулд эхлээд access token авах шаардлагатай. Token нь OAuth 2.0 Client Credentials Grant Type ашиглан авагдана."
            : "To interact with the Mini App API, you must first obtain an access token. The token is obtained using the OAuth 2.0 Client Credentials Grant Type."}
        </p>
        <div className="bg-primary/5 border border-primary/20 rounded-lg px-4 py-3 mb-4">
          <p className="text-sm font-medium text-primary">
            {isMn
              ? "Анхааруулга: Access token нь хугацаатай бөгөөд expires_in талбараар илэрхийлэгдсэн секундын дараа хүчингүй болно."
              : "Note: Access tokens are time-limited and expire after the number of seconds specified in the expires_in field."}
          </p>
        </div>
      </section>

      {/* Endpoint */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">Endpoint</h2>
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">Method</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">URL</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">Content-Type</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4 py-3">
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-green-100 text-green-700">POST</span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">https://z-wallet.monpay.mn/v2/oauth/token</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">application/x-www-form-urlencoded</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Request Parameters */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters"}
        </h2>
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Параметр" : "Parameter"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Төрөл" : "Type"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Шаардлагатай" : "Required"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Тайлбар" : "Description"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">grant_type</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3"><span className="text-xs font-medium text-red-500">Yes</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Заавал \"client_credentials\" утгатай байна" : "Must be \"client_credentials\""}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">client_id</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3"><span className="text-xs font-medium text-red-500">Yes</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Мерчантын Client ID" : "Your merchant Client ID"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">client_secret</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3"><span className="text-xs font-medium text-red-500">Yes</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Мерчантын Client Secret" : "Your merchant Client Secret"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Request Example */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Хүсэлтийн жишээ" : "Request Example"}
        </h2>
        <CodeBlock title="HTTP" code={tokenRequestCode} />
        <h3 className="text-base font-medium text-foreground mb-2 mt-6">cURL</h3>
        <CodeBlock title="bash" code={curlExample} />
      </section>

      {/* Response */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Хариултын жишээ" : "Response Example"}
        </h2>

        <h3 className="text-base font-medium text-foreground mb-2">
          {isMn ? "Амжилттай хариулт" : "Success Response"} <span className="text-xs font-mono text-green-600">200 OK</span>
        </h3>
        <CodeBlock title="JSON" code={tokenResponseCode} />

        {/* Response fields */}
        <div className="border border-border rounded-lg overflow-hidden mt-4 mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Талбар" : "Field"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Төрөл" : "Type"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Тайлбар" : "Description"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">access_token</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "API хүсэлтэд ашиглах токен" : "Token to use in API requests"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">token_type</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Токены төрөл (Bearer)" : "Token type (Bearer)"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">expires_in</td>
                <td className="px-4 py-3 text-foreground/70">integer</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Токены хүчинтэй хугацаа (секундээр)" : "Token validity period (in seconds)"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">scope</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Токены хандалтын хүрээ" : "Token access scope"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-base font-medium text-foreground mb-2">
          {isMn ? "Алдааны хариулт" : "Error Response"} <span className="text-xs font-mono text-red-500">401 Unauthorized</span>
        </h3>
        <CodeBlock title="JSON" code={errorResponseCode} />
      </section>

      {/* Usage */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-3">
          {isMn ? "Токен ашиглах" : "Using the Token"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Авсан access token-г API хүсэлтийн Authorization header-т дараах байдлаар оруулна:"
            : "Include the obtained access token in the Authorization header of your API requests:"}
        </p>
        <CodeBlock
          title="HTTP Header"
          code={`Authorization: Bearer {access_token}`}
        />
      </section>

      {/* Error codes */}
      <section>
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Алдааны кодууд" : "Error Codes"}
        </h2>
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Код" : "Code"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Алдаа" : "Error"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Тайлбар" : "Description"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">400</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">invalid_request</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Буруу хүсэлт" : "Invalid request parameters"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">401</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">invalid_client</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Client ID эсвэл Secret буруу" : "Invalid Client ID or Secret"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">401</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">unauthorized_client</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Энэ grant type-д зөвшөөрөлгүй" : "Client not authorized for this grant type"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">429</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">rate_limit_exceeded</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Хүсэлтийн хязгаар хэтэрсэн" : "Too many requests"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}

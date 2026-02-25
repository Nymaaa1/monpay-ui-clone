import { useTranslation } from "@/context/LanguageContext";
import CodeBlock from "@/components/CodeBlock";

const requestExample = `GET /v2/api/oauth/user-info HTTP/1.1
Host: z-wallet.monpay.mn
Authorization: Bearer {access_token}`;

const curlExample = `curl -X GET https://z-wallet.monpay.mn/v2/api/oauth/user-info \\
  -H "Authorization: Bearer {access_token}"`;

const successResponse = `{
  "code": 0,
  "info": "success",
  "result": {
    "id": "USR-20240101-001",
    "phone": "976XXXXXXXX",
    "firstName": "Бат",
    "lastName": "Дорж",
    "email": "bat@example.com",
    "isVerified": true,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}`;

const errorResponse = `{
  "code": 401,
  "info": "Unauthorized",
  "result": null
}`;

export default function MiniAppUserInfoPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="max-w-3xl">
      <h1 className="text-3xl font-bold text-foreground mb-2">User Info</h1>
      <p className="text-muted-foreground mb-8">
        {isMn
          ? "Хэрэглэгчийн мэдээллийг авах API"
          : "Retrieve authenticated user information"}
      </p>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-3">
          {isMn ? "Тайлбар" : "Overview"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Энэ endpoint нь OAuth 2.0 access token ашиглан нэвтэрсэн хэрэглэгчийн мэдээллийг авах боломжийг олгоно. Хүсэлт илгээхдээ Authorization header-т Bearer token оруулах шаардлагатай."
            : "This endpoint allows you to retrieve information about the authenticated user using an OAuth 2.0 access token. You must include the Bearer token in the Authorization header."}
        </p>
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
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-700">GET</span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">https://z-wallet.monpay.mn/v2/api/oauth/user-info</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">application/json</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Headers */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Хүсэлтийн толгой" : "Request Headers"}
        </h2>
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">Header</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Төрөл" : "Type"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Шаардлагатай" : "Required"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Тайлбар" : "Description"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">Authorization</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3"><span className="text-xs font-medium text-red-500">Yes</span></td>
                <td className="px-4 py-3 text-foreground/80">Bearer {"{access_token}"}</td>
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
        <CodeBlock title="HTTP" code={requestExample} />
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
        <CodeBlock title="JSON" code={successResponse} />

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
                <td className="px-4 py-3 font-mono text-xs">id</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Хэрэглэгчийн ID" : "User unique identifier"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">phone</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Утасны дугаар" : "Phone number"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">firstName</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Нэр" : "First name"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">lastName</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Овог" : "Last name"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">email</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Имэйл хаяг" : "Email address"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">isVerified</td>
                <td className="px-4 py-3 text-foreground/70">boolean</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Баталгаажсан эсэх" : "Whether user is verified"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">createdAt</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Бүртгэгдсэн огноо (ISO 8601)" : "Registration date (ISO 8601)"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-base font-medium text-foreground mb-2">
          {isMn ? "Алдааны хариулт" : "Error Response"} <span className="text-xs font-mono text-red-500">401 Unauthorized</span>
        </h3>
        <CodeBlock title="JSON" code={errorResponse} />
      </section>

      {/* Error Codes */}
      <section>
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Алдааны кодууд" : "Error Codes"}
        </h2>
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Код" : "Code"}</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Тайлбар" : "Description"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">200</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Амжилттай" : "Success"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">401</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Зөвшөөрөлгүй - Token буруу эсвэл хугацаа дууссан" : "Unauthorized - Invalid or expired token"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">403</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Хориглогдсон - Хандах эрхгүй" : "Forbidden - Insufficient permissions"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">429</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Хүсэлтийн хязгаар хэтэрсэн" : "Rate limit exceeded"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}

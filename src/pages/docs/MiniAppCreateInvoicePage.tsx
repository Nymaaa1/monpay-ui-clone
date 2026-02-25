import { useTranslation } from "@/context/LanguageContext";
import CodeBlock from "@/components/CodeBlock";

const requestExample = `POST /v2/api/oauth/invoice HTTP/1.1
Host: z-wallet.monpay.mn
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "amount": 1000,
  "orderId": "ORDER-2024-001",
  "description": "Test payment",
  "expireTime": 30
}`;

const curlExample = `curl -X POST https://z-wallet.monpay.mn/v2/api/oauth/invoice \\
  -H "Authorization: Bearer {access_token}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 1000,
    "orderId": "ORDER-2024-001",
    "description": "Test payment",
    "expireTime": 30
  }'`;

const successResponse = `{
  "code": 0,
  "info": "success",
  "result": {
    "id": "INV-20240101-001",
    "amount": 1000,
    "orderId": "ORDER-2024-001",
    "description": "Test payment",
    "status": "PENDING",
    "expireTime": 30,
    "qr_code": "data:image/png;base64,...",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}`;

const errorResponse = `{
  "code": 400,
  "info": "Bad Request",
  "result": {
    "message": "Invalid amount"
  }
}`;

export default function MiniAppCreateInvoicePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="max-w-3xl">
      <h1 className="text-3xl font-bold text-foreground mb-2">Create Invoice</h1>
      <p className="text-muted-foreground mb-8">
        {isMn
          ? "Төлбөрийн нэхэмжлэх үүсгэх API"
          : "Create a new payment invoice"}
      </p>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-3">
          {isMn ? "Тайлбар" : "Overview"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Энэ endpoint нь шинэ төлбөрийн нэхэмжлэх үүсгэх боломжийг олгоно. Нэхэмжлэх үүссэний дараа хэрэглэгч Монпэй апликейшнаар төлбөрөө хийх боломжтой болно."
            : "This endpoint allows you to create a new payment invoice. Once created, the user can pay through the MonPay application."}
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
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-green-100 text-green-700">POST</span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">https://z-wallet.monpay.mn/v2/api/oauth/invoice</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">application/json</td>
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
                <td className="px-4 py-3 font-mono text-xs">amount</td>
                <td className="px-4 py-3 text-foreground/70">number</td>
                <td className="px-4 py-3"><span className="text-xs font-medium text-red-500">Yes</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Төлбөрийн дүн (MNT)" : "Payment amount (MNT)"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">orderId</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3"><span className="text-xs font-medium text-red-500">Yes</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Мерчантын захиалгын дугаар (давтагдашгүй)" : "Merchant order ID (unique)"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">description</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3"><span className="text-xs font-medium text-muted-foreground">No</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Төлбөрийн тайлбар" : "Payment description"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">expireTime</td>
                <td className="px-4 py-3 text-foreground/70">number</td>
                <td className="px-4 py-3"><span className="text-xs font-medium text-muted-foreground">No</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Нэхэмжлэхийн хүчинтэй хугацаа (минутаар, анхдагч: 30)" : "Invoice expiry time (minutes, default: 30)"}</td>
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
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Нэхэмжлэхийн ID" : "Invoice unique identifier"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">amount</td>
                <td className="px-4 py-3 text-foreground/70">number</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Төлбөрийн дүн" : "Payment amount"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">status</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Нэхэмжлэхийн төлөв (PENDING, PAID, EXPIRED)" : "Invoice status (PENDING, PAID, EXPIRED)"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">qr_code</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "QR кодын base64 зураг" : "QR code base64 image"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-base font-medium text-foreground mb-2">
          {isMn ? "Алдааны хариулт" : "Error Response"} <span className="text-xs font-mono text-red-500">400 Bad Request</span>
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
                <td className="px-4 py-3 font-mono font-bold text-foreground">400</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Буруу хүсэлт - Параметр дутуу эсвэл буруу" : "Bad request - Missing or invalid parameters"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">401</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Зөвшөөрөлгүй" : "Unauthorized"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono font-bold text-foreground">409</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Давхардсан orderId" : "Duplicate orderId"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}

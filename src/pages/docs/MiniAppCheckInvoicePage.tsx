import { useTranslation } from "@/context/LanguageContext";
import CodeBlock from "@/components/CodeBlock";

const requestExample = `GET /v2/api/oauth/invoice/INV-20240101-001 HTTP/1.1
Host: z-wallet.monpay.mn
Authorization: Bearer {access_token}`;

const curlExample = `curl -X GET https://z-wallet.monpay.mn/v2/api/oauth/invoice/INV-20240101-001 \\
  -H "Authorization: Bearer {access_token}"`;

const successResponse = `{
  "code": 0,
  "info": "success",
  "result": {
    "id": "INV-20240101-001",
    "amount": 1000,
    "orderId": "ORDER-2024-001",
    "description": "Test payment",
    "status": "PAID",
    "paidAt": "2024-01-15T10:35:00Z",
    "paidBy": {
      "phone": "976XXXXXXXX",
      "firstName": "Бат"
    },
    "createdAt": "2024-01-15T10:30:00Z"
  }
}`;

const pendingResponse = `{
  "code": 0,
  "info": "success",
  "result": {
    "id": "INV-20240101-001",
    "amount": 1000,
    "orderId": "ORDER-2024-001",
    "status": "PENDING",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}`;

const errorResponse = `{
  "code": 404,
  "info": "Not Found",
  "result": {
    "message": "Invoice not found"
  }
}`;

export default function MiniAppCheckInvoicePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="max-w-3xl">
      <h1 className="text-3xl font-bold text-foreground mb-2">Check Invoice</h1>
      <p className="text-muted-foreground mb-8">
        {isMn
          ? "Нэхэмжлэхийн төлөв шалгах API"
          : "Check the status of an existing invoice"}
      </p>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-3">
          {isMn ? "Тайлбар" : "Overview"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Энэ endpoint нь өмнө үүсгэсэн нэхэмжлэхийн төлөвийг шалгах боломжийг олгоно. Нэхэмжлэх PENDING, PAID, эсвэл EXPIRED төлөвтэй байж болно."
            : "This endpoint allows you to check the status of a previously created invoice. The invoice can be in PENDING, PAID, or EXPIRED status."}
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
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">{"https://z-wallet.monpay.mn/v2/api/oauth/invoice/{invoiceId}"}</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">application/json</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Path Parameters */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "URL параметрүүд" : "Path Parameters"}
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
            <tbody>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">invoiceId</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3"><span className="text-xs font-medium text-red-500">Yes</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Шалгах нэхэмжлэхийн ID" : "The invoice ID to check"}</td>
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
          {isMn ? "Хариултын жишээ" : "Response Examples"}
        </h2>

        <h3 className="text-base font-medium text-foreground mb-2">
          {isMn ? "Төлөгдсөн нэхэмжлэх" : "Paid Invoice"} <span className="text-xs font-mono text-green-600">200 OK</span>
        </h3>
        <CodeBlock title="JSON" code={successResponse} />

        <h3 className="text-base font-medium text-foreground mb-2 mt-6">
          {isMn ? "Хүлээгдэж буй нэхэмжлэх" : "Pending Invoice"} <span className="text-xs font-mono text-yellow-600">200 OK</span>
        </h3>
        <CodeBlock title="JSON" code={pendingResponse} />

        {/* Status values */}
        <div className="border border-border rounded-lg overflow-hidden mt-6 mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">Status</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Тайлбар" : "Description"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3"><span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-yellow-100 text-yellow-700">PENDING</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Төлбөр хүлээгдэж байна" : "Awaiting payment"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3"><span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-green-100 text-green-700">PAID</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Төлбөр амжилттай хийгдсэн" : "Payment completed successfully"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3"><span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-red-100 text-red-700">EXPIRED</span></td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Нэхэмжлэхийн хугацаа дууссан" : "Invoice has expired"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-base font-medium text-foreground mb-2">
          {isMn ? "Алдааны хариулт" : "Error Response"} <span className="text-xs font-mono text-red-500">404 Not Found</span>
        </h3>
        <CodeBlock title="JSON" code={errorResponse} />
      </section>
    </article>
  );
}

import { useTranslation } from "@/context/LanguageContext";
import CodeBlock from "@/components/CodeBlock";

const webhookPayload = `{
  "event": "invoice.paid",
  "data": {
    "id": "INV-20240101-001",
    "amount": 1000,
    "orderId": "ORDER-2024-001",
    "status": "PAID",
    "paidAt": "2024-01-15T10:35:00Z",
    "paidBy": {
      "phone": "976XXXXXXXX",
      "firstName": "Бат"
    }
  },
  "timestamp": "2024-01-15T10:35:01Z",
  "signature": "sha256=a1b2c3d4e5f6..."
}`;

const webhookHeaders = `POST /your-webhook-url HTTP/1.1
Host: your-server.com
Content-Type: application/json
X-MonPay-Signature: sha256=a1b2c3d4e5f6...
X-MonPay-Event: invoice.paid
X-MonPay-Timestamp: 1705312501`;

const verificationExample = `const crypto = require('crypto');

function verifySignature(payload, signature, secret) {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex');
  
  return \`sha256=\${expectedSignature}\` === signature;
}

// Express.js example
app.post('/webhook', (req, res) => {
  const signature = req.headers['x-monpay-signature'];
  const isValid = verifySignature(req.body, signature, WEBHOOK_SECRET);
  
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  
  const { event, data } = req.body;
  
  switch (event) {
    case 'invoice.paid':
      // Handle successful payment
      console.log('Payment received:', data.orderId);
      break;
    case 'invoice.expired':
      // Handle expired invoice
      break;
  }
  
  res.status(200).json({ received: true });
});`;

const responseExample = `HTTP/1.1 200 OK
Content-Type: application/json

{
  "received": true
}`;

export default function MiniAppWebhookPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="max-w-3xl">
      <h1 className="text-3xl font-bold text-foreground mb-2">Payment Web Hook</h1>
      <p className="text-muted-foreground mb-8">
        {isMn
          ? "Төлбөрийн мэдэгдэл хүлээн авах webhook тохиргоо"
          : "Receive real-time payment notifications via webhook"}
      </p>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-3">
          {isMn ? "Тайлбар" : "Overview"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Webhook нь төлбөрийн төлөв өөрчлөгдөх үед таны серверт POST хүсэлт илгээж мэдэгдэл хүлээн авах боломжийг олгоно. Та webhook URL-г мерчант бүртгэлдээ тохируулах хэрэгтэй."
            : "Webhooks allow you to receive real-time notifications when payment events occur by sending POST requests to your server. You need to configure your webhook URL in your merchant settings."}
        </p>
        <div className="bg-primary/5 border border-primary/20 rounded-lg px-4 py-3 mb-4">
          <p className="text-sm font-medium text-primary">
            {isMn
              ? "Чухал: Webhook хүлээн авсан бол 200 OK хариу буцаана. Бусад тохиолдолд систем дахин илгээх оролдлого хийнэ."
              : "Important: Always return 200 OK when you successfully receive a webhook. Otherwise, the system will retry delivery."}
          </p>
        </div>
      </section>

      {/* Webhook Endpoint */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Webhook хүлээн авах" : "Webhook Delivery"}
        </h2>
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
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">{isMn ? "Таны тохируулсан webhook URL" : "Your configured webhook URL"}</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground/70">application/json</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Header Fields */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Header талбарууд" : "Header Fields"}
        </h2>
        <div className="border border-border rounded-lg overflow-hidden mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">Header</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Тайлбар" : "Description"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">X-MonPay-Signature</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "HMAC SHA-256 гарын үсэг" : "HMAC SHA-256 signature for verification"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">X-MonPay-Event</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Event-ийн төрөл (invoice.paid, invoice.expired)" : "Event type (invoice.paid, invoice.expired)"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">X-MonPay-Timestamp</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Unix timestamp (секундээр)" : "Unix timestamp (seconds)"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <CodeBlock title="HTTP" code={webhookHeaders} />
      </section>

      {/* Event Payload */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Event payload жишээ" : "Event Payload Example"}
        </h2>
        <CodeBlock title="JSON" code={webhookPayload} />

        <div className="border border-border rounded-lg overflow-hidden mt-4">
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
                <td className="px-4 py-3 font-mono text-xs">event</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Event-ийн төрөл" : "Event type"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">data</td>
                <td className="px-4 py-3 text-foreground/70">object</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Нэхэмжлэхийн мэдээлэл" : "Invoice data object"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">timestamp</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Event-ийн цаг (ISO 8601)" : "Event timestamp (ISO 8601)"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">signature</td>
                <td className="px-4 py-3 text-foreground/70">string</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "HMAC SHA-256 гарын үсэг" : "HMAC SHA-256 signature"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Signature Verification */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Гарын үсэг баталгаажуулах" : "Signature Verification"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Webhook хүлээн авах үед X-MonPay-Signature header-г ашиглан хүсэлт жинхэнэ MonPay-с ирсэн эсэхийг баталгаажуулах хэрэгтэй."
            : "When receiving a webhook, you should verify the X-MonPay-Signature header to ensure the request genuinely came from MonPay."}
        </p>
        <CodeBlock title="JavaScript (Node.js)" code={verificationExample} />
      </section>

      {/* Expected Response */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Хариулт" : "Expected Response"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Webhook амжилттай хүлээн авсан бол 200 OK хариу буцаана уу:"
            : "Return a 200 OK response when you successfully process the webhook:"}
        </p>
        <CodeBlock title="HTTP" code={responseExample} />
      </section>

      {/* Event Types */}
      <section>
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "Event-ийн төрлүүд" : "Event Types"}
        </h2>
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-foreground">Event</th>
                <th className="text-left px-4 py-3 font-medium text-foreground">{isMn ? "Тайлбар" : "Description"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">invoice.paid</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Нэхэмжлэх амжилттай төлөгдсөн" : "Invoice has been successfully paid"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">invoice.expired</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Нэхэмжлэхийн хугацаа дууссан" : "Invoice has expired without payment"}</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">invoice.cancelled</td>
                <td className="px-4 py-3 text-foreground/80">{isMn ? "Нэхэмжлэх цуцлагдсан" : "Invoice has been cancelled"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}

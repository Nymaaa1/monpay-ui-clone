import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `// Webhook handler example
$payload = file_get_contents('php://input');
$data = json_decode($payload, true);

// Verify the webhook signature
$signature = $_SERVER['HTTP_X_MONPAY_SIGNATURE'];
$expectedSignature = hash_hmac('sha256', $payload, $webhookSecret);

if ($signature !== $expectedSignature) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid signature']);
    exit;
}

// Process the webhook event
$event = $data['event'];
$invoiceData = $data['data'];

switch ($event) {
    case 'invoice.paid':
        // Handle successful payment
        processPayment($invoiceData);
        break;
    case 'invoice.expired':
        // Handle expired invoice
        handleExpired($invoiceData);
        break;
}

http_response_code(200);
echo json_encode(['received' => true]);`;

const javaCode = `@PostMapping("/webhook")
public ResponseEntity<Map<String, Boolean>> handleWebhook(
        @RequestBody String payload,
        @RequestHeader("X-MonPay-Signature") String signature) {

    // Verify signature
    String expectedSignature = HmacUtils.hmacSha256Hex(webhookSecret, payload);
    if (!signature.equals(expectedSignature)) {
        return ResponseEntity.status(401).build();
    }

    JsonObject data = JsonParser.parseString(payload).getAsJsonObject();
    String event = data.get("event").getAsString();

    switch (event) {
        case "invoice.paid":
            processPayment(data.getAsJsonObject("data"));
            break;
        case "invoice.expired":
            handleExpired(data.getAsJsonObject("data"));
            break;
    }

    Map<String, Boolean> response = new HashMap<>();
    response.put("received", true);
    return ResponseEntity.ok(response);
}`;

export default function MiniAppWebhookPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Mini App"
      pageTitle="Payment web hook"
      description={
        isMn
          ? "Төлбөр амжилттай хийгдсэн тохиолдолд таны тохируулсан webhook URL руу POST хүсэлт илгээгдэнэ. Webhook-ийг хүлээн авч, гарын үсгийг баталгаажуулж, 200 OK хариу буцаана уу."
          : "When a payment is completed, a POST request will be sent to your configured webhook URL. Receive the webhook, verify the signature, and return 200 OK."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "URL", value: isMn ? "Таны тохируулсан webhook URL (redirectUri)" : "Your configured webhook URL (redirectUri)" },
        { key: "Content-Type", value: "application/json" },
      ]}
      responseTables={[
        {
          title: isMn ? "Webhook header талбарууд" : "Webhook Header Fields",
          rows: [
            { name: "X-MonPay-Signature", type: "string", description: isMn ? "HMAC SHA-256 гарын үсэг" : "HMAC SHA-256 signature for verification" },
            { name: "X-MonPay-Event", type: "string", description: isMn ? "Event-ийн төрөл (invoice.paid, invoice.expired)" : "Event type (invoice.paid, invoice.expired)" },
            { name: "X-MonPay-Timestamp", type: "string", description: isMn ? "Unix timestamp (секундээр)" : "Unix timestamp (seconds)" },
          ],
        },
        {
          title: isMn ? "Payload параметрүүд" : "Payload Parameters",
          rows: [
            { name: "event", type: "string", description: isMn ? "Event-ийн төрөл" : "Event type" },
            { name: "data", type: "object", description: isMn ? "Нэхэмжлэхийн мэдээлэл" : "Invoice data object" },
            { name: "data.id", type: "string", description: isMn ? "Нэхэмжлэхийн ID" : "Invoice ID" },
            { name: "data.amount", type: "number", description: isMn ? "Төлбөрийн дүн" : "Payment amount" },
            { name: "data.status", type: "string", description: isMn ? "Төлөв (PAID)" : "Status (PAID)" },
            { name: "timestamp", type: "string", description: isMn ? "Event-ийн цаг (ISO 8601)" : "Event timestamp (ISO 8601)" },
            { name: "signature", type: "string", description: isMn ? "HMAC SHA-256 гарын үсэг" : "HMAC SHA-256 signature" },
          ],
        },
      ]}
    />
  );
}

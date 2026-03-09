import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

export default function DeepLinkWebhookPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Deep Link"
      pageTitle="Payment Webhook (Merchant side)"
      description={
        isMn
          ? "Хэрэглэгч нэхэмжлэгдсэн дүнг төлсний дараа дараах параметрийг агуулсан webhook дуудагдана."
          : "After customer paid your invoice, webhook will called with following query parameters from customer web browser."
      }
      codeTabs={[]}
      endpointInfo={[]}
      responseTables={[
        {
          title: isMn ? "Webhook параметрүүд" : "Webhook Parameters",
          rows: [
            { name: "amount", type: "double", description: isMn ? "Нэхэмжилсэн дүн" : "Invoiced amount" },
            { name: "invoiceId", type: "integer", description: isMn ? "Төлсөн нэхэмжлэхийн id" : "Paid invoice ID" },
            { name: "status", type: "string", description: "PAID, FAILED" },
            { name: "tnxId", type: "string", description: isMn ? "Гүйлгээ амжилттай болсон бол гүйлгээний дугаар" : "Transaction ID if successful" },
            { name: "info", type: "string", description: isMn ? "Хүнд уншигдахуйц гүйлгээний үр дүн" : "Human readable transaction result" },
          ],
        },
      ]}
    >
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-foreground mb-3">
          {isMn ? "Webhook-ийн жишээ" : "Webhook Examples"}
        </h4>
        <div className="bg-[hsl(230,25%,8%)] text-[hsl(187,94%,75%)] text-sm p-4 rounded-lg font-mono leading-relaxed overflow-x-auto border border-border mb-3">
          <code>your.app.state://somepathcanaccepted?invoiceId=64&status=PAID&txnId=5000000005044111&amount=1500&info=success</code>
        </div>
        <div className="bg-[hsl(230,25%,8%)] text-[hsl(187,94%,75%)] text-sm p-4 rounded-lg font-mono leading-relaxed overflow-x-auto border border-border">
          <code>your.app.state://somepathcanaccepted?invoiceId=65&status=FAILED&amount=4900&info=balance+not+enough+balance</code>
        </div>
      </div>
    </ApiDocTemplate>
  );
}

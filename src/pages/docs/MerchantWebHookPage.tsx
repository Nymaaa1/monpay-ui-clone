import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

export default function MerchantWebHookPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="QR"
      pageTitle="Payment Webhook (Merchant side)"
      description={
        isMn
          ? "Хэрэглэгч нэхэмжлэгдсэн дүнг төлсний дараа эсвэл төлөх үед энэ webhook доорх параметрийн хамтаар Монпэйн серверээс Get method-оор дуудагдана. Энэ функц нь мерчантын талд хөгжүүлэгдэнэ. Authorization-гүй байна."
          : "After customer paid or tried to pay merchant’s invoice, this webhook will called with following query parameters from MonPay backend. Note that this function have to implemented on merchant side."
      }
      codeTabs={[
      ]}
      endpointInfo={[
        
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлт" : "Request",
          rows: [
            { name: "amount", type: "double", description: isMn ? "Нэхэмжилсэн дүн" : "Invoiced amount" },
            { name: "uuid", type: "integer", description: isMn ? "Өмнөх QR api дуудлагыг үүсгэсэн `uuid`" : "Previous QR api call generated `uuid`" },
            { name: "status", type: "string", description: "PAID, FAILED" },
            { name: "tnxId", type: "string", description: isMn ? "Гүйлгээ амжилттай болсон бол гүйлгээний дугаар" : "Transaction number when transaction success" },
          ],
        },
      ]}
      children={
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-foreground mb-3">
            {isMn ? "Webhook -ийн жишээ" : "Webhook Examples"}
          </h4>
          <div className="bg-[hsl(230,25%,8%)] text-[hsl(187,94%,75%)] text-sm p-4 rounded-lg font-mono leading-relaxed overflow-x-auto border border-border mb-3">
            <code>https://your.redirect.uri/dummy?uuid=qr6a6cde8c19a947a1bf47377e36bc4a3d&status=SUCCESS&txnId=5000000005044111&amount=1</code>
          </div>
          <div className="bg-[hsl(230,25%,8%)] text-[hsl(187,94%,75%)] text-sm p-4 rounded-lg font-mono leading-relaxed overflow-x-auto border border-border">
            <code>https://your.redirect.uri/dummy?&status=FAILED&amount=1</code>
          </div>
        </div>
      }
    />
  );
}

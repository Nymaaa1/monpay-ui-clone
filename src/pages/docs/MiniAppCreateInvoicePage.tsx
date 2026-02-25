import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/oauth/invoice');
$request->setRequestMethod('POST');

$body = new http\\Message\\Body;
$body->append('{
    "redirectUri":"https://your.redirect.url/monpay/invoice_web_hook",
    "amount":500000,
    "receiver":"your_branch_username",
    "invoiceType":"P2B",
    "description":"Demo App SMS"
}');

$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Accept' => 'application/json',
  'Authorization' => 'Bearer auth (Can be Client credential token or User token)'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

MediaType mediaType = MediaType.parse("application/json");
RequestBody body = RequestBody.create(mediaType,
    "{\\"redirectUri\\":\\"https://your.redirect.url/monpay/invoice_web_hook\\"," +
    "\\"amount\\":500000," +
    "\\"receiver\\":\\"your_branch_username\\"," +
    "\\"invoiceType\\":\\"P2B\\"," +
    "\\"description\\":\\"Demo App SMS\\"}");

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/oauth/invoice")
  .method("POST", body)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer auth (Can be Client credential token or User token)")
  .build();

Response response = client.newCall(request).execute();`;

export default function MiniAppCreateInvoicePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Mini App"
      pageTitle="Create an Invoice"
      description={
        isMn
          ? "Төлбөр төлөлт хийгдэхээс өмнө нэхэмжлэх үүсгэнэ. Мөнгө илгээх болон хүлээн авах данс, дүн, бүтээгдэхүүний код, бүтээгдэхүүний нэр төлөлт хийгдэж дууссаны дараа үсрэх url хаяг зэрэг параметртай. Нэхэмжлэх нь зөвхөн тухайн нэг хэрэглэгчид зориулагдсан эсвэл хэн ч төлж болох нийтийн гэсэн хэлбэрээр үүсч болно."
          : "Create an invoice before payment. Includes parameters such as amount, receiver, product code, redirect URL, and more. Invoices can be for a specific user or public."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/oauth/invoice" },
        { key: "Content-Type", value: "application/json" },
        { key: "Authorization", value: "Bearer auth (Can be Client credential token or User token)" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "redirectUri", type: "string", description: isMn ? "Төлбөр хийгдсэний дараа дуудагдах webhook URL" : "Webhook URL called after payment" },
            { name: "amount", type: "number", description: isMn ? "Төлбөрийн дүн (MNT)" : "Payment amount (MNT)" },
            { name: "receiver", type: "string", description: isMn ? "Хүлээн авагчийн салбарын нэр" : "Receiver branch username" },
            { name: "invoiceType", type: "string", description: isMn ? "Нэхэмжлэхийн төрөл (P2B)" : "Invoice type (P2B)" },
            { name: "description", type: "string", description: isMn ? "Төлбөрийн тайлбар" : "Payment description" },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Үр дүнгийн обьект" : "Result object" },
          ],
        },
      ]}
    />
  );
}

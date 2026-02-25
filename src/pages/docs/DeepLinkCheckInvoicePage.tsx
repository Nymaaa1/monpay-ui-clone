import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/oauth/invoice/SAMPLE_INVOICE_ID');
$request->setRequestMethod('GET');

$body = new http\\Message\\Body;
$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Accept' => 'application/json',
  'Authorization' => 'Bearer {your token}'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/oauth/invoice/SAMPLE_INVOICE_ID")
  .method("GET", null)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer {your token}")
  .build();

Response response = client.newCall(request).execute();`;

export default function DeepLinkCheckInvoicePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Deep Link"
      pageTitle="Check an Invoice"
      description={
        isMn
          ? "Нэхэмжлэх амжилттай үүссэний дараа энэ функцыг ашиглан Монпэй апликейшныг дуудна."
          : "After successfully creating an invoice, use this function to check its status via the MonPay application."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "GET" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/oauth/invoice/{invoiceId}" },
        { key: "Content-Type", value: "application/json" },
        { key: "Accept", value: "application/json" },
        { key: "Authorization", value: "Bearer {token}" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "invoiceId", type: "path", description: isMn ? "Нэхэмжлэхийн ID" : "Invoice ID" },
            { name: "token", type: "header", description: isMn ? "Өмнө хүлээн авсан токен. Клиентийн эрх эсвэл хэрэглэгчийн токен байна." : "Previously obtained token. Can be client or user token." },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "intCode", type: "integer", description: isMn ? "Төлөвийн код" : "Status code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Параметр агуулсан үр дүнгийн обьект" : "Result object" },
          ],
        },
        {
          title: isMn ? "Үр дүнгийн обьект (result)" : "Result Object",
          rows: [
            { name: "id", type: "integer", description: isMn ? "Нэхэмжлэхийн давтагдашгүй id" : "Unique invoice ID" },
            { name: "receiver", type: "string", description: isMn ? "Хүлээн авагч" : "Receiver" },
            { name: "amount", type: "double", description: isMn ? "Дүн" : "Amount" },
            { name: "userId", type: "integer", description: isMn ? "Төлөгч хэрэглэгчийн id" : "Payer user ID" },
            { name: "status", type: "string", description: '"NEW", "PAID", "FAILED"' },
            { name: "txnId", type: "string", description: isMn ? "Гүйлгээний дугаар" : "Transaction ID" },
            { name: "statusInfo", type: "string", description: isMn ? "Хэвлэж болохуйц мэдээлэл" : "Human readable status info" },
            { name: "redirectUri", type: "string", description: isMn ? "Буцах url хаяг" : "Redirect URL" },
            { name: "invoiceType", type: "Enum (P2B, P2P, B2B)", description: isMn ? "Нэхэмжлэхийн төрөл" : "Invoice type" },
          ],
        },
      ]}
    />
  );
}

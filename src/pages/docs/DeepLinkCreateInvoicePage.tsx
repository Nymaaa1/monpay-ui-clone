import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/oauth/invoice');
$request->setRequestMethod('POST');

$body = new http\\Message\\Body;
$body->append('{
    "redirectUri":"https://your.redirect.uri/monpay/invoice_web_hook",
    "amount":1,
    "receiver":"your_branch_username",
    "invoiceType":"P2B",
    "description":"Demo App SMS"
}');
$request->setBody($body);
$request->setOptions(array());

$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Accept' => 'application/json',
  'Authorization' => 'Bearer (your token)'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();
MediaType mediaType = MediaType.parse("application/json");

RequestBody body = RequestBody.create(mediaType, "{
    \\"redirectUri\\":\\"https://your.redirect.uri/monpay/invoice_web_hook\\",
    \\"amount\\":1,
    \\"receiver\\":\\"your_branch_username\\",
    \\"invoiceType\\":\\"P2B\\",
    \\"description\\":\\"Demo App SMS\\"
}");

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/oauth/invoice")
  .method("POST", body)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer (your token)")
  .build();

Response response = client.newCall(request).execute();`;

export default function DeepLinkCreateInvoicePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Deep Link"
      pageTitle="Create an Invoice"
      description={
        isMn
          ? "Бүтээгдэхүүн худалдахын тулд нэхэмжлэх үүсгэх шаардлагатай. Хүлээн авагчийн болон төлөгчийн Монпэй данс, төлөх дүн, бүтээгдэхүүний код, бүтээгдэхүүний нэр, буцах url хаяг (webhook) гэх зэрэг параметрыг агуулна."
          : "Create an invoice to sell products. Includes parameters such as receiver account, amount, product code, description, and redirect URL (webhook)."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/oauth/invoice" },
        { key: "Content-Type", value: "application/json" },
        { key: "Accept", value: "application/json" },
        { key: "Authorization", value: "Bearer auth {Access token generated from previous request}" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "amount", type: "double", description: isMn ? "Дүн" : "Amount" },
            { name: "redirectUri", type: "string", description: isMn ? "Webhook буюу гүйлгээний үр дүн илгээгдэх буцах хаяг" : "Webhook URL for transaction result" },
            { name: "clientServiceUrl", type: "string", description: isMn ? "Амжилттай гүйлгээний дараа backend-ээс дуудах webhook url" : "Backend webhook URL called after successful transaction" },
            { name: "receiver", type: "string", description: isMn ? "P2B → салбарын нэр, P2P → дансны дугаар, B2B → байгууллагын нэр" : "P2B → branch name, P2P → account number, B2B → organization name" },
            { name: "invoiceType", type: "Enum (P2B, P2P, B2B)", description: isMn ? "P2B → хэрэглэгчээс мерчант, P2P → хэрэглэгчээс хэрэглэгч, B2B → байгууллага" : "P2B → user to merchant, P2P → user to user, B2B → organization" },
            { name: "description", type: "string", description: isMn ? "Тайлбар" : "Description" },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "intCode", type: "integer", description: isMn ? "Төлөвийн код" : "Status code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Параметр агуулсан үр дүнгийн обьект" : "Result object containing parameters" },
          ],
        },
        {
          title: isMn ? "Үр дүнгийн обьект (result)" : "Result Object",
          rows: [
            { name: "id", type: "integer", description: isMn ? "Нэхэмжлэхийн давтагдашгүй id" : "Unique invoice ID" },
            { name: "receiver", type: "string", description: isMn ? "Хүлээн авагч" : "Receiver" },
            { name: "amount", type: "double", description: isMn ? "Дүн" : "Amount" },
            { name: "userId", type: "integer", description: isMn ? "Төлөгч хэрэглэгчийн id" : "Payer user ID" },
            { name: "status", type: "string", description: '"NEW"' },
            { name: "description", type: "string", description: isMn ? "Нэхэмжлэхийн тайлбар" : "Invoice description" },
            { name: "redirectUri", type: "string", description: isMn ? "Буцах url хаяг" : "Redirect URL" },
            { name: "invoiceType", type: "Enum (P2B, P2P, B2B)", description: isMn ? "Нэхэмжлэхийн төрөл" : "Invoice type" },
          ],
        },
      ]}
    />
  );
}

import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\Client;
$request = new http\Client\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/oauth/invoice');
$request->setRequestMethod('POST');

$body = new http\Message\Body;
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

const javaCode = `
OkHttpClient client = new OkHttpClient().newBuilder().build();
MediaType mediaType = MediaType.parse("application/json");

RequestBody body = RequestBody.create(mediaType, "{
    "redirectUri":"https://your.redirect.uri/monpay/invoice_web_hook",
    "amount":1,
    "receiver":"your_branch_username",
    "invoiceType":"P2B",
    "description":"Demo App SMS"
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
          ? "Бүтээгдэхүүн худалдахын тулд нэхэмжлэх үүсгэх шаардлагатай. Хүлээн авагчийн болон төлөгчийн Монпэй данс, төлөх дүн, бүтээгдэхүүний код, бүтээгдэхүүний нэр, буцах url хаяг (webhook) гэх зэрэг параметрыг агуулна. Нэхэмжлэх нь зөвхөн тухайн нэг хэрэглэгчид зориулсан эсвэл хэн ч төлж болох нийтэд зориулагдсан байдлаар үүсч болно."
          : "To sell product, client has to create an invoice. Including simple parameters like source and destination account to send and receive money, amount, product code, product name and redirect URL (client’s webhook) which will be called back after payment so that client can handle. Invoices can be created for dedicated user (with user’s auth) or can be generated public invoice which means anyone can pay."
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
          title: isMn ? "Хүсэлт" : "Request",
          rows: [
            { name: "amount", type: "double", description: isMn ? "Дүн" : "Amount" },
            { name: "redirectUri", type: "string", description: isMn ? "Webhook буюу гүйлгээний үр дүн илгээгдэх буцах хаяг" : "Webhook that will receive transaction result, schema and host must be match app registered redirectUri (refer to information)" },
            { name: "clientServiceUrl", type: "string", description: isMn ? "Амжилттай гүйлгээний дараа backend-ээс дуудах webhook url." : "Your backend webhook url (GET method) that will be called after successful transaction." },
            { name: "receiver", type: "string", description: isMn ? "Нэхэмжлэхийн төрлөөс хамаарч утга нь өөр өөр байна.\nP2B -> Бүтээгдэхүүн худалдаалсан салбарын нэр\nP2P -> Нэхэмжлэгдсэн дүнг хүлээн авах дансны дугаар\nB2B -> Байгууллагын нэр" : "Receiver value depends on invoiceType.\nP2B -> Branch username that to sell product\nP2P -> Customer accountNo that receive invoiced amount\nB2B -> Organization name" },
            {
              name: "invoiceType",
              type: "Enum (P2B, P2P, B2B)",
              description: isMn
                ? "P2B -> Хэрэглэгчээс мерчант \nP2P -> Хэрэглэгчээс хэрэглэгч \nB2B -> person to MF & MF to organization"
                : "P2B -> person to merchant\nP2P -> person to person\nB2B -> person to MF & MF to organization"
            },
            { name: "description", type: "string", description: isMn ? "Тайлбар" : "Description" }
          ]
        },
        {
          title: isMn ? "Хариуны төрөл" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "intCode", type: "integer", description: isMn ? "Төлөвийн код" : "Status code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Параметр агуулсан үр дүнгийн обьект" : "Result object containing parameters" },
          ],
        },
        {
          title: isMn ? "result - параметр обьектын тайлбар" : "Result object parameters",
          rows: [
            { name: "id", type: "integer", description: isMn ? "Нэхэмжлэхийн давтагдашгүй id" : "Invoice unique id" },
            { name: "receiver", type: "string", description: isMn ? "Нэхэмжлэхийн төрлөөс хамаарч утга нь өөр өөр байна.\nP2B -> Бүтээгдэхүүн худалдаалсан салбарын нэр\nP2P -> Нэхэмжлэгдсэн дүнг хүлээн авах дансны дугаар\nB2B -> Байгууллагын нэр" : "Receiver value depends on invoiceType.\nP2B -> Branch username that to sell product\nP2P -> Customer accountNo that receive invoiced amount\nB2B -> Organization name" },
            { name: "amount", type: "double", description: isMn ? "Дүн" : "Amount" },
            { name: "userId", type: "integer", description: isMn ? "Төлөгч хэрэглэгчийн id" : "Pay user Id" },
            { name: "miniAppId", type: "integer", description: isMn ? "Мини апп id" : "Mini app id" },
            { name: "createDate", type: "date", description: isMn ? "Нэхэмжлэх үүссэн огноо" : "Invoice creation date" },
            { name: "updateDate", type: "date", description: isMn ? "Нэхэмжлэх засагдсан огноо" : "Invoice updated date" },
            { name: "status", type: "string", description: isMn ? "`NEW`" : "`NEW`" },
            { name: "description", type: "string", description: isMn ? "Нэхэмжлэхийн тайлбар" : "Invoice description" },
            { name: "redirectUri", type: "string", description: isMn ? "Буцах url хаяг" : "redicrectUri that will make transaction complete, that should be opened on web browser." },
            { name: "invoiceType", type: "Enum (P2B, P2P, B2B)", description: isMn ? "P2B -> Хэрэглэгчээс мерчант\nP2P -> Хэрэглэгчээс хэрэглэгч\nB2B -> person to MF & MF to organization" : "P2B -> person to merchant\nP2P -> person to person \nB2B -> person to MF & MF to organization" },
          ]
        }
      ]}
    />
  );
}

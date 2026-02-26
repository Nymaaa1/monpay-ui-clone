import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/tancode/sell/card');
$request->setRequestMethod('POST');

$body = new http\\Message\\Body;
$body->append(json_encode(array(
    'phone' => '99112233',
    'amount' => 5000,
    'orderId' => 'ORDER_12345',
    'cardNumber' => '4111111111111111',
    'description' => 'Card sale'
)));

$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Accept' => 'application/json',
  'Authorization' => 'Bearer {access_token}'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

MediaType mediaType = MediaType.parse("application/json");
RequestBody body = RequestBody.create(mediaType,
    "{\\"phone\\": \\"99112233\\", \\"amount\\": 5000, " +
    "\\"orderId\\": \\"ORDER_12345\\", \\"cardNumber\\": \\"4111111111111111\\", " +
    "\\"description\\": \\"Card sale\\"}");

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/tancode/sell/card")
  .method("POST", body)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer {access_token}")
  .build();

Response response = client.newCall(request).execute();`;

export default function TanCodeSellCardPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="TAN Code"
      pageTitle="Sell Card"
      description={
        isMn
          ? "Картаар борлуулалтын гүйлгээ хийх API. Хэрэглэгчийн картын мэдээлэл болон TAN кодоор баталгаажуулж гүйлгээ хийнэ."
          : "API to process a card-based sell transaction. The transaction is verified using the customer's card details and TAN code."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/tancode/sell/card" },
        { key: "Content-Type", value: "application/json" },
        { key: "Authorization", value: "Bearer {access_token}" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "phone", type: "string", description: isMn ? "Хэрэглэгчийн утасны дугаар" : "Customer phone number" },
            { name: "amount", type: "number", description: isMn ? "Борлуулалтын дүн" : "Sale amount" },
            { name: "orderId", type: "string", description: isMn ? "Захиалгын дугаар" : "Order ID" },
            { name: "cardNumber", type: "string", description: isMn ? "Картын дугаар" : "Card number" },
            { name: "description", type: "string", description: isMn ? "Гүйлгээний тайлбар" : "Transaction description" },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "intCode", type: "integer", description: isMn ? "Төлөвийн код" : "Status code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Картын гүйлгээний мэдээлэл" : "Card transaction result" },
          ],
        },
      ]}
    />
  );
}

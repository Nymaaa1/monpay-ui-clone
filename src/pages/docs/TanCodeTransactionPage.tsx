import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/tancode/transaction?orderId=ORDER_12345');
$request->setRequestMethod('GET');

$body = new http\\Message\\Body;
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

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/tancode/transaction?orderId=ORDER_12345")
  .method("GET", null)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer {access_token}")
  .build();

Response response = client.newCall(request).execute();`;

export default function TanCodeTransactionPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="TAN Code"
      pageTitle="Transaction"
      description={
        isMn
          ? "Гүйлгээний мэдээлэл шалгах API. Захиалгын дугаараар гүйлгээний төлөв болон дэлгэрэнгүй мэдээллийг авна."
          : "API to check transaction details. Retrieve transaction status and details by order ID."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "GET" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/tancode/transaction" },
        { key: "Content-Type", value: "application/json" },
        { key: "Authorization", value: "Bearer {access_token}" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "orderId", type: "string", description: isMn ? "Захиалгын дугаар (query parameter)" : "Order ID (query parameter)" },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "intCode", type: "integer", description: isMn ? "Төлөвийн код" : "Status code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Гүйлгээний дэлгэрэнгүй мэдээлэл" : "Transaction detail object" },
            { name: "result.orderId", type: "string", description: isMn ? "Захиалгын дугаар" : "Order ID" },
            { name: "result.amount", type: "number", description: isMn ? "Гүйлгээний дүн" : "Transaction amount" },
            { name: "result.status", type: "string", description: isMn ? "Гүйлгээний төлөв (PENDING, PAID, EXPIRED)" : "Transaction status (PENDING, PAID, EXPIRED)" },
          ],
        },
      ]}
    />
  );
}

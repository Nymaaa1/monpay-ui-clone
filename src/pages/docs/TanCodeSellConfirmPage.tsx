import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/tancode/sell/confirm');
$request->setRequestMethod('POST');

$body = new http\\Message\\Body;
$body->append(json_encode(array(
    'phone' => '99112233',
    'tanCode' => '123456',
    'orderId' => 'ORDER_12345'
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
    "{\\"phone\\": \\"99112233\\", \\"tanCode\\": \\"123456\\", " +
    "\\"orderId\\": \\"ORDER_12345\\"}");

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/tancode/sell/confirm")
  .method("POST", body)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer {access_token}")
  .build();

Response response = client.newCall(request).execute();`;

export default function TanCodeSellConfirmPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="TAN Code"
      pageTitle="Sell Confirm"
      description={
        isMn
          ? "Борлуулалтын гүйлгээг TAN кодоор баталгаажуулах API. Хэрэглэгчийн оруулсан TAN кодыг шалгаж гүйлгээг дуусгана."
          : "API to confirm a sell transaction using the TAN code. Verifies the TAN code entered by the customer and completes the transaction."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/tancode/sell/confirm" },
        { key: "Content-Type", value: "application/json" },
        { key: "Authorization", value: "Bearer {access_token}" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "phone", type: "string", description: isMn ? "Хэрэглэгчийн утасны дугаар" : "Customer phone number" },
            { name: "tanCode", type: "string", description: isMn ? "Хэрэглэгчийн оруулсан TAN код" : "TAN code entered by the customer" },
            { name: "orderId", type: "string", description: isMn ? "Захиалгын дугаар" : "Order ID" },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "intCode", type: "integer", description: isMn ? "Төлөвийн код" : "Status code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Гүйлгээний баталгаажуулалтын мэдээлэл" : "Transaction confirmation details" },
          ],
        },
      ]}
    />
  );
}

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
          ? "Хэрэглэгчийг Монпэй цахим мөнгөний дансаар утасны дугаар ашиглаж борлуулалтын систем дээр ( Oнлайн шоп болон ПОС – ын програм) худалдан авалт хийх, төлбөр төлөх үед ашиглах зориулалттай функц юм. Энэхүү функийг ашиглах үед хэрэглэгчид тан код (1 минут) бүхий баталгаажуулах код мессежээр очно. Хэрэглэгчийн гүйлгээ баталгаажуулах тан кодыг “sell confirm” функцэнд хавсаргаж гүйлгээг баталгаажуулна."
          : "Sell function enables customer to pay for product or service at sales system (POS software or online shop etc.) by using MonPay account. When this function called, one-time TanCode (active for 1 minute) will be delivered to customer phone via Sms. In the next step the TanCode will be passed to Sell Confirm function to confirm customer transaction."
      }
      codeTabs={[
        
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "Content-Type", value: "application/xml" },
        { key: "Authorization", value: "Bearer XXXXXXXXXX" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлт" : "Request",
          rows: [
            { name: "customer", type: "object", description: isMn ? "Хэрэглэгчийн ID /99xxxxxx, 9999888877776666, 12FA5B1A5D6C5E9E7A/'|trans }}" : "Customer ID /99xxxxxx, 9999888877776666, 12FA5B1A5D6C5E9E7A/'|trans }}" },
            { name: "customer", type: "attribute", description: isMn ? "ISDN – Утасны дугаар , CARDID – Картын дугаар , NFCID - NFC Картын дугаар, LOYALTYID – Дансны дугаар" : "ISDN – Phone number, CARDID – Card number, NFCID - NFC Card number, LOYALTYID – Account number" },
            { name: "amount", type: "double", description: isMn ? "Дүн" : "Amount" },
            { name: "pin", type: "string", description: "" },
            { name: "description", type: "string", description: isMn ? "Гүйлгээний утга" : "Transaction note description" },
            { name: "smsPrefix", type: "string", description: "" },
            { name: "smsSuffix", type: "string", description: "" },
            { name: "product", type: "string", description: "" },
            { name: "productType", type: "string", description: "" },
          ],
        },
        {
          title: isMn ? "Хариу" : "Response",
          rows: [
            { name: "code", type: "integer", description: isMn ? "Үйлдэл амжилттай эсэхийг тодорхойлно" : "Code determines if request was successful or not" },
            { name: "requestId", type: "integer", description: isMn ? "Үйлдлийн дугаар" : "Request ID" },
            { name: "info", type: "string", description: isMn ? "Тайлбар" : "Description" },
            { name: "transactionId", type: "object", description: isMn ? "Гүйлгээний дугаар" : "Transaction No" },
            ],
        },
        {
          title: isMn ? "Хариуны төрөл" : "Response type",
          rows: [
            { name: "code", type: "0", description: isMn ? "Үйлдэл амжилттай" : "Successful" },
            { name: "code", type: "1", description: isMn ? "Хүсэлт буруу" : "Bad request" },
            { name: "code", type: "999", description: isMn ? "Дотоод алдаа" : "Internal error" },
            { name: "info", type: "Successful", description: "" },
            { name: "info", type: "...", description:  isMn ? "Бусад тайлбар" : "Other descriptions" },
          ],
        },
      ]}
    />
  );
}

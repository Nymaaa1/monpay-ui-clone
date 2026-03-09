import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\Client;
$request = new http\Client\Request;
$request->setRequestUrl('https://api.monpay.mn/resource/partner/v1/reward');
$request->setRequestMethod('POST');

$body = new http\Message\Body;
$body->append('<request>
    <customer system="ISDN">9999XXXX</customer>
    <amount>500000</amount>
    <description>Reward description of your choice</description>
</request>');

$request->setBody($body);
$request->setOptions(array());

$request->setHeaders(array(
  'Content-Type' => 'application/xml',
  'Authorization' => 'Bearer {your token}'
));
$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();
                    `;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();
MediaType mediaType = MediaType.parse("application/xml");

RequestBody body = RequestBody.create(mediaType, "<request>
    <customer system="ISDN">9999XXXX</customer>
    <amount>500000</amount>
    <description>Reward description of your choice</description>
</request>");

Request request = new Request.Builder()
  .url("https://api.monpay.mn/resource/partner/v1/reward")
  .method("POST", body)
  .addHeader("Content-Type", "application/xml")
  .addHeader("Authorization", "Bearer {your token}")
  .build();

Response response = client.newCall(request).execute();
                    `;

export default function TanCodeRewardPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="TAN Code"
      pageTitle="Reward"
      description={
        isMn
          ? "Хэрэглэгчийн Монпэй цахим мөнгөний дансанд мөнгө бэлэглэх зориулалттай функц юм. Бэлэглэхдээ хэрэглэгчийн утасны дугаар ашиглаж бэлэглэх боломжтой."
          : "Main purpose of this function is to send money to customer’s MonPay account as a gift. In order to use this function to send money, customer phone number is needed."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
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
            { name: "description", type: "string", description: isMn ? "Гүйлгээний утга" : "Transaction note description" },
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

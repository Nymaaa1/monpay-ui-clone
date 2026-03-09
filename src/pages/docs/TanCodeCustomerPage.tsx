import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\Client;
$request = new http\Client\Request;

$request->setRequestUrl('https://api.monpay.mn/resource/partner/v1/customer');
$request->setRequestMethod('GET');

$body = new http\Message\Body;
$body->append('<request>
    <customer>99XXXXXX</customer>
    <customer.system>ISDN</customer.system>
</request>');

$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
'Content-Type' => 'application/xml',
'Accept' => 'application/json',
'Authorization' => 'Bearer auth uusgej tavina'
));
$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();
                    `;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();
MediaType mediaType = MediaType.parse("application/xml");

RequestBody body = RequestBody.create(mediaType, "<request>
    <customer>9990****</customer>
    <customer.system>ISDN</customer.system>
</request>");

Request request = new Request.Builder()
    .url("https://api.monpay.mn/resource/partner/v1/customer")
    .method("POST", body)
    .addHeader("Content-Type", "application/xml")
    .addHeader("Accept", "application/json")
    .build();

Response response = client.newCall(request).execute();
                    `;

export default function TanCodeCustomerPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="TAN Code"
      pageTitle="Customer function"
      description={
        isMn
          ? "Хэрэглэгчийг цахим мөнгөний системд бүртгэлтэй эсэхийг шалгах зориулалттай функц юм. Хэрэглэгчийн утасны дугаар ашиглаж бүртгэлийг ашиглаж шалгах боломжтой."
          : "This function is designed to check whether customer is registered to MonPay system. Customer phone number is required to check customer registration."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "GET" },
        { key: "Content-Type", value: "application/xml" },
        { key: "Authorization", value: "Bearer XXXXXXXXXX" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлт" : "Request",
          rows: [
            { name: "customer", type: "string", description: isMn ? "Хэрэглэгчийн ID /99xxxxxx, 9999888877776666, 12FA5B1A5D6C5E9E7A/" : "Customer ID /99xxxxxx, 9999888877776666, 12FA5B1A5D6C5E9E7A/" },
            { name: "customer.system", type: "string", description: isMn ? "ISDN – Утасны дугаар , CARDID – Картын дугаар , NFCID - NFC Картын дугаар , LOYALTYID – Дансны дугаар" : "ISDN – Phone number, CARDID – Card number, NFCID - NFC Card number, LOYALTYID – Account number" },
          ],
        },
        {
          title: isMn ? "Хариу" : "Response",
          rows: [
            { name: "code", type: "integer", description: isMn ? "Үйлдэл амжилттай эсэхийг тодорхойлно" : "Code determines if request was successful or not" },
            { name: "requestId", type: "integer", description: isMn ? "Үйлдлийн дугаар" : "Request ID" },
            { name: "info", type: "string", description: isMn ? "Тайлбар" : "Description" },
            { name: "customer", type: "object", description: isMn ? "Хэрэглэгчийн ID /99xxxxxx, 9999888877776666, 12FA5B1A5D6C5E9E7A/' | trans}}" : "Customer ID /99xxxxxx, 9999888877776666, 12FA5B1A5D6C5E9E7A/' | trans}}" },
            { name: "customer", type: "attribute", description: isMn ? "ISDN – Утасны дугаар , CARDID – Картын дугаар , NFCID - NFC Картын дугаар , LOYALTYID – Дансны дугаар" : "ISDN – Phone number, CARDID – Card number, NFCID - NFC Card number, LOYALTYID – Account number" },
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

import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/tancode/reward');
$request->setRequestMethod('POST');

$body = new http\\Message\\Body;
$body->append(json_encode(array(
    'phone' => '99112233',
    'amount' => 1000,
    'description' => 'Reward payment'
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
    "{\\"phone\\": \\"99112233\\", \\"amount\\": 1000, \\"description\\": \\"Reward payment\\"}");

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/tancode/reward")
  .method("POST", body)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer {access_token}")
  .build();

Response response = client.newCall(request).execute();`;

export default function TanCodeRewardPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="TAN Code"
      pageTitle="Reward"
      description={
        isMn
          ? "Хэрэглэгчид урамшуулал олгох API. Утасны дугаар болон дүнг илгээж урамшуулал олгоно."
          : "API to grant rewards to a customer. Send phone number and amount to issue a reward."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/tancode/reward" },
        { key: "Content-Type", value: "application/json" },
        { key: "Authorization", value: "Bearer {access_token}" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "phone", type: "string", description: isMn ? "Хэрэглэгчийн утасны дугаар" : "Customer phone number" },
            { name: "amount", type: "number", description: isMn ? "Урамшуулалын дүн" : "Reward amount" },
            { name: "description", type: "string", description: isMn ? "Урамшуулалын тайлбар" : "Reward description" },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "intCode", type: "integer", description: isMn ? "Төлөвийн код" : "Status code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Урамшуулалын мэдээлэл" : "Reward result object" },
          ],
        },
      ]}
    />
  );
}

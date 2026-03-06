import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/oauth/userinfo');
$request->setRequestMethod('GET');

$body = new http\\Message\\Body;
$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Accept' => 'application/json',
  'Authorization' => 'Bearer auth {Must be user token}'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/oauth/userinfo")
  .method("GET", null)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer auth {Must be user token}")
  .build();

Response response = client.newCall(request).execute();`;

export default function MiniAppUserInfoPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Mini App"
      pageTitle="User Info"
      description={
        isMn
          ? "Oauth authentication ашиглан нэвтэрсэн хэрэглэгчийн мэдээллийг авах зорилготой."
          : "Retrieve authenticated user information using OAuth authentication."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "GET" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/oauth/userinfo" },
        { key: "Content-Type", value: "application/json" },
        { key: "Authorization", value: "Bearer auth {Must be user token}" },
        {
          key: isMn ? "Хүсэлтийн параметр" : "Request parameters",
          value: isMn ? "Хүсэлт илгээхэд параметр шаардлагагүй" : "No parameters required",
        },
      ]}
      responseTables={[
        {
          title: isMn ? "Хариу" : "Response",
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
            { name: "userId", type: "integer", description: isMn ? "Нэвтэрсэн хэрэглэгчийн дахин давтагдашгүй ID" : "Unique user ID" },
            { name: "userPhone", type: "integer", description: isMn ? "Нэвтэрсэн хэрэглэгчийн утасны дугаар (phone scope шаардана)" : "User phone number (requires phone scope)" },
            { name: "userEmail", type: "string", description: isMn ? "Нэвтэрсэн хэрэглэгчийн цахим шуудан (email scope шаардана)" : "User email (requires email scope)" },
            { name: "userFirstname", type: "string", description: isMn ? "Нэвтэрсэн хэрэглэгчийн нэр (name scope шаардана)" : "User first name (requires name scope)" },
            { name: "userLastname", type: "string", description: isMn ? "Нэвтэрсэн хэрэглэгчийн овог (name scope шаардана)" : "User last name (requires name scope)" },
          ],
        },
      ]}
    />
  );
}

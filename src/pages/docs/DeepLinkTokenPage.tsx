import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/oauth/token');
$request->setRequestMethod('POST');

$body = new http\\Message\\Body;
$body->append(new http\\QueryString(array(
    'redirect_uri' => 'https://yourdomain.com',
    'client_id' => 'ClientID given by MobiFinance',
    'client_secret' => 'ClientSecret given by MobiFinance',
    'code' => 'The authorization code returned from the initial request',
    'grant_type' => 'authorization_code'))
);

$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/x-www-form-urlencoded'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

MediaType mediaType = MediaType.parse("application/x-www-form-urlencoded");
RequestBody body = RequestBody.create(mediaType,
    "redirect_uri=https://yourdomain.com" +
    "&client_id=ClientID given by MobiFinance" +
    "&client_secret=ClientSecret given by MobiFinance" +
    "&code=The authorization code returned from the initial request" +
    "&grant_type=authorization_code");

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/oauth/token")
  .method("POST", body)
  .addHeader("Content-Type", "application/x-www-form-urlencoded")
  .build();

Response response = client.newCall(request).execute();`;

export default function DeepLinkTokenPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Deep Link"
      pageTitle="Get Access Token"
      description={
        isMn
          ? "Монпэй апликейшн дээр нэхэмжлэх үүсгэхийн тулд биднээс авсан нууц үг болон хэрэглэгчийн id дугаараа ашиглан хандалтын токен авах шаардлагатай."
          : "To create invoices on the MonPay application, you need to obtain an access token using the credentials provided by MobiFinance."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/oauth/token" },
        { key: "Content-Type", value: "application/x-www-form-urlencoded" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "redirect_uri", type: "string", description: isMn ? "Redirect хийх URL хаяг" : "Redirect URL" },
            { name: "client_id", type: "string", description: isMn ? "MobiFinance-аас олгосон ClientID" : "ClientID given by MobiFinance" },
            { name: "client_secret", type: "string", description: isMn ? "MobiFinance-аас олгосон ClientSecret" : "ClientSecret given by MobiFinance" },
            { name: "code", type: "string", description: isMn ? "Эхний хүсэлтээс буцаасан authorization code" : "Authorization code from initial request" },
            { name: "grant_type", type: "string", description: isMn ? "Заавал 'authorization_code' утгатай байна" : "Must be 'authorization_code'" },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "access_token", type: "string", description: isMn ? "API хүсэлтэд ашиглах токен" : "Token to use in API requests" },
            { name: "token_type", type: "string", description: isMn ? "Токены төрөл (Bearer)" : "Token type (Bearer)" },
            { name: "refresh_token", type: "string", description: isMn ? "Шинэ хандалтын токен авахад ашиглах токен" : "Token used to obtain new access token" },
            { name: "expires_in", type: "integer", description: isMn ? "Токены хүчинтэй хугацаа (секундээр)" : "Token validity period (seconds)" },
          ],
        },
      ]}
    />
  );
}

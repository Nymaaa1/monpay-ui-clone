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

export default function MiniAppTokenPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Mini App"
      pageTitle="Get Access Token"
      description={
        isMn
          ? "Хандалтын токен авах функц. authorization code -ыг илгээснээр хандалтын токен авах боломжтой болно. HTTP POST хүсэлтийг дараах байдлаар илгээж хандалтын токен авна."
          : "Obtain an access token by sending the authorization code. Send an HTTP POST request as follows to get the access token."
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
          title: isMn ? "Хүсэлт" : "Request",
          rows: [
            { name: "redirect_uri", type: "string", description: isMn ? "Redirect хийх URL хаяг" : "Redirect URL" },
            { name: "client_id", type: "string", description: isMn ? "MobiFinance-аас олгосон ClientID" : "ClientID given by MobiFinance" },
            { name: "client_secret", type: "string", description: isMn ? "MobiFinance-аас олгосон ClientSecret" : "ClientSecret given by MobiFinance" },
            { name: "code", type: "string", description: isMn ? "Эхний хүсэлтээс буцаасан authorization code" : "Authorization code from initial request" },
            { name: "grant_type", type: "string", description: isMn ? "Заавал 'authorization_code' утгатай байна" : "Must be 'authorization_code'" },
          ],
        },
        {
          title: isMn ? "Хариу" : "Response",
          rows: [
            { name: "access_token", type: "string", description: isMn ? "API хүсэлтэд ашиглах токен" : "Token to use in API requests" },
            { name: "token_type", type: "string", description: isMn ? "Токены төрөл (Bearer)" : "Token type (Bearer)" },
            { name: "expires_in", type: "integer", description: isMn ? "Токены хүчинтэй хугацаа (секундээр)" : "Token validity period (seconds)" },
            { name: "scope", type: "string", description: isMn ? "Токены хандалтын хүрээ" : "Token access scope" },
          ],
        },
        {
          title: isMn ? "Хариуны төрөл" : "Response type",
          rows: [
            { name: "400", type: "invalid_request", description: isMn ? "Хүсэлт буруу" : "Bad request" },
            { name: "401", type: "unauthorized_client", description: isMn ? "client_id юмуу client_secret алдаатай" : "Invalid client_id or client_secret" },
            { name: "403", type: "invalid_grant", description: isMn ? "Алдаатай код" : "Invalid code" },
            { name: "415", type: "unsupported_grant_type", description: isMn ? "Дэмжигдэхгүй төрөл" : "Unsupported type" },
            { name: "505", type: "server_error", description: isMn ? "Серверийн алдаа" : "Internal server error" },
          ],
        },
      ]}
    />
  );
}

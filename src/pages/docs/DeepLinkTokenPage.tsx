import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/oauth/token?client_id={ClientID provided by Mobifinance}&client_secret={ClientSecret provided by Mobifinance}&grant_type={client_credentials}');
$request->setRequestMethod('POST');

$body = new http\Message\Body;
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

RequestBody body = RequestBody.create(mediaType, "");
Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/oauth/token?client_id={ClientID provided by Mobifinance}&client_secret={ClientSecret provided by Mobifinance}&grant_type={client_credentials}")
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
      pageTitle="Client Credentials Token"
      description={
        isMn
          ? "Client систем хандалтын токен авах хүсэлтээ илгээхдээ зөвхөн Мобифинансаас авсан хэрэглэгчийн id болон нууц үгийг ашиглана. Токен авах хүсэлтийг HTTP POST ашиглан дараах байдлаар илгээнэ."
          : "The client can request an access token using only its client credentials (or other supported means of authentication) when the client is requesting access to the protected resources under its control, or those of another resource owner that have been previously arranged with the authorization server (the method of which is beyond the scope of this specification). To make this token request, send a HTTP POST request below."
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
            { name: "client_id", type: "string", description: isMn ? "Мобифинансаас өгсөн клиент ID" : "Client ID provided by Mobifinance" },
            { name: "client_secret", type: "string", description: isMn ? "Мобифинансаас өгсөн клиент хэрэглэгчийн нууц үг" : "Client secret provided by Mobifinance" },
            { name: "grant_type", type: "string", description: isMn ? "OAuth 2.0-н тодорхойлолтод заасны дагуу энэхүү талбарын утга нь client_credentials байна" : "As defined in the OAuth 2.0 specification, this field must contain a value of client_credentials." },
          ],
        },
        {
          title: isMn ? "Хариу" : "Response",
          rows: [
            { name: "access_token", type: "string", description: isMn ? "API руу илгээж дараагийн түвшний функцуудыг дуудах хандалтын токен" : "The token that can be send to API. Next step APIs will be called using this token." },
            { name: "token_type", type: "string", description: isMn ? "Токений төрөл (Bearer)" : "Token type. (Bearer) (Bearer)" },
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

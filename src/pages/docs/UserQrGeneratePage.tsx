import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://wallet.monpay.mn/rest/branch/qrpurchase/generate');
$request->setRequestMethod('POST');

$body = new http\\Message\\Body;
$body->append('{
  "amount": 1000,
  "displayName": "MobiCom",
  "generateUuid": true,
  "userPresentedQr": "qr",
  "callbackUrl": "{Your callback url}"
}');

$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Accept' => 'application/json',
  'Authorization' => 'Basic {Basic auth combination of Your branch username and MonPay account id}'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();
MediaType mediaType = MediaType.parse("application/json");

RequestBody body = RequestBody.create(mediaType, "{
    \\"amount\\": 1000,
    \\"displayName\\": \\"MobiCom\\",
    \\"generateUuid\\": true,
    \\"userPresentedQr\\": \\"qr\\",
    \\"callbackUrl\\": \\"{Your callback url}\\"
}");

Request request = new Request.Builder()
  .url("https://wallet.monpay.mn/rest/branch/qrpurchase/generate")
  .method("POST", body)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Basic {Basic auth combination of Your branch username and MonPay account id}")
  .build();

Response response = client.newCall(request).execute();`;

export default function UserQrGeneratePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="QR"
      pageTitle="Generate Purchase QR"
      description={
        isMn
          ? "Хэрэглэгчийн Монпэй апликейшн дээрхи QR-ийг QR уншигч төхөөрөмж ашиглан уншуулан авч, Монпэйн backend системрүү нэхэмжлэх үүсгэх хүсэлтийг хэрэглэгчийн QR-ийн утга болон үнийн дүн гэх нэмэлт параметрүүдийн хамтаар дуудна."
          : "Read the user's QR code from the MonPay app using a QR reader device, then send a generate purchase QR request with the QR value, amount and additional parameters."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "URL", value: "https://wallet.monpay.mn/rest/branch/qrpurchase/generate" },
        { key: "Authorization", value: isMn ? "User: {branchusername} Password: {account id}" : "User: {branchusername} Password: {account id}" },
        { key: "Content-Type", value: "application/json" },
        { key: "Accept", value: "application/json" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "amount", type: "double", description: isMn ? "Хэрэглэгчийн данснаас хасах дүн" : "Amount to charge from user account" },
            { name: "generateUuid", type: "boolean", description: isMn ? "True бол API uuid буцаана" : "If true, API returns uuid" },
            { name: "userPresentedQr", type: "string", description: "User QR" },
            { name: "displayName", type: "string", description: isMn ? "Дэлгэцэд харуулах нэр" : "Display name" },
            { name: "callbackUrl", type: "string", description: isMn ? "Гүйлгээний үр дүнг хүлээн авах Webhook URL" : "Webhook URL for transaction result" },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "integer", description: isMn ? "Үйлдэл амжилттай эсэхийг тодорхойлно" : "Determines if operation was successful" },
            { name: "info", type: "string", description: isMn ? "Тайлбар" : "Description" },
            { name: "result.qrcode", type: "string", description: isMn ? "Үүсгэсэн QR код" : "Generated QR code" },
            { name: "result.uuid", type: "string", description: "Check uuid" },
          ],
        },
        {
          title: "HTTP Status",
          rows: [
            { name: "200 (code: 0)", type: "", description: isMn ? "Үйлдэл амжилттай" : "Success" },
            { name: "400 (code: 5)", type: "", description: isMn ? "Хүсэлт буруу" : "Bad request" },
            { name: "401 (code: 1)", type: "", description: "Unauthorized" },
            { name: "500 (code: 999)", type: "", description: isMn ? "Дотоод алдаа" : "Internal error" },
          ],
        },
      ]}
    />
  );
}

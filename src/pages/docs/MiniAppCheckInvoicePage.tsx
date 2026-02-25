import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/oauth/invoice/{invoiceId}');
$request->setRequestMethod('GET');

$body = new http\\Message\\Body;
$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Accept' => 'application/json',
  'Authorization' => 'Bearer auth {access_token}'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/oauth/invoice/{invoiceId}")
  .method("GET", null)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer auth {access_token}")
  .build();

Response response = client.newCall(request).execute();`;

export default function MiniAppCheckInvoicePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Mini App"
      pageTitle="Check Invoice"
      description={
        isMn
          ? "Нэхэмжлэхийн төлөв шалгах API. Өмнө үүсгэсэн нэхэмжлэхийн төлөвийг invoiceId-аар шалгана."
          : "Check the status of an existing invoice using the invoiceId."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "GET" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/oauth/invoice/{invoiceId}" },
        { key: "Content-Type", value: "application/json" },
        { key: "Authorization", value: "Bearer auth {access_token}" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Нэхэмжлэхийн мэдээлэл агуулсан обьект" : "Object containing invoice details" },
            { name: "result.id", type: "string", description: isMn ? "Нэхэмжлэхийн ID" : "Invoice ID" },
            { name: "result.amount", type: "number", description: isMn ? "Төлбөрийн дүн" : "Payment amount" },
            { name: "result.status", type: "string", description: isMn ? "Төлөв (PENDING, PAID, EXPIRED)" : "Status (PENDING, PAID, EXPIRED)" },
          ],
        },
      ]}
    />
  );
}

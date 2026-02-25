import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\\Client;
$request = new http\\Client\\Request;

$request->setRequestUrl('https://wallet.monpay.mn/rest/branch/qrpurchase/check?uuid=17793258e2ad4163a54d92b8d271c24d');
$request->setRequestMethod('GET');

$body = new http\\Message\\Body;
$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Authorization' => 'Basic {Basic auth combination of Your branch username and MonPay account id}'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

Request request = new Request.Builder()
  .url("https://wallet.monpay.mn/rest/branch/qrpurchase/check?uuid=17793258e2ad4163a54d92b8d271c24d")
  .method("GET", null)
  .addHeader("Content-Type", "application/json")
  .addHeader("Authorization", "Basic {Basic auth combination of Your branch username and MonPay account id}")
  .build();

Response response = client.newCall(request).execute();`;

export default function UserQrCheckPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="QR"
      pageTitle="Check Purchase Transaction"
      description={
        isMn
          ? "Generate Purchase QR-ыг дуудан нэхэмжлэх үүсгэсний дараа мерчантын борлуулалтын системээс төлбөр төлөлт хийгдсэн эсэхийг шалгах функцыг 10 секундийн давтамжтайгаар төлөгдөх хүртэл дуудна."
          : "After calling Generate Purchase QR, the merchant's sales system calls this check function at 10-second intervals until payment is confirmed. Invoices expire after 5 minutes if unpaid."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "GET" },
        { key: "URL", value: "https://wallet.monpay.mn/rest/branch/qrpurchase/check" },
        { key: "Authorization", value: "Basic Access Authentication" },
        { key: "Accept", value: "application/json" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "uuid", type: "string", description: isMn ? "Generate QR API-аас буцаасан uuid" : "uuid returned by previous generate QR API call" },
          ],
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "integer", description: isMn ? "Үйлдэл амжилттай эсэхийг тодорхойлно" : "Determines if operation was successful" },
            { name: "info", type: "string", description: isMn ? "Тайлбар" : "Description" },
            { name: "result.uuid", type: "string", description: "Check uuid" },
            { name: "result.userVatId", type: "string", description: isMn ? "Төлсөн хэрэглэгчийн ebarimt vat id" : "Paid user's ebarimt vat id" },
          ],
        },
        {
          title: "HTTP Status",
          rows: [
            { name: "200 (code: 0)", type: "", description: isMn ? "Үйлдэл амжилттай" : "Success" },
            { name: "400 (code: 5)", type: "", description: isMn ? "Хүсэлт буруу" : "Bad request" },
            { name: "400 (code: 23)", type: "", description: "QR not scanned" },
            { name: "401 (code: 1)", type: "", description: "Unauthorized" },
            { name: "500 (code: 999)", type: "", description: isMn ? "Дотоод алдаа" : "Internal error" },
          ],
        },
      ]}
    />
  );
}

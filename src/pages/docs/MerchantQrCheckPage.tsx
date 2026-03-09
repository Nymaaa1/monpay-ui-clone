import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\Client;
$request = new http\Client\Request;

$request->setRequestUrl('https://wallet.monpay.mn/rest/branch/qrpurchase/check?uuid=17793258e2ad4163a54d92b8d271c24d');
$request->setRequestMethod('GET');

$body = new http\Message\Body;
$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Authorization' => 'Basic {Basic auth combination of Your branch username and MonPay account id}'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();
                `;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

Request request = new Request.Builder()
  .url("https://wallet.monpay.mn/rest/branch/qrpurchase/check?uuid=17793258e2ad4163a54d92b8d271c24d")
  .method("GET", null)
  .addHeader("Content-Type", "application/json")
  .addHeader("Authorization", "Basic {Basic auth combination of Your branch username and MonPay account id}")
  .build();

Response response = client.newCall(request).execute();
                `;

export default function MerchantQrCheckPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="QR"
      pageTitle="Check Purchase Transaction"
      description={
        isMn
          ? "Хэрэглэгч QR кодоо уншуулан төлбөрөө төлсөний дараа борлуулалтын систем энэ функцыг ашиглан төлөлтийг баталгаажуулна."
          : "After customer made payment by QR code, sales system calls check purchase function to confirm the transaction."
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
          title: isMn ? "Хүсэлт" : "Request",
          rows: [
            { name: "uuid", type: "string", description: isMn ? "“uuid” returned by previous generate QR api call." : "“uuid” returned by previous generate QR api call." },
          ],
        },
        {
          title: isMn ? "Хариу" : "Response",
          rows: [
            { name: "code", type: "integer", description: isMn ? "Үйлдэл амжилттай эсэхийг тодорхойлно" : "Determines if operation was successful" },
            { name: "info", type: "string", description: isMn ? "Тайлбар" : "Description" },
            { name: "result.uuid", type: "string", description: "Check uuid" },
            { name: "result.userVatId", type: "string", description: isMn ? "paid user's ebarimt vat id" : "paid user's ebarimt vat id" },
          ],
        },
        {
          title: isMn ? "Хариуны төрөл" : "Response type",
          rows: [
            { name: "200", type: "0", description: isMn ? "Үйлдэл амжилттай" : "Successful" },
            { name: "400", type: "5", description: isMn ? "Хүсэлт буруу" : "Bad request" },
            { name: "400", type: "23", description: isMn ? "QR not scanned" : "QR not scanned" },
            { name: "401", type: "1", description: "Unauthorized" },
            { name: "500", type: "999", description: isMn ? "Дотоод алдаа" : "Internal error" },
          ],
        },
      ]}
    />
  );
}

import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `
$client = new http\Client;
$request = new http\Client\Request;

$request->setRequestUrl('https://api.monpay.mn/resource/partner/v1/transaction');
$request->setRequestMethod('GET');

$body = new http\Message\Body;
$body->append('<limit>10</limit><offset>0</offset>');
$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/xml',
  'Authorization' => 'Bearer {your token}'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();`;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

Request request = new Request.Builder()
  .url("https://api.monpay.mn/resource/partner/v1/transaction")
  .method("GET", null)
  .addHeader("Content-Type", "application/xml")
  .addHeader("Authorization", "Bearer {your token}")
  .build();

Response response = client.newCall(request).execute();`;

export default function TanCodeTransactionPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="TAN Code"
      pageTitle="Transaction"
      description={
        isMn
          ? "Борлуулалтын систем дээрх Монпэйээр хийгдсэн худалдан авалтын сүүлийн 6 гүйлгээ харуулна."
          : "Shows last 6 transactions which made at current sales system."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "Content-Type", value: "application/xml" },
        { key: "Authorization", value: "Bearer XXXXXXXXXX" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлт" : "Request",
          rows: [
            { name: "limit", type: "string", description: isMn ? "Гүйлгээний тоо" : "Number of transactions" },
            { name: "offset", type: "string", description: isMn ? "Алгасах гүйлгээний тоо" : "Number of to skip transactions" },
          ],
        },
        {
          title: isMn ? "Хариул" : "Response",
          rows: [
            { name: "code", type: "string", description: isMn ? "Үйлдэл амжилттай эсэхийг тодорхойлно" : "Code determines if request was successful or not" },
            { name: "info", type: "string", description: isMn ? "Тайлбар" : "Description" },
            { name: "requestId", type: "string", description: isMn ? "Үйлдлийн дугаар" : "Request ID" },
            { name: "limit", type: "string", description: isMn ? "Гүйлгээний тоо" : "Number of transactions" },
            { name: "offset", type: "string", description: isMn ? "Алгасах гүйлгээний тоо" : "Number of to skip transactions" },
            { name: "list", type: "array", description: isMn ? "Гүйлгээ" : "Transactions" },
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

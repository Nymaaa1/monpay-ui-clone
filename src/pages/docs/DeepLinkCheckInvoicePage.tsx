import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\Client;
$request = new http\Client\Request;

$request->setRequestUrl('https://z-wallet.monpay.mn/v2/api/oauth/invoice/SAMPLE_INVOICE_ID');
$request->setRequestMethod('GET');

$body = new http\Message\Body;
$request->setBody($body);
$request->setOptions(array());
$request->setHeaders(array(
  'Content-Type' => 'application/json',
  'Accept' => 'application/json',
  'Authorization' => 'Bearer {your token}'
));

$client->enqueue($request)->send();

$response = $client->getResponse();
echo $response->getBody();
                `;

const javaCode = `OkHttpClient client = new OkHttpClient().newBuilder().build();

Request request = new Request.Builder()
  .url("https://z-wallet.monpay.mn/v2/api/oauth/invoice/SAMPLE_INVOICE_ID")
  .method("GET", null)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Bearer {your token}")
  .build();

Response response = client.newCall(request).execute();
                `;

export default function DeepLinkCheckInvoicePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="Deep Link"
      pageTitle="Check an Invoice"
      description={
        isMn
          ? "Нэхэмжлэх амжилттай үүссэний дараа энэ функцыг ашиглан Монпэй апликейшныг дуудна."
          : "After generating invoice from Client side, then client should call this function, then MonPay application will be redirected."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "GET" },
        { key: "URL", value: "https://z-wallet.monpay.mn/v2/api/oauth/invoice/{invoiceId}" },
        { key: "Content-Type", value: "application/json" },
        { key: "Accept", value: "application/json" },
        { key: "Authorization", value: "Bearer {token}" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлтийн параметрүүд" : "Request Parameters",
          rows: [
            { name: "invoiceId", type: "path", description: isMn ? "Нэхэмжлэхийн ID" : "Invoice ID" },
            { name: "token", type: "header", description: isMn ? "Өмнө хүлээн авсан токен. Клиентийн эрх эсвэл хэрэглэгчийн токен байна." : "Previously obtained token. Can be client or user token." },
          ],
        },
        {
          title: isMn ? "Хариу" : "Response",
          rows: [
            { name: "access_token", type: "path", description: isMn ? "API руу илгээж дараагийн түвшний функцуудыг дуудах хандалтын токен" : "The token that can be send to API. Next step APIs will be called using this token." },
            { name: "token_type", type: "string", description: isMn ? "Токений төрөл" : "Token type. (Bearer)" },
            { name: "refresh_token", type: "string", description: isMn ? "Суусан апп-ын токен. Энэ токеныг ашиглан дахин шинэ хандалтын токен авах боломжтой. Гэхдээ одоогоор access_token нь хугацаагүй учир энэ параметр хэрэглэгдэхгүй байгаа" : "A token that may be used to obtain a new access token, included by default for installed applications. Refresh tokens are valid until the user revokes access. However, for this patch access_token is permanent so we do not user refresh_token yet." },
            { name: "expires_in", type: "integer", description: isMn ? "Хандалтын токений хүчинтэй байх хугацаа. Гэхдээ одоогоор access_token нь хугацаагүй учир энэ параметр хэрэглэгдэхгүй байгаа" : "The remaining lifetime of the access token. However, for this patch access_token is permanent so we do not user refresh_token yet." }
          ]
        },
        {
          title: isMn ? "Хариултын параметрүүд" : "Response Parameters",
          rows: [
            { name: "code", type: "string", description: isMn ? "Төлөвийн тайлбар код" : "Status description code" },
            { name: "intCode", type: "integer", description: isMn ? "Төлөвийн код" : "Status code" },
            { name: "info", type: "string", description: isMn ? "Төлөвийн мэдээлэл" : "Status information" },
            { name: "result", type: "object", description: isMn ? "Параметр агуулсан үр дүнгийн обьект" : "Result object" },
          ],
        },
        {
          title: isMn ? "result - параметр обьектын тайлбар" : "Result object parameters",
          rows: [
            { name: "id", type: "integer", description: isMn ? "Нэхэмжлэхийн давтагдашгүй id" : "Invoice unique id" },
            { name: "receiver", type: "string", description: isMn ? "Нэхэмжлэхийн төрлөөс хамаарч утга нь өөр өөр байна.\nP2B -> Бүтээгдэхүүн худалдаалсан салбарын нэр\nP2P -> Нэхэмжлэгдсэн дүнг хүлээн авах дансны дугаар\nB2B -> Байгууллагын нэр" : "Receiver value depends on invoiceType.\nP2B -> Branch username that to sell product\nP2P -> Customer accountNo that receive invoiced amount\nB2B -> Organization name" },
            { name: "amount", type: "double", description: isMn ? "Дүн" : "Amount" },
            { name: "userId", type: "integer", description: isMn ? "Төлөгч хэрэглэгчийн id" : "Pay user Id" },
            { name: "miniAppId", type: "integer", description: isMn ? "Мини апп id" : "Mini app id" },
            { name: "createDate", type: "date", description: isMn ? "Нэхэмжлэх үүссэн огноо" : "Invoice creation date" },
            { name: "updateDate", type: "date", description: isMn ? "Нэхэмжлэх засагдсан огноо" : "Invoice updated date" },
            { name: "status", type: "string", description: isMn ? "`NEW`, `PAID`, `FAILED`" : "`NEW`, `PAID`, `FAILED`" },
            { name: "description", type: "string", description: isMn ? "Нэхэмжлэхийн тайлбар" : "Invoice description" },
            { name: "txnId", type: "string", description: isMn ? "Гүйлгээний дугаар" : "Transaction No" },
            { name: "statusInfo", type: "string", description: isMn ? "Хэвлэж болохуйц мэдээлэл" : "Printable info" },

            { name: "redirectUri", type: "string", description: isMn ? "Буцах url хаяг" : "redicrectUri that will make transaction complete, that should be opened on web browser." },
            {
              name: "invoiceType", type: "Enum (P2B, P2P, B2B)", description: isMn ? "P2B -> Хэрэглэгчээс мерчант\nP2P -> Хэрэглэгчээс хэрэглэгч\nB2B -> person to MF & MF to organization" : "P2B -> person to merchant\nP2P -> person to person \nB2B -> person to MF & MF to organization" },
            { name: "bankName (Only B2B connections)", type: "Enum(KHAN, TDB, GOLOMT, \nSTATE,ULAANBAATAR,XAC,CAPITRON,\nARIG,CHINGGIS,BOGD,CREDIT,\nHUGJIL, TURIIN_SAN)", description: isMn ? "Банкны нэр" : "Bank name" },
             { name: "bankAccount (Only B2B connections)", type: "string", description: isMn ? "Банкны дансны дугаар" : "Bank account number" },
              { name: "bankAccountName (Only B2B connections)", type: "string", description: isMn ? "Данс эзэмшигчийн нэр" : "Bank account owner name" },
          ]
        }
      ]}
    />
  );
}

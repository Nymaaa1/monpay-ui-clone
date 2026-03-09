import { useTranslation } from "@/context/LanguageContext";
import ApiDocTemplate from "@/components/ApiDocTemplate";

const phpCode = `$client = new http\Client;
$request = new http\Client\Request;

$request->setRequestUrl('https://wallet.monpay.mn/rest/branch/qrpurchase/generate');
$request->setRequestMethod('POST');

$body = new http\Message\Body;
$body->append('{
  "amount": 1000,
  "displayName": "MobiCom",
  "generateUuid": true,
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
    "amount": 1000,
    "displayName": "MobiCom",
    "generateUuid": true,
    "callbackUrl": "{Your callback url}"
}");

Request request = new Request.Builder()
  .url("https://wallet.monpay.mn/rest/branch/qrpurchase/generate")
  .method("POST", body)
  .addHeader("Content-Type", "application/json")
  .addHeader("Accept", "application/json")
  .addHeader("Authorization", "Basic {Basic auth combination of Your branch username and MonPay account id}")
  .build();

Response response = client.newCall(request).execute();`;

export default function MerchantQrGeneratePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <ApiDocTemplate
      sectionTitle="QR"
      pageTitle="Generate Purchase QR"
      description={
        isMn
          ? "Хэрэглэгчийн Монпэй апликейшн дээрхи QR-ийг QR уншигч төхөөрөмж ашиглан уншуулан авч, Монпэйн backend системрүү “Generate purchase QR” буюу нэхэмжлэх үүсгэх хүсэлтийг хэрэглэгчийн QR-ийн утга болон үнийн дүн гэх нэмэлт параметрүүдийн хамтаар дуудна. Уг хүсэлтийг амжилттай дуудсаны дараа хэрэглэгчийн апп дээр төлөх хуудас автоматаар гарч ирсэнээр хэрэглэгч нэхэмжлэхийг төлөх боломжтой болно."
          : "After scanning MonPay user QR using QR scanner equipment, merchant’s sales system should call “Generate purchase QR” function while providing user’s QR value with other parameters such as transaction amount. After this request has been called, MonPay application will display an invoice to the user automatically so that users can pay."
      }
      codeTabs={[
        { label: "PHP", code: phpCode },
        { label: "JAVA", code: javaCode },
      ]}
      endpointInfo={[
        { key: "Method", value: "POST" },
        { key: "URL", value: "https://wallet.monpay.mn/rest/branch/qrpurchase/generate" },
        { key: "Authorization", value: isMn ? "User: {branchusername}  Password: {account id} branchusername – Танд Мобифинансаас үүсгэж өгсөн мерчант вебсайтаар нэвтэрдэг unique username. AccountId – Таны Монпэй мерчант account ID. Хэрвээ та мэдэхгүй эсвэл мартсан бол Мобифинанс-д хандана уу. 75752255 (1)" : "User: {branchusername}  Password: {account id} branchusername – Your unique username to enter merchant website which is provided from Mobifinance. AccountId – Your MonPay merchant account ID. Ask Mobifinance" },
        { key: "Content-Type", value: "application/json" },
        { key: "Accept", value: "application/json" },
      ]}
      responseTables={[
        {
          title: isMn ? "Хүсэлт" : "Request",
          rows: [
            { name: "amount", type: "double", description: isMn ? "Хэрэглэгчийн данснаас хасах дүн. Тогтмол эсвэл тухай бүрд өөр дүнтэй үүсгэж болно. (Дүн параметер зааж өгвөл тогтмол дүнгээр үүснэ.)" : "Amount to charge user. Can be either fixed amount or varying (by not providing amount parameter)" },
            { name: "generateUuid", type: "boolean", description: isMn ? "True тохируулбал API “uuid” буцаана. Uuid-тай QR кодууд 1 л удаа ашиглагдах ба дуусах хугацаатай байна. Client application тухайн QR кодыг уншуулсан эсэхийг, uuid буцааж байгаа эсэхийг Check API дуудаж шалгана. Хэрвээ тохируулаагүй байвал тухайн QR олон дахин ашигладаж болохоос гадна дуусах хугацаагүй байна. Гэвч client application төлөлтийн статусыг шалгах боломжгүй." : "If set to true then api will return unique “uuid”. QR codes with uuid can be used only once & there’s also expire time. Client application can check whether this QR code is scanned or not by providing “uuid” back by calling check api. If it’s not set then generated QR code can be used multiple times & there’s no expire time. But client applications can’t check sale status." },
            { name: "displayName", type: "string", description: isMn ? "Дэлгэцэд харуулах дүн. (Хэрвээ зааж өгөөгүй бол мерчант username тавигдана)" : "Display name to show (if not provided then merchant username will be used)" },
            { name: "callbackUrl", type: "string", description: isMn ? "Гүйлгээний үр дүнг хүлээн авах Webhook -ийн url. Webhook хүлээн авсаны дараа qr check функц дуудаж шалгана уу" : "Webhook's url to receive transaction results. After receiving the webhook, call the qr check function and check" },
          ],
        },
        {
          title: isMn ? "Хариулт" : "Response",
          rows: [
            { name: "code", type: "integer", description: isMn ? "Үйлдэл амжилттай эсэхийг тодорхойлно" : "Code determines if request was successful or not" },
            { name: "info", type: "string", description: isMn ? "Тайлбар" : "Description" },
            { name: "result.qrcode", type: "string", description: isMn ? "Generated QR code" : "Generated QR code" },
            { name: "result.uuid", type: "string", description: isMn ? "Check uuid" : "Check uuid" },
          ],
        },
        {
          title: isMn ? "Хариуны төрөл" : "Response type",
          rows: [
            { name: "200", type: "0", description: isMn ? "Үйлдэл амжилттай" : "Successful" },
            { name: "400", type: "5", description: isMn ? "Хүсэлт буруу" : "Bad request" },
            { name: "401", type: "1", description: "Unauthorized" },
            { name: "500", type: "999", description: isMn ? "Дотоод алдаа" : "Internal error" },
          ],
        },
      ]}
    />
  );
}

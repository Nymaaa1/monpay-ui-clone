import { useTranslation } from "@/context/LanguageContext";
import seqDiagram from "@/assets/diagrams/seq-diagram-deep-link.png";

export default function DeepLinkPage() {
  const { t, language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="w-full">
      {/* Header with Postman download */}
      {/* <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">{t("docs.deepLink.title")}</h1>
        <a
          href="https://wallet.candy.mn/rest/files/Deeplink.postman_collection.json"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-lg border border-primary px-3 py-2 rounded-lg hover:bg-primary/5 transition"
          style={{ float: "right", marginRight: "5%" }}
        >
          <img
            src="https://miro.medium.com/max/512/1*fVBL9mtLJmHIH6YpU7WvHQ.png"
            alt="postman"
            style={{ width: "40px", height: "40px" }}
          />
          Download Sample Postman collection
        </a>
      </div> */}

      {/* Танилцуулга */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.deepLink.introTitle")}</h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Монпэй Deeplink нь өөрийн вебсайт эсвэл мобайл апп -тай мерчантууд бүтээгдэхүүнээ борлуулахад туслах зорилготой бүтээгдсэн төлбөрийн шийдэл юм. Төлбөр төлөлтийн энэхүү цогц шийдлийг ашиглан нийт Монпэй хэрэглэгчдэд бүтээгдэхүүнээ санал болгох, орлогоо нэмэгдүүлэх мөн хэрэглэгчиддээ нэгэн шинэ төлбөрийн суваг нэмэх боломжийг бид та бүхэнд олгож байна."
            : "MonPay Deep Link is a payment solution designed to help merchants with their own website or mobile app sell their products. Using this comprehensive payment solution, we enable you to offer your products to all MonPay users, increase your revenue, and provide your customers with a new payment channel."}
        </p>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Монпэй Deeplink төлбөрийн хэрэгслийг өөрийн системтэйгээ холбож хэрэглэхийг хүсвэл дараах алхамуудыг хэрэгжүүлэхэд л хангалттай:"
            : "To integrate the MonPay Deep Link payment tool with your system, simply follow these steps:"}
        </p>
        <ol className="list-decimal list-inside space-y-3 text-foreground/80">
          <li>
            {isMn
              ? "Монпэй үйлчилгээнд мерчантаар бүртгүүлнэ. Ингэснээр хэрэглэгчид зориулсан төлбөрийн нэхэмжлэх үүсгэх эрхтэй болно."
              : "Register as a merchant with MonPay. This gives you the right to create payment invoices for users."}{" "}
            <a href="https://merchant.monpay.mn/mn/online-register" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
              https://merchant.monpay.mn/mn/online-register
            </a>
          </li>
          <li>
            {isMn
              ? "Бидэнтэй холбогдож мини апп ID болон OAuth 2.0 (clientID, хэрэглэгчийн нууц үг) нууцлалаа авна."
              : "Contact us to get your app ID and OAuth 2.0 (clientID, secret) credentials."}{" "}
            ({isMn ? "Холбоо барих имэйл хаяг:" : "Contact email:"}{" "}
            <a href="mailto:merchantservice@mobicom.mn" className="text-primary hover:underline">
              merchantservice@mobicom.mn
            </a>)
          </li>
        </ol>
      </section>

      {/* Sequence Diagram */}
      <section className="mb-10">
        <img
          src={seqDiagram}
          alt={isMn ? "Дарааллын диаграм" : "Sequence diagram"}
          className="w-full rounded-lg"
        />
        <p className="text-center text-sm text-muted-foreground mt-3">
          {isMn ? "Дарааллын диаграм" : "Sequence diagram"}
        </p>
      </section>
      <section className="mb-10">
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Монпэй апликейшн дээр нэхэмжлэх үүсгэхийн тулд биднээс авсан нууц үг болон хэрэглэгчийн id дугаараа ашиглан хандалтын токен авах шаардлагатай. Хандалтын токеныг ашиглан нэхэмжлэх үүсгэх хүсэлтийг Монпэй апликейшны серверт илгээж мөн нэхэмжлэхийг шалгаж болно."
            : "Before generating invoice on MonPay, client should obtain access token using client id and client secret provided by Mobifinance . After fetching access token client can go calling further requests. With access token client will send generate invoice request on MonPay backend also can check that invoice."}
        </p>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Нэхэмжлэх үүсгэх хүсэлт дотор буцах uri буюу webhook ийг зааж өгнө. Ингэснээр төлбөр төлөгдсөний дараа Монпэй сервер уг webhook -ыг ашиглан холбогдсон мерчант системд мэдэгдэнэ."
            : "While sending create invoice request Client should send redirect uri (webhook) with structure provided on this document. Hence, after user paid invoice MonPay backend will notify client with that webhook."}
        </p>
        
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Хэрэв хэрэглэгч Монпэй апликейшныг утсандаа суулгаагүй байсан бол App store, Play store дээр байрлах Монпэй татах хуудас руу автоматаар үсэрнэ."
            : "If user did not installed MonPay application beforehand, then user will be redirected to MonPay download page on App store or Play store."}
        </p>
      </section>
    </article>
  );
}

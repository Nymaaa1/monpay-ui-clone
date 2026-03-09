import { useTranslation } from "@/context/LanguageContext";
import miniAppProcess from "@/assets/diagrams/mini-app-process.png";
import miniAppSequence from "@/assets/img/other/seq-diagram-mini-app.png";

export default function MiniAppPage() {
  const { t, language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="w-full">
      {/* Header with Postman download */}
      {/* <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          {t("docs.miniApp.title")}
        </h1>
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
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.miniApp.introTitle")}</h2>
        <p className="text-foreground/80 leading-relaxed mb-4">{t("docs.miniApp.introP1")}</p>
        <p className="text-foreground/80 leading-relaxed mb-4">{t("docs.miniApp.introP2")}</p>
        <ol className="list-decimal list-inside space-y-3 text-foreground/80">
          <li>
            {t("docs.miniApp.step1")}{" "}
            <a href="https://merchant.monpay.mn/mn/online-register" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
              https://merchant.monpay.mn/mn/online-register
            </a>
          </li>
          <li>
            {t("docs.miniApp.step2")} ({t("docs.miniApp.contactEmail")}{" "}
            <a href="mailto:merchantservice@mobicom.mn" className="text-primary hover:underline">
              merchantservice@mobicom.mn
            </a>)
          </li>
        </ol>
      </section>

      {/* Endpoint specifications */}
      <section className="mb-10">
        <p className="text-foreground/80 mb-2">Endpoint specifications:</p>
        <ul className="list-disc list-inside space-y-1 text-foreground/80">
          <li>{t("docs.miniApp.tokenEndpoint")} <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">https://z-wallet.monpay.mn/v2/oauth/token</code></li>
          <li>{t("docs.miniApp.resourceEndpoint")} <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">https://z-wallet.monpay.mn/v2/api/oauth/*</code></li>
        </ul>
      </section>

      {/* Үндсэн ажиллагааны зарчим */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.miniApp.principleTitle")}</h2>
        <p className="text-foreground/80 leading-relaxed mb-6">{t("docs.miniApp.principleDesc")}</p>
        <img
          src={miniAppProcess}
          alt={isMn ? "Мини апп ажиллагааны зарчим" : "Mini App operating principles"}
          className="w-full rounded-lg"
        />
      </section>

      {/* Бэлтгэл ажил */}
      <section className="mb-10">
        <h3 className="text-lg font-semibold text-foreground mb-3">{t("docs.miniApp.preparation")}</h3>
        <ol className="list-inside space-y-3 text-foreground/80">
          <li>
            {isMn ? (
              <>
                Алхам 1.{" "}
                <a
                  href="mailto:merchantservice@mobicom.mn"
                  className="text-primary hover:underline"
                >
                  merchantservice@mobicom.mn
                </a>{" "}
                -рүү хандаж Монпэй апликейшн дээр нэмэгдэх мини апп-ын лого болон веб холбоосыг үүсгүүлнэ. Мөн хэрэглэгчийн ID нууц үгийг мерчантад илгээнэ.
              </>
            ) : (
              <>
                Step 1.{" "}
                <a
                  href="mailto:merchantservice@mobicom.mn"
                  className="text-primary hover:underline"
                >
                  merchantservice@mobicom.mn
                </a>{" "}
                - Mobifinance should create MiniApp with logo and website link of the
                merchant on MonPay application and send client id & client secret keys
                to the merchant.
              </>
            )}
          </li>
          <li>
            {isMn ? "Алхам 2.Мерчант талын хөгжүүлэгч туршилтын Монпэй апп-ыг суулгаж утасны дугаараар нэвтэрч орно." : "Step 2.Merchant’s developer should install test environment android MonPay application from the link which Mobifinance have provided. And login using phone number."}
          </li>
          <li>
            {isMn ?
              "Алхам 3.Монпэй апп дээр ‘’Онлайн үйлчилгээ/Online services’’ цэсийг сонгож ороход мерчантын өөрийн мини апп нэмэгдсэн байна. Мерчант өөрийн апп -ыг сонгон ороход дараах диаграмд харуулсны дагуу Монпэй апп-ын серверээс эхний хүсэлт дуудагдана."
              :
              "Step 3.By clicking ‘’Online services’’ menu on home page of the MonPay application, merchant’s developer can see own miniapp. When clicking merchant’s miniapp icon, first request will be called from MonPay’s backend to merchant’s website with code parameter, shown in the process below."}
          </li>
        </ol>
      </section>
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">{isMn ? "Үйл ажиллагааны диаграм" : "Single request process sequence diagram"}</h2>
        <p className="text-foreground/80 leading-relaxed mb-2">{isMn ? "Ягаанаар бичигдсэн алхамууд нь мерчант талын серверт хөгжүүлэгдэх шаардлагатай." : "Pink colored steps should be developed and implemented by merchant backend."}</p>
        <img
          src={miniAppSequence}
          alt={"Mini App operating principles"}
          className="w-full rounded-lg"
        />
      </section>

    </article >
  );
}

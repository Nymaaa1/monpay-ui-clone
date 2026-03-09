import { useTranslation } from "@/context/LanguageContext";
import seqDiagram from "@/assets/diagrams/seq-diagram-merchant-qr.png";

export default function MerchantQrPage() {
  const { t, language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">{t("docs.merchantQr.title")}</h1>
      </div>

      {/* Танилцуулга */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.merchantQr.introTitle")}</h2>
        <p className="text-foreground/80 leading-relaxed mb-6">
          {isMn
            ? "QR API нь Кассын системийн дэлгэц эсвэл веб сайтын төлбөр төлөлтийн хэсэгт QR код үүсгэн харуулж хэрэглэгчийг Монпэй апликейшнаар төлбөрөө төлөх боломжийг олгоно."
            : "QR API allows you to generate and display a QR code on the POS system display or website payment section, enabling users to pay with their MonPay application."}
        </p>
        <img
          src={seqDiagram}
          alt={isMn ? "Дарааллын диаграм" : "Sequence diagram"}
          className="w-full rounded-lg"
        />
        <p className="text-center text-sm text-muted-foreground mt-3">
          {isMn ? "Дарааллын диаграм" : "Sequence diagram"}
        </p>
      </section>
    </article>
  );
}

import { useTranslation } from "@/context/LanguageContext";
import seqDiagram from "@/assets/diagrams/seq-diagram-user-qr.png";

export default function UserQrPage() {
  const { t, language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">{t("docs.userQr.title")}</h1>
      </div>

      {/* Танилцуулга */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">{t("docs.userQr.introTitle")}</h2>
        <p className="text-foreground/80 leading-relaxed mb-6">
          {isMn
            ? "Customer presented QR нь ПОС машины QR уншигч төхөөрөмж ашиглан хэрэглэгчийн Монпэй апликейшн дээр үүсгэсэн QR-г уншуулан хэрэглэгчийн апликейшн руу нэхэмжлэх илгээх байдлаар шууд төлөх боломжтой шийдэл юм."
            : "Customer presented QR is a solution that allows direct payment by scanning the QR code generated on the user's MonPay application using a POS machine's QR reader, sending an invoice to the user's application."}
        </p>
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
    </article>
  );
}

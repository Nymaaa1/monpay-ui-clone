import { useTranslation } from "@/context/LanguageContext";
import seqDiagram from "@/assets/diagrams/seq-diagram-tan-code.png";

export default function TanCodePage() {
  const { t, language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">{t("docs.tanCode.title")}</h1>
      </div>

      <section className="mb-10">
        <p className="text-foreground/80 leading-relaxed mb-6">
          {isMn
            ? "Хэрэглэгчийн гар утасны дугаарт TAN код илгээж, мессэжээр очсон кодыг оруулж баталгаажуулснаар төлбөр хүлээн авах шийдэл юм."
            : "A payment solution that sends a TAN code to the user's mobile phone number, and payment is received after the user enters and verifies the code received via SMS."}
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

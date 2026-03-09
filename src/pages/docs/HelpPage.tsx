import { useTranslation } from "@/context/LanguageContext";

export default function HelpPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="w-full max-w-[900px]">
      {/* Title */}
      <h1 className="text-3xl font-bold text-foreground mb-8">
        {isMn ? "Тусламж" : "Help"}
      </h1>

      {/* Paragraph 1 */}
      <p className="text-foreground/80 leading-relaxed mb-6">
        {isMn
          ? "Та хөгжүүлэлтээ хийж дуусгаад production руу гаргахаас өмнө мерчантын гэрээ байгуулах шаардлагатай ба "
          : "Before going to production, you need to sign a merchant agreement. You can submit your request at "}
        <a
          href="https://merchant.monpay.mn/mn/online-register"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          https://merchant.monpay.mn/mn/online-register
        </a>
        {isMn ? " хаягаар хандаж хүсэлтээ илгээх боломжтой." : "."}
      </p>

      {/* Paragraph 2 */}
      <p className="text-foreground/80 leading-relaxed mb-6">
        {isMn
          ? "Хэрвээ танд хөгжүүлэлтээ хийж байх явцад ямар нэгэн дэмжлэг, асуух зүйлс гарвал "
          : "If you need any support or have questions during development, please send an email to "}
        <a
          href="mailto:merchantservice@mobicom.mn"
          className="text-primary hover:underline"
        >
          merchantservice@mobicom.mn
        </a>
        {isMn
          ? ' хаяг руу subject хэсэгт нь "Developer support" гэж бичин имэйл бичээрэй. Тодруулах зүйлсээ имэйлдээ аль болох тодорхой бичиж, шаардлагатай зураг, мэдээллийг хавсаргаж холбоо барих утасны дугаараа ирүүлснээр бид танд дэмжлэг үзүүлэхэд илүү хялбар болох юм.'
          : ' with "Developer support" in the subject line. Please describe your questions as clearly as possible in the email, attach any necessary images and information, and include your contact phone number to make it easier for us to assist you.'}
      </p>

      {/* Paragraph 3 */}
      <p className="text-foreground/80 leading-relaxed">
        {isMn
          ? "Харин та бизнесийн хамтын ажиллагаа, маркетинг, урамшуулал зарлах зэргээр хамтрах саналтай бол "
          : "If you have proposals for business cooperation, marketing, or promotions, please send your proposal to "}
        <a
          href="mailto:merchantservice@mobicom.mn"
          className="text-primary hover:underline"
        >
          merchantservice@mobicom.mn
        </a>
        {isMn
          ? ' хаяг руу subject хэсэгт нь "Marketing support" гэж бичин саналаа илгээгээрэй.'
          : ' with "Marketing support" in the subject line.'}
      </p>
    </article>
  );
}

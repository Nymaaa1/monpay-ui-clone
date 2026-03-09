import { useTranslation } from "@/context/LanguageContext";

import uxTextMn from "@/assets/img/other/ux-advice-text-mn.jpg";
import uxTextEn from "@/assets/img/other/ux-advice-text-en.jpg";
import uxThumbMn from "@/assets/img/other/ux-advice-thumb-mn.png";
import uxThumbEn from "@/assets/img/other/ux-advice-thumb-en.png";
import uxNavMn from "@/assets/img/other/ux-advice-nav-mn.png";
import uxNavEn from "@/assets/img/other/ux-advice-nav-en.png";
import uxMiniAppMn from "@/assets/img/other/ux-advice-mini-app-mn.png";
import uxMiniAppEn from "@/assets/img/other/ux-advice-mini-app-en.png";

export default function UxGuidePage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  const uxText = isMn ? uxTextMn : uxTextEn;
  const uxThumb = isMn ? uxThumbMn : uxThumbEn;
  const uxNav = isMn ? uxNavMn : uxNavEn;
  const uxMiniApp = isMn ? uxMiniAppMn : uxMiniAppEn;

  return (
    <article className="w-full max-w-[900px]">
      {/* Title */}
      <h1 className="text-3xl font-bold text-foreground mb-8">
        {isMn ? "UX зөвлөгөө" : "UX Advice"}
      </h1>

      {/* Intro */}
      <p className="text-foreground/80 leading-relaxed mb-10">
        {isMn
          ? "Монпэй апликейшн дээр та Мини апп хэлбэрээр үйлчилгээгээ байршуулах бол дараах UX дизайны зөвлөмж, TIPS-тэй танилцаарай."
          : "If you are deploying your service as a Mini App on the MonPay application, please review the following UX design recommendations and tips."}
      </p>

      {/* Section 1 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn
            ? "1. User-friendly энгийн, ойлгоход хялбар байх"
            : "1. Be user-friendly, simple, and easy to understand"}
        </h2>
        <p className="text-foreground/80 leading-relaxed">
          {isMn
            ? "Хэрэглэгч таны веб дотор байхдаа бодох шаардлагагүйгээр хүссэн үйлчилгээгээ хурдан авч чадаж байвал таны вебийн UX/UI дизайн сайн хийгдсэн байна гэсэн үг юм."
            : "If a user can quickly get the service they want without having to think while on your site, it means your web UX/UI design is well done."}
        </p>
      </section>

      {/* Section 2 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn
            ? "2. Зөвхөн чухал мэдээллийг тодруулж харуулах"
            : "2. Highlight only important information"}
        </h2>
        <p className="text-foreground/80 leading-relaxed">
          {isMn
            ? "Гар утасны дэлгэцийн хэмжээ харьцангуй жижиг учраас хэрэглэгчийг төөрөгдүүлэх, толгойг нь ажиллуулах олон элемент, олон өнгө ашиглах хэрэггүй. Онц шаардлагагүй элементүүдийг хасах нь хэрэглэгч ойлгоход илүү хялбар болгоно."
            : "Since mobile screen sizes are relatively small, avoid using too many elements and colors that confuse users. Removing unnecessary elements makes it easier for users to understand."}
        </p>
      </section>

      {/* Section 3 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "3. Текстээ уншигдахуйц байлгах" : "3. Keep your text readable"}
        </h2>

        <p className="text-foreground/80 leading-relaxed mb-2">Tips:</p>
        <ul className="list-disc list-inside text-foreground/80 leading-relaxed space-y-2 mb-4 ml-4">
          <li>
            {isMn
              ? "Үсгийн фонтын хэмжээ 16 pixels (11 points) – с бага байвал уншихад хүндрэлтэй байдаг."
              : "Font size below 16 pixels (11 points) is difficult to read."}
          </li>
          <li>
            {isMn ? "Ялгарал – Цагаан суурь дээр:" : "Contrast – On white background:"}
            <ul className="list-[circle] list-inside ml-6 mt-2 space-y-1">
              <li>
                {isMn
                  ? "Гол текстийг 87% нэвтрэлттэй хар өнгөөр (#000000)"
                  : "Main text at 87% opacity black (#000000)"}
              </li>
              <li>
                {isMn ? "Дэд текстийг 60%" : "Secondary text at 60%"}
              </li>
              <li>
                {isMn
                  ? "Идэвхигүй, чухал бус тесктийг 38% нэвтрэлттэй байлгах нь тохиромжтой."
                  : "Inactive, non-essential text at 38% opacity is recommended."}
              </li>
            </ul>
          </li>
        </ul>

        <img
          src={uxText}
          alt={isMn ? "Текст уншигдахуйц байдал" : "Text readability"}
          className="w-full max-w-[600px] mx-auto rounded-lg my-6"
        />

        <p className="text-sm text-muted-foreground mb-4">
          Source:{" "}
          <a
            href="https://material.io/design/color/text-legibility.html#legibility-standards"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            https://material.io/design/color/text-legibility.html
          </a>
        </p>

        <ul className="list-disc list-inside text-foreground/80 leading-relaxed space-y-2 ml-4">
          <li>
            {isMn
              ? "1 мөрөнд 30 – 40 characters байх нь тохиромжтой."
              : "30–40 characters per line is recommended."}
          </li>
          <li>
            {isMn
              ? "Хурууны өндөг утасны дэлгэц дээр дарагддаг хэмжээ дунджаар 10-14мм, хурууны үзүүр 8-10мм байдаг тул button-аа багадаа 10x10мм хэмжээтэй хийх нь тохиромжтой."
              : "The average touch area on mobile is 10–14mm for fingertip and 8–10mm for finger tip, so buttons should be at least 10x10mm."}
          </li>
          <li>
            {isMn
              ? "Хэрэглэгчид утсаа нэг гартаа барьж, эрхий хуруугаараа ихэвчлэн ашигладаг учраас The Rule of Thumb-г баримтлах хэрэгтэй."
              : "Users typically hold their phone in one hand and use their thumb, so follow The Rule of Thumb."}
          </li>
        </ul>

        <img
          src={uxThumb}
          alt={isMn ? "Rule of Thumb зөвлөмж" : "Rule of Thumb advice"}
          className="w-full max-w-[500px] mx-auto rounded-lg my-6"
        />
      </section>

      {/* Section 4 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "4. Хэрэглэгчийг хөтлөх, чиглүүлэх" : "4. Guide and direct users"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Хэрэглэгч гол зүйлээ тайлбар шаардахгүйгээр олох боломжтой байх. Өөрөөр хэлбэл зөнгөөрөө дагаж, мэдрэмжээрээ дараа дараагийн үйлдлүүдээ хийж байх нь хэрэглэгчид бүрэн удирдлага байгаа мэдрэмж төрүүлдэг."
            : "Users should be able to find what they need without explanation. In other words, following their instincts and performing actions intuitively gives users a sense of full control."}
        </p>

        <p className="text-foreground/80 leading-relaxed mb-2">Tips:</p>
        <ul className="list-disc list-inside text-foreground/80 leading-relaxed space-y-2 ml-4">
          <li>
            {isMn
              ? "Утасны дугаар, РД зэрэг тогтсон форматтай байдаг зүйлсийг уг форматынх нь дагуу field бэлдэж өгөх. Input-дээ тохирсон keyboard гаргаж харуулах хэрэгтэй."
              : "For items with fixed formats like phone numbers and registration numbers, prepare fields according to their format. Show the appropriate keyboard for each input."}
          </li>
          <li>
            {isMn
              ? "Хэрэглэгчийн хийх үйлдлийг аль болох багасгах. Хэрэглэгчийн өмнө нь оруулсан мэдээллийг нь хадгалж авах, дараагийн удаа авто бөглөгдсөн байхаар шийдэж өгөх нь зүйтэй."
              : "Minimize user actions. Save previously entered information and auto-fill it next time."}
          </li>
          <li>
            {isMn
              ? "Хэрэглэгчээр олон талбар бөглүүлэх шаардлага гарвал 1 хуудсанд бүгдийг нь бус, хуудаст хуваан бөглүүлэх нь тохиромжтой."
              : "If users need to fill many fields, split them across pages rather than putting everything on one page."}
          </li>
          <li>
            {isMn
              ? "Хэрэглэгчийн оруулсан мэдээллийг боломжтой бол тухай бүрт нь динамикаар шалгаж зөв эсэхийг нь харуулж байх нь бөглөж бөглөж дуусаад алдаатай мэдээлэл оруулсан гэдгээ мэдэхээс илүү дээр байдаг."
              : "Dynamically validate user input in real-time rather than showing errors only after form submission."}
          </li>
        </ul>
      </section>

      {/* Section 5 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "5. Форматаа барих" : "5. Maintain consistent formatting"}
        </h2>
        <p className="text-foreground/80 leading-relaxed">
          {isMn
            ? "Текст, хэмжээ, өнгөний код зэргээ үргэлж нэг форматын дагуу байлгах хэрэгтэй."
            : "Always keep text, sizes, and color codes in a consistent format."}
        </p>
      </section>

      {/* Section 6 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn
            ? "6. Үйлдлийн системийн онцлогт тааруулж хийх"
            : "6. Adapt to the operating system"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Хэрэглэгчийн гар утасны үйлдлийн системийн онцлогт таарсан байх. Өөрөөр хэлбэл, хэрэглэгч таны веб дотор байхдаа аль хэдийн танил, дотно мэдрэмж авч байвал сайн. Тэгэхээр, үйлдлийн системийнх нь native components (input fields, checkboxes, switches)-г ашиглаж хийгээрэй."
            : "Match the user's mobile operating system characteristics. Users should feel familiar and comfortable on your site. Use the OS's native components (input fields, checkboxes, switches)."}
        </p>

        <p className="text-foreground/80 leading-relaxed mb-2">Tips:</p>
        <ul className="list-disc list-inside text-foreground/80 leading-relaxed space-y-2 ml-4">
          <li>
            Android OS design guidelines:{" "}
            <a
              href="https://developer.android.com/design"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              https://developer.android.com/design
            </a>
          </li>
          <li>
            iOS design guidelines:{" "}
            <a
              href="https://developer.apple.com/design/human-interface-guidelines/ios/overview/themes/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              https://developer.apple.com/design/human-interface-guidelines/
            </a>
          </li>
        </ul>
      </section>

      {/* Section 7 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "7. Navigation tabs" : "7. Navigation tabs"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? "Хэрэглэгчийг төөрүүлэхгүй байж, хаана байгаагаа төвөггүй харах боломжийг олгох нь маш чухал."
            : "It's very important not to confuse users and let them easily see where they are."}
        </p>
        <img
          src={uxNav}
          alt={isMn ? "Navigation tabs зөвлөмж" : "Navigation tabs advice"}
          className="w-full max-w-[600px] mx-auto rounded-lg my-4"
        />
      </section>

      {/* Section 8 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn
            ? "8. Алдааны мэдээллээ шийдэлтэй нь харуулах"
            : "8. Show error messages with solutions"}
        </h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          {isMn
            ? 'Мэдээж алдаа гарахгүй байна гэж байхгүй. Харин алдаа гарах үед хэрэглэгчид "Алдаа яагаад гарсан", "Яаж засаж болох"-ыг харуулах хэрэгтэй.'
            : 'Of course errors will happen. When they do, show users "Why the error occurred" and "How to fix it".'}
        </p>
        <img
          src={uxMiniApp}
          alt={isMn ? "Алдааны мэдээлэл" : "Error messages"}
          className="w-full max-w-[600px] mx-auto rounded-lg my-4"
        />
      </section>

      {/* Section 9 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn
            ? "9. Шилжилтүүдийг animation-тай хийх нь тохиромжтой"
            : "9. Use animations for transitions"}
        </h2>
        <p className="text-foreground/80 leading-relaxed">
          {isMn
            ? "Хэрэглэгч хаана дарахад хаашаа үсэрч байгаагаа илүү ойлгох, дараагийн удаа дахиж ашиглахдаа хаанаас эхлүүлэхээ мэдсэн байх болно."
            : "Users will better understand where they navigate when tapping, and will know where to start next time."}
        </p>
      </section>

      {/* Section 10 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn
            ? "10. Loading хэсгийг 2 секундээс бага байлгахыг хичээ"
            : "10. Try to keep loading under 2 seconds"}
        </h2>
        <p className="text-foreground/80 leading-relaxed">
          {isMn
            ? "Хэрэглэгчийн тэвчээр хязгаартай. Loading хэсгийг аль болох хурдан байлгах нь хэрэглэгчийн сэтгэл ханамжийг нэмэгдүүлнэ."
            : "User patience is limited. Keeping loading times as fast as possible increases user satisfaction."}
        </p>
      </section>
    </article>
  );
}

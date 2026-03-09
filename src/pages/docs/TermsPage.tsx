import { useTranslation } from "@/context/LanguageContext";

export default function TermsPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="w-full max-w-[900px]">
      {/* Title */}
      <h1 className="text-3xl font-bold text-foreground mb-8">
        {isMn ? "Үйлчилгээний нөхцөл" : "Terms of Service"}
      </h1>

      {/* Intro */}
      <p className="text-foreground/80 leading-relaxed mb-10">
        {isMn
          ? "Энэхүү үйлчилгээний нөхцөл нь Developers.monpay.mn буюу Монпэй OPEN API платформ ашиглан холболт хийх үед талуудын хооронд үүсэх Монпэй үйлчилгээний хамтын ажиллагаа, төлбөр тооцооны харилцааг зохицуулна."
          : "These terms of service regulate the cooperation and payment relations between parties when connecting through the Developers.monpay.mn or MonPay OPEN API platform."}
      </p>

      {/* Section 1 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "НЭГ. ЕРӨНХИЙ ЗҮЙЛ" : "ONE. GENERAL PROVISIONS"}
        </h2>

        <div className="text-foreground/80 leading-relaxed space-y-4">
          <p>
            {isMn
              ? '1.1 Монпэй OPEN API платформын хэрэглэгч нь энэхүү үйлчилгээний нөхцөлтэй танилцаж хүлээн зөвшөөрсний үндсэн дээр Монпэй OPEN API платформыг ашиглах боломжтой болно. Монпэй OPEN API платформын хэрэглэгч нь "Цахим мөнгө хүлээн авагчийн гэрээ"-г Мобифинанс-тай байгуулснаар API холболт хийсэн үйлчилгээ бүрэн төгөлдөр хэрэгжинэ.'
              : "1.1 Users of the MonPay OPEN API platform can use the platform after reviewing and accepting these terms of service. The API connection service becomes fully effective when the user enters into an \"Electronic Money Recipient Agreement\" with Mobifinance."}
          </p>
          <p>
            {isMn
              ? "1.2 Энэхүү үйлчилгээний нөхцөлд хэрэглэсэн дараах нэр томъёог дор дурьдсан утгаар ойлгоно. Үүнд:"
              : "1.2 The following terms used in these terms of service shall have the meanings described below:"}
          </p>

          <ul className="list-disc list-inside space-y-3 ml-4">
            <li>
              {isMn
                ? '1.2.1 "Монпэй үйлчилгээ" гэж Монпэй цахим мөнгөний дансаар төлбөр тооцоо гүйцэтгэх боломж бүхий цахим мөнгөний үйлчилгээг;'
                : '1.2.1 "MonPay service" means the electronic money service that enables payment transactions through MonPay electronic money accounts;'}
            </li>
            <li>
              {isMn
                ? '1.2.2 "Цахим мөнгө" гэж Монгол Улсын мөнгөн тэмдэгт-төгрөгтэй адил үнэ цэнэ бүхий бэлэн бус төлбөрийн хэрэгслийг;'
                : '1.2.2 "Electronic money" means a non-cash payment instrument with the same value as the Mongolian currency - Tugrik;'}
            </li>
            <li>
              {isMn
                ? '1.2.3 "Цахим мөнгө хүлээн авагч-мерчант" гэж бүтээгдэхүүн, үйлчилгээний төлбөрөө Монпэй дансаараа хүлээн авах иргэн, хуулийн этгээдийг;'
                : '1.2.3 "Electronic money recipient-merchant" means an individual or legal entity that receives payment for products and services through their MonPay account;'}
            </li>
            <li>
              {isMn
                ? '1.2.4 "Хэрэглэгч" гэж цахим мөнгөний Монпэй данс эзэмшиж, уг дансаараа цахим мөнгөний үйлчилгээ авч буй иргэн, хуулийн этгээдийг;'
                : '1.2.4 "User" means an individual or legal entity that owns a MonPay electronic money account and uses electronic money services through that account;'}
            </li>
            <li>
              {isMn
                ? '1.2.5 "Мерчантын Монпэй данс" гэж Монпэй дансаар хийгдсэн төлбөрийг цуглуулах зорилгоор Монпэй системд Цахим мөнгө хүлээн авагчийн нэрээр нээсэн цахим мөнгөний дансыг;'
                : '1.2.5 "Merchant MonPay account" means an electronic money account opened in the MonPay system in the name of the electronic money recipient for the purpose of collecting payments;'}
            </li>
            <li>
              {isMn
                ? '1.2.6 "Монпэй апликейшн" гэж цахим мөнгөө удирдаж, бүх төрлийн төлбөр тооцоо, шилжүүлгийг хялбар аргаар гүйцэтгэх боломжтой, хэрэглэгчдэд зориулагдсан апликейшныг;'
                : '1.2.6 "MonPay application" means the application designed for users to manage their electronic money and easily perform all types of payments and transfers;'}
            </li>
            <li>
              {isMn
                ? '1.2.7 "Мини апликейшн" гэж мерчантууд өөрийн вэбсайт болон апликейшнаа Монпэй апликейшнд оруулах замаар хэрэглэгчдэд бүтээгдэхүүн, үйлчилгээгээ санал болгох, борлуулах боломжтой нээлттэй платформыг;'
                : '1.2.7 "Mini application" means an open platform where merchants can offer and sell their products and services to users by integrating their websites and applications into the MonPay application;'}
            </li>
          </ul>
        </div>
      </section>

      {/* Section 2 */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-primary mb-4">
          {isMn ? "ХОЁР. ТАЛУУДЫН ХАРИУЦЛАГА" : "TWO. RESPONSIBILITIES OF THE PARTIES"}
        </h2>

        <div className="text-foreground/80 leading-relaxed space-y-4">
          <p>
            {isMn
              ? "Монпэй OPEN API платформ нь Мобифинансын өмч бөгөөд API ашиглан холболт хийхээс бусад зорилгоор ашиглахыг хориглоно."
              : "The MonPay OPEN API platform is the property of Mobifinance and its use for purposes other than API connection is prohibited."}
          </p>
          <p>
            {isMn
              ? "Талууд нь API холболтын явцад олж авсан мэдээлэл, системийн холболт, үйл ажиллагаатай холбоотой бусад мэдээллийг аливаа байдлаар задруулах, интернет, олон нийтийн сүлжээнд тавихыг хориглоно."
              : "Parties are prohibited from disclosing information obtained during API connection, system connection, and other related information in any manner, including on the internet and social networks."}
          </p>

          <ul className="list-disc list-inside space-y-3 ml-4">
            <li>
              {isMn
                ? "2.1 Мерчантын үйлчилгээ үзүүлдэг төхөөрөмж, програм хангамж хэвийн бус ажилласан, төхөөрөмж эвдэрсэн, унтарсан, сүлжээнээс гадуур гарсан, эрх нь хаагдсан зэрэг Мобифинансаас үл хамаарах шалтгааны улмаас гүйлгээ амжилтгүй болсон тохиолдолд гарах хохирлыг мерчант өөрөө хариуцна."
                : "2.1 The merchant shall be responsible for damages caused by unsuccessful transactions due to reasons beyond Mobifinance's control, such as abnormal operation of merchant service equipment, software malfunction, equipment damage, shutdown, being out of network, or access being blocked."}
            </li>
            <li>
              {isMn
                ? "2.2 Мерчантын бизнес, явуулж байгаа үйлдвэрлэл, үйлчилгээ, борлуулсан бараа бүтээгдэхүүнтэй холбоотойгоор хэрэглэгчийн үүсгэсэн аливаа маргааныг өөрөө хариуцна."
                : "2.2 The merchant shall be responsible for any disputes raised by users regarding the merchant's business, manufacturing, services, and sold products."}
            </li>
            <li>
              {isMn
                ? "2.3 Мерчант нь API холболтын явцад хөгжүүлэлтийн зардал болон хэвийн найдвартай ажиллагааг шалгах тестийн зардлыг хариуцна."
                : "2.3 The merchant shall bear the development costs and testing costs for checking normal reliable operation during API connection."}
            </li>
            <li>
              {isMn
                ? "2.4 Садар самуун сурталчилсан, арьс өнгөөр ялгаварласан, шашин болон улс төрийн утга агуулга бүхий бүтээгдэхүүн үйлчилгээг санал болгох, үзүүлэхийг хориглоно."
                : "2.4 It is prohibited to offer or provide products and services that promote obscenity, racial discrimination, or contain religious and political content."}
            </li>
            <li>
              {isMn
                ? "2.5 Талууд 7(долоо) хоногийн 24(хорин дөрвөн) цагийн горимд өөр өөрийн системийн хэвийн, найдвартай, тасралтгүй, аюулгүй үйл ажиллагааг бүрэн хангаж ажиллана. Ийнхүү ажиллагаагүйгээс үүссэн хохирлыг буруутай тал бүрэн хариуцна."
                : "2.5 The Parties shall ensure the normal, reliable, uninterrupted and safe operation of their respective systems 24 hours a day, 7 days a week. The defaulting party shall be fully responsible for the damage caused by such failure."}
            </li>
          </ul>
        </div>
      </section>
    </article>
  );
}

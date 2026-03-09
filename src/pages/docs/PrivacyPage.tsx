import { useTranslation } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { language } = useTranslation();
  const isMn = language === "mn";

  const items = isMn
    ? [
        "1. Мобифинанс нь хамтрагч байгууллагаас авсан мэдээлэл, түүний эрхэлдэг бүтээгдэхүүн үйлчилгээ, орлого зарлагын мэдээллийг найдвартай нууцлан хадгалж ямарваа шалтгаанаар гуравдагч талд мэдээллийг өгөхгүй байх үүрэг хүлээнэ.",
        "2. Хамтрагч байгууллага хэрэглэгчийн утасны дугаар, нэр, цахим хаяг гэх мэт мэдээллийг аюулгүй байдлын стандартын дагуу нууцлан хадгалж хэрэглэгчийн зөшөөрөлгүйгээр нийтэд задруулах болон бусдад дамжуулахыг хориглоно.",
        "3. Хамтрагч байгууллага нь API-г ашиглан өөрийн системээ хөгжүүлэхдээ энэхүү бодлогын зүйл заалт болон API зааварт заагдсан шаардлагыг баримтлан ажиллана.",
        "4. Хамтрагч байгууллага өөрийн системийн аюулгүй байдал нууцлал хамгааллыг өөрөө бүрэн хариуцаж үйл ажиллагааныхаа найдвартай байдлыг ханган ажиллана.",
        "5. API ашиглан явуулах үйл ажиллагаа нь Монгол улсад мөрдөгдөж байгаа хууль тогтоомжид нийцсэн, улс орон, олон нийтэд хор хохирол учруулахааргүй байх ёстой.",
        "6. Өөрийн гэрээнд хүлээсэн үүргээ биелүүлээгүй болон хуулиар зөвшөөрөгдөөгүй үйл ажиллагаа явуулж байгаа нь тогтоогдсон хамтрагчийн үйлчилгээг нэн даруй таслан зогсоох эрх нь Мобифинансад байна.",
        "7. Аливаа хууль бус үйл ажиллагаа явуулснаас гарсан хохирлыг тухайн хамтрагч байгууллага өөрөө бүрэн хариуцна.",
        "8. Хамтрагч болж манай байгууллагатай холбогдон API ашигласны төлөө Мобифинансаас танай байгууллагын үйл ажиллагаа, борлуулалтад шууд ахицтай өөрчлөлт оруулах үүрэг хүлээхгүй.",
        "9. Энэхүү бодлогын зүйл заалтуудыг Мобифинанс нь шаардлага гарсан тухай бүрт шинэчлэх өөрчлөх бүрэн эрхтэй байх ба хамтрагч байгууллагад урьдчилан мэдэгдэх үүрэг хүлээхгүй.",
      ]
    : [
        "1. Mobifinance undertakes to securely store information received from partner organizations, their products and services, and income/expenditure information, and not to provide information to third parties for any reason.",
        "2. Partner organizations are prohibited from storing user phone numbers, names, email addresses and similar information in violation of security standards, and from disclosing or transferring such information to others without user consent.",
        "3. When developing their systems using the API, partner organizations shall comply with the provisions of this policy and the requirements specified in the API guide.",
        "4. Partner organizations shall be fully responsible for the security, confidentiality and protection of their own systems and ensure the reliability of their operations.",
        "5. Activities conducted using the API must comply with the laws and regulations in force in Mongolia and must not cause harm to the country or the public.",
        "6. Mobifinance has the right to immediately suspend the service of a partner found to have failed to fulfill its contractual obligations or conducting activities not permitted by law.",
        "7. The partner organization shall be fully responsible for any damages resulting from conducting illegal activities.",
        "8. Mobifinance does not undertake to directly improve the operations and sales of your organization for using the API as a partner.",
        "9. Mobifinance has the full right to update and change the provisions of this policy as needed, without prior notice to partner organizations.",
      ];

  return (
    <article className="w-full max-w-[900px]">
      {/* Title */}
      <h1 className="text-3xl font-bold text-foreground mb-8">
        {isMn ? "Нууцлал, аюулгүй байдлын бодлого" : "Privacy and Security Policy"}
      </h1>

      {/* Numbered items */}
      <div className="space-y-6">
        {items.map((item, i) => (
          <p key={i} className="text-foreground/80 leading-relaxed">
            {item}
          </p>
        ))}
      </div>
    </article>
  );
}

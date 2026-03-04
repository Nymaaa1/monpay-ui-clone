import { useTranslation } from "@/context/LanguageContext";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CodeBlock({ title, code }: { title: string; code: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-b-2xl overflow-hidden border border-t-0 border-border mb-4">
      {title ? (
        <div className="flex items-center justify-between bg-monpay-dark px-5 py-2.5">
          <span className="text-xs font-mono text-white/50">{title}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/80 transition-colors duration-200"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? t("docs.miniApp.copySuccess") : t("docs.miniApp.copy")}
          </button>
        </div>
      ) : (
        <div className="flex justify-end bg-monpay-dark px-5 py-1.5">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/80 transition-colors duration-200"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? t("docs.miniApp.copySuccess") : t("docs.miniApp.copy")}
          </button>
        </div>
      )}
      <pre className="bg-[hsl(230,25%,8%)] text-secondary text-sm p-5 overflow-x-auto font-mono leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

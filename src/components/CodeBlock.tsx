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
    <div className="rounded-lg overflow-hidden border border-border mb-4">
      {title ? (
        <div className="flex items-center justify-between bg-[hsl(230,25%,12%)] px-4 py-2">
          <span className="text-xs font-mono text-white/60">{title}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? t("docs.miniApp.copySuccess") : t("docs.miniApp.copy")}
          </button>
        </div>
      ) : (
        <div className="flex justify-end bg-[hsl(230,25%,12%)] px-4 py-1">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? t("docs.miniApp.copySuccess") : t("docs.miniApp.copy")}
          </button>
        </div>
      )}
      <pre className="bg-[hsl(230,25%,8%)] text-[hsl(187,94%,75%)] text-sm p-4 overflow-x-auto font-mono leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

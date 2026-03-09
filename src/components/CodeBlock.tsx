import { useTranslation } from "@/context/LanguageContext";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

// ─── CodeBlock ────────────────────────────────────────────────────────────────

export function CodeBlock({ title, code }: { title: string; code: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-b-2xl overflow-hidden border border-t-0 border-border mb-4 w-full">
      {/* Header bar */}
      <div className="flex items-center justify-between bg-monpay-dark px-3 sm:px-5 py-2 sm:py-2.5 gap-2">
        {title ? (
          <span className="text-xs font-mono text-white/50 truncate min-w-0">{title}</span>
        ) : (
          <span />
        )}

        {/* Copy button – always visible, touch-friendly on mobile */}
        <button
          onClick={handleCopy}
          aria-label={copied ? t("docs.miniApp.copySuccess") : t("docs.miniApp.copy")}
          className="
            flex-shrink-0
            flex items-center gap-1.5
            text-xs text-white/40 hover:text-white/80
            active:scale-95
            transition-all duration-200
            min-h-[32px] px-1.5 rounded
            touch-manipulation
          "
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-green-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          {/* Hide label on very small screens */}
          <span className="hidden xs:inline sm:inline">
            {copied ? t("docs.miniApp.copySuccess") : t("docs.miniApp.copy")}
          </span>
        </button>
      </div>

      {/* Code area */}
      <pre
        className="
    bg-[hsl(230,25%,8%)] text-secondary
    text-[11px] sm:text-sm
    p-3 sm:p-5
    font-mono leading-relaxed
    scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10
  "
      >
        <code className="break-all whitespace-pre-wrap">{code}</code>
      </pre>
    </div>
  );
}

import { useTranslation } from "@/context/LanguageContext";
import { useState } from "react";
import { CodeBlock } from "@/components/CodeBlock";

interface CodeTab {
  label: string;
  code: string;
}

interface KeyValueRow {
  key: string;
  value: string;
}

interface ParamRow {
  name: string;
  type: string;
  description: string;
}

interface ApiDocTemplateProps {
  sectionTitle: string;
  pageTitle: string;
  description: string;
  codeTabs: CodeTab[];
  endpointInfo: KeyValueRow[];
  responseTables?: {
    title?: string;
    rows: ParamRow[];
  }[];
  children?: React.ReactNode;
}

export default function ApiDocTemplate({
  sectionTitle,
  pageTitle,
  description,
  codeTabs,
  endpointInfo,
  responseTables,
  children,
}: ApiDocTemplateProps) {
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="max-w-none">
      {/* Section title */}
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-3 tracking-tight">
        {sectionTitle}
      </h1>

      {/* Sub-page title */}
      <h4 className="text-lg sm:text-xl font-semibold text-foreground mb-3">{pageTitle}</h4>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed mb-8">{description}</p>

      {/* Tabbed code block */}
      {codeTabs.length > 0 && <CodeTabWrapper codeTabs={codeTabs} />}

      {/* Endpoint info table */}
      {endpointInfo.length > 0 && (
        <div className="border border-border rounded-2xl overflow-hidden mb-8 shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-border">
                {endpointInfo.map((row) => (
                  <tr key={row.key} className="hover:bg-muted/40 transition-colors">
                    <td className="px-3 sm:px-5 py-3 sm:py-3.5 font-medium text-foreground w-1/3 align-top">
                      {row.key}
                    </td>
                    <td className="px-3 sm:px-5 py-3 sm:py-3.5 text-muted-foreground font-mono text-xs break-all">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Response parameter tables */}
      {/* Response parameter tables */}
      {responseTables?.map((table, idx) => (
        <div key={idx} className="mb-8">
          {table.title && (
            <h4 className="text-base sm:text-lg font-semibold text-foreground mb-3">
              {table.title}
            </h4>
          )}
          <div className="border border-border rounded-2xl overflow-hidden shadow-card">
            {/* overflow-x-auto болон min-w устга */}
            <table className="w-full text-sm table-fixed">
              <thead>
                <tr className="bg-muted/50">
                  <th className="text-left px-3 sm:px-5 py-3 font-medium text-foreground w-[30%]">
                    {isMn ? "Параметр" : "Parameter"}
                  </th>
                  <th className="text-left px-3 sm:px-5 py-3 font-medium text-foreground w-[20%]">
                    {isMn ? "Төрөл" : "Type"}
                  </th>
                  <th className="text-left px-3 sm:px-5 py-3 font-medium text-foreground w-[50%]">
                    {isMn ? "Тайлбар" : "Description"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {table.rows.map((row) => (
                  <tr key={row.name} className="hover:bg-muted/30 transition-colors">
                    <td className="px-3 sm:px-5 py-2.5 font-mono text-xs text-primary align-top break-all">
                      {row.name}
                    </td>
                    <td className="px-3 sm:px-5 py-2.5 text-muted-foreground align-top break-all">
                      {row.type}
                    </td>
                    <td className="px-3 sm:px-5 py-2.5 text-foreground/80 whitespace-pre-line">
                      {row.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      {children}
    </article>
  );
}

// ─── CodeTabWrapper ───────────────────────────────────────────────────────────

export function CodeTabWrapper({ codeTabs }: { codeTabs: CodeTab[] }) {
  const [activeTab, setActiveTab] = useState(0);

  if (!codeTabs.length) return null;

  return (
    <div className="mb-8 w-full min-w-0">
      <div className="flex border-b border-border gap-0.5 sm:gap-1 overflow-x-auto scrollbar-none">
        {codeTabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(i)}
            className={`
              flex-shrink-0
              px-3 sm:px-4 py-2
              text-xs font-medium
              transition-all duration-200
              min-h-[36px]
              touch-manipulation
              whitespace-nowrap
              ${activeTab === i
                ? "bg-monpay-dark text-white rounded-t-xl"
                : "text-muted-foreground hover:text-foreground"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <CodeBlock title="" code={codeTabs[activeTab]?.code ?? ""} />
    </div>
  );
}
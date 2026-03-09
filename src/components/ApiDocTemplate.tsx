import { useTranslation } from "@/context/LanguageContext";
import { useState } from "react";
import CodeBlock from "@/components/CodeBlock";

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
  const [activeTab, setActiveTab] = useState(0);
  const { language } = useTranslation();
  const isMn = language === "mn";

  return (
    <article className="max-w-none">
      {/* Section title */}
      <h1 className="text-3xl font-bold text-primary mb-3 tracking-tight">{sectionTitle}</h1>

      {/* Sub-page title */}
      <h4 className="text-xl font-semibold text-foreground mb-3">{pageTitle}</h4>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed mb-8">{description}</p>

      {/* Tabbed code block */}
      {codeTabs.length > 0 && (
        <div className="mb-8">
          <div className="flex border-b border-border gap-1">
            {codeTabs.map((tab, i) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 text-xs font-medium transition-all duration-200 ${
                  activeTab === i
                    ? "bg-monpay-dark text-white rounded-t-xl"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <CodeBlock title="" code={codeTabs[activeTab]?.code || ""} />
        </div>
      )}

      {/* Endpoint info table */}
      {endpointInfo.length > 0 && (
        <div className="border border-border rounded-2xl overflow-hidden mb-8 shadow-card">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-border">
              {endpointInfo.map((row) => (
                <tr key={row.key} className="hover:bg-muted/40 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-foreground w-1/3">{row.key}</td>
                  <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Response parameter tables */}
      {responseTables?.map((table, idx) => (
        <div key={idx} className="mb-8">
          {table.title && (
            <h4 className="text-lg font-semibold text-foreground mb-3">{table.title}</h4>
          )}
          <div className="border border-border rounded-2xl overflow-hidden shadow-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50">
                  <th className="text-left px-5 py-3.5 font-medium text-foreground">{isMn ? "Параметр" : "Parameter"}</th>
                  <th className="text-left px-5 py-3.5 font-medium text-foreground">{isMn ? "Төрөл" : "Type"}</th>
                  <th className="text-left px-5 py-3.5 font-medium text-foreground">{isMn ? "Тайлбар" : "Description"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {table.rows.map((row) => (
                  <tr key={row.name} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-primary">{row.name}</td>
                    <td className="px-5 py-3 text-muted-foreground">{row.type}</td>
                    <td className="px-5 py-3 text-foreground/80 whitespace-pre-line">{row.description}</td>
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

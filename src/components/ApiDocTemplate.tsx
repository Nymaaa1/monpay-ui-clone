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
  /** Parent section title, e.g. "Mini App" */
  sectionTitle: string;
  /** Sub-page title, e.g. "User Info" */
  pageTitle: string;
  /** Description paragraph */
  description: string;
  /** Tabbed code examples (PHP, JAVA, cURL, etc.) */
  codeTabs: CodeTab[];
  /** Simple 2-column key-value endpoint info rows */
  endpointInfo: KeyValueRow[];
  /** Optional response parameter tables */
  responseTables?: {
    title?: string;
    rows: ParamRow[];
  }[];
  /** Optional additional sections after tables */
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

  return (
    <article className="max-w-none">
      {/* Parent section title */}
      <h1 className="text-4xl font-bold text-primary mb-4">{sectionTitle}</h1>

      {/* Sub-page title */}
      <h4 className="text-2xl font-semibold text-foreground mb-3">{pageTitle}</h4>

      {/* Description */}
      <p className="text-foreground/80 leading-relaxed mb-6">{description}</p>

      {/* Tabbed code block */}
      {codeTabs.length > 0 && (
        <div className="mb-8">
          <div className="flex border-b border-border">
            {codeTabs.map((tab, i) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === i
                    ? "bg-[hsl(230,25%,12%)] text-white rounded-t-lg"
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

      {/* Endpoint info — simple 2-column key-value table */}
      {endpointInfo.length > 0 && (
        <div className="border border-border rounded-lg overflow-hidden mb-8">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-border">
              {endpointInfo.map((row) => (
                <tr key={row.key} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground w-1/3">{row.key}</td>
                  <td className="px-4 py-3 text-foreground/80 font-mono text-xs">{row.value}</td>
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
          <div className="border border-border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50">
                  <th className="text-left px-4 py-3 font-medium text-foreground">Параметр</th>
                  <th className="text-left px-4 py-3 font-medium text-foreground">Төрөл</th>
                  <th className="text-left px-4 py-3 font-medium text-foreground">Тайлбар</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {table.rows.map((row) => (
                  <tr key={row.name} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs">{row.name}</td>
                    <td className="px-4 py-3 text-foreground/70">{row.type}</td>
                    <td className="px-4 py-3 text-foreground/80">{row.description}</td>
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

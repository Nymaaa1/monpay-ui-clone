import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "@/context/LanguageContext";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

interface SidebarGroup {
  labelKey: string;
  basePath: string;
  children: { labelKey: string; path: string }[];
}

const sidebarGroups: SidebarGroup[] = [
  {
    labelKey: "sidebar.miniApp",
    basePath: "/guide/mini-app",
    children: [
      { labelKey: "sidebar.miniAppIntro", path: "/guide/mini-app" },
      { labelKey: "sidebar.miniAppToken", path: "/guide/mini-app/token" },
      { labelKey: "sidebar.miniAppUserInfo", path: "/guide/mini-app/user-info" },
      { labelKey: "sidebar.miniAppCreateInvoice", path: "/guide/mini-app/create-invoice" },
      { labelKey: "sidebar.miniAppCheckInvoice", path: "/guide/mini-app/check-invoice" },
      { labelKey: "sidebar.miniAppWebhook", path: "/guide/mini-app/webhook" },
    ],
  },
  {
    labelKey: "sidebar.merchantQr",
    basePath: "/guide/merchant-qr",
    children: [
      { labelKey: "sidebar.merchantQrIntro", path: "/guide/merchant-qr" },
      { labelKey: "sidebar.merchantQrGenerate", path: "/guide/merchant-qr/generate" },
      { labelKey: "sidebar.merchantQrCheck", path: "/guide/merchant-qr/check" },
      { labelKey: "sidebar.merchantQrWebhook", path: "/guide/merchant-qr/webhook" },
    ],
  },
  {
    labelKey: "sidebar.userQr",
    basePath: "/guide/user-qr",
    children: [
      { labelKey: "sidebar.userQrIntro", path: "/guide/user-qr" },
      { labelKey: "sidebar.userQrGenerate", path: "/guide/user-qr/generate" },
      { labelKey: "sidebar.userQrCheckPurchase", path: "/guide/user-qr/check-purchase" },
      { labelKey: "sidebar.userQrWebhook", path: "/guide/user-qr/webhook" },
    ],
  },
  {
    labelKey: "sidebar.deepLink",
    basePath: "/guide/deep-link",
    children: [
      { labelKey: "sidebar.deepLinkIntro", path: "/guide/deep-link" },
      { labelKey: "sidebar.deepLinkToken", path: "/guide/deep-link/token" },
      { labelKey: "sidebar.deepLinkCreate", path: "/guide/deep-link/create" },
      { labelKey: "sidebar.deepLinkCheck", path: "/guide/deep-link/check" },
      { labelKey: "sidebar.deepLinkWebhook", path: "/guide/deep-link/webhook" },
    ],
  },
  {
    labelKey: "sidebar.tanCode",
    basePath: "/guide/tan-code",
    children: [
      { labelKey: "sidebar.tanCodeIntro", path: "/guide/tan-code" },
      { labelKey: "sidebar.tanCodeCustomer", path: "/guide/tan-code/customer" },
      { labelKey: "sidebar.tanCodeReward", path: "/guide/tan-code/reward" },
      { labelKey: "sidebar.tanCodeSell", path: "/guide/tan-code/sell" },
      { labelKey: "sidebar.tanCodeSellConfirm", path: "/guide/tan-code/sell-confirm" },
      { labelKey: "sidebar.tanCodeSellCard", path: "/guide/tan-code/sell-card" },
      { labelKey: "sidebar.tanCodeTransaction", path: "/guide/tan-code/transaction" },
    ],
  },
];

const standaloneLinks = [
  { labelKey: "sidebar.uxGuide", path: "/guide/ux-guide" },
  { labelKey: "sidebar.termsOfService", path: "/guide/terms" },
  { labelKey: "sidebar.privacyPolicy", path: "/guide/privacy" },
  { labelKey: "sidebar.helpSupport", path: "/guide/help" },
  {
    labelKey: "sidebar.merchantWeb",
    path: "https://merchant.monpay.mn/",
    external: true
  },
];

export default function DocsSidebar({ className = "", mobile = false }: { className?: string; mobile?: boolean }) {
  const location = useLocation();
  const { t, language, setLanguage } = useTranslation();
  const [docsOpen, setDocsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const currentPath = location.pathname;

  return (
    <aside className={`w-84 shrink-0 border-r border-border bg-background overflow-y-auto h-[calc(100vh-64px)] sticky top-16 hidden lg:block ${className}`}>
      <nav className="py-5 px-3">
        {sidebarGroups.map((group) => (
          <SidebarGroupItem
            key={group.basePath}
            group={group}
            currentPath={currentPath}
            t={t}
          />
        ))}
        <div className="mt-2 pt-2 border-t border-border">
          {standaloneLinks.map((link) => (
            link.external ? (
              <a
                key={link.labelKey}
                href={link.path}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2.5 text-xs font-semibold tracking-wide rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                {t(link.labelKey)}
              </a>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `block px-4 py-2.5 text-xs font-semibold tracking-wide rounded-lg transition-colors ${isActive
                    ? "text-primary bg-accent"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`
                }
              >
                {t(link.labelKey)}
              </NavLink>
            )
          ))}
        </div>
      </nav>
      {mobile ? (
        <div className="flex gap-4 px-4 py-3 border-t border-border mt-auto">
          <button
            onClick={() => { setLanguage("mn"); setDocsOpen(false); }}
            className={`text-sm font-medium ${language === "mn" ? "text-foreground" : "text-muted-foreground"}`}
          >
            MN
          </button>
          <button
            onClick={() => { setLanguage("en"); setDocsOpen(false); }}
            className={`text-sm font-medium ${language === "en" ? "text-foreground" : "text-muted-foreground"}`}
          >
            EN
          </button>
        </div>
      ) : null}
    </aside>
  );
}

function SidebarGroupItem({
  group,
  currentPath,
  t,
}: {
  group: SidebarGroup;
  currentPath: string;
  t: (key: string) => string;
}) {
  const isGroupActive = currentPath.startsWith(group.basePath);
  const [open, setOpen] = useState(isGroupActive);

  return (
    <div className="mb-0.5">
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold tracking-wide rounded-lg transition-colors ${isGroupActive
          ? "text-primary bg-accent"
          : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
      >
        <span>{t(group.labelKey)}</span>
        {open ? (
          <ChevronDown className="w-3.5 h-3.5" />
        ) : (
          <ChevronRight className="w-3.5 h-3.5" />
        )}
      </button>
      {open && (
        <div className="ml-4 mt-0.5 border-l border-border/60">
          {group.children.map((child) => {
            const isActive = currentPath === child.path;
            return (
              <NavLink
                key={child.path}
                to={child.path}
                className={`block px-4 py-1.5 text-sm transition-colors ${isActive
                  ? "text-primary font-medium border-l-2 border-primary -ml-px"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {t(child.labelKey)}
              </NavLink>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* App root - all providers wrap the entire tree */
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import Home from "./pages/Home";
import DocsLayout from "./components/DocsLayout";
import MiniAppPage from "./pages/docs/MiniAppPage";
import MiniAppTokenPage from "./pages/docs/MiniAppTokenPage";
import MiniAppUserInfoPage from "./pages/docs/MiniAppUserInfoPage";
import MiniAppCreateInvoicePage from "./pages/docs/MiniAppCreateInvoicePage";
import MiniAppCheckInvoicePage from "./pages/docs/MiniAppCheckInvoicePage";
import MiniAppWebhookPage from "./pages/docs/MiniAppWebhookPage";
import MerchantQrPage from "./pages/docs/MerchantQrPage";
import UserQrPage from "./pages/docs/UserQrPage";
import DeepLinkPage from "./pages/docs/DeepLinkPage";
import TanCodePage from "./pages/docs/TanCodePage";
import UxGuidePage from "./pages/docs/UxGuidePage";
import TermsPage from "./pages/docs/TermsPage";
import HelpPage from "./pages/docs/HelpPage";
import PrivacyPage from "./pages/docs/PrivacyPage";
import MerchantWebPage from "./pages/docs/MerchantWebPage";
import DocSubPage from "./pages/docs/DocSubPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/guide" element={<DocsLayout />}>
              {/* Mini App */}
              <Route path="mini-app" element={<MiniAppPage />} />
              <Route path="mini-app/token" element={<MiniAppTokenPage />} />
              <Route path="mini-app/user-info" element={<MiniAppUserInfoPage />} />
              <Route path="mini-app/create-invoice" element={<MiniAppCreateInvoicePage />} />
              <Route path="mini-app/check-invoice" element={<MiniAppCheckInvoicePage />} />
              <Route path="mini-app/webhook" element={<MiniAppWebhookPage />} />
              {/* Merchant QR */}
              <Route path="merchant-qr" element={<MerchantQrPage />} />
              <Route path="merchant-qr/token" element={<DocSubPage section="merchant-qr" page="token" />} />
              <Route path="merchant-qr/create" element={<DocSubPage section="merchant-qr" page="create" />} />
              <Route path="merchant-qr/check" element={<DocSubPage section="merchant-qr" page="check" />} />
              <Route path="merchant-qr/webhook" element={<DocSubPage section="merchant-qr" page="webhook" />} />
              {/* User QR */}
              <Route path="user-qr" element={<UserQrPage />} />
              <Route path="user-qr/generate" element={<DocSubPage section="user-qr" page="generate" />} />
              <Route path="user-qr/check-purchase" element={<DocSubPage section="user-qr" page="check-purchase" />} />
              <Route path="user-qr/webhook" element={<DocSubPage section="user-qr" page="webhook" />} />
              {/* Deep Link */}
              <Route path="deep-link" element={<DeepLinkPage />} />
              <Route path="deep-link/token" element={<DocSubPage section="deep-link" page="token" />} />
              <Route path="deep-link/create" element={<DocSubPage section="deep-link" page="create" />} />
              <Route path="deep-link/check" element={<DocSubPage section="deep-link" page="check" />} />
              <Route path="deep-link/webhook" element={<DocSubPage section="deep-link" page="webhook" />} />
              {/* TAN Code */}
              <Route path="tan-code" element={<TanCodePage />} />
              <Route path="tan-code/customer" element={<DocSubPage section="tan-code" page="customer" />} />
              <Route path="tan-code/reward" element={<DocSubPage section="tan-code" page="reward" />} />
              <Route path="tan-code/sell" element={<DocSubPage section="tan-code" page="sell" />} />
              <Route path="tan-code/sell-confirm" element={<DocSubPage section="tan-code" page="sell-confirm" />} />
              <Route path="tan-code/sell-card" element={<DocSubPage section="tan-code" page="sell-card" />} />
              <Route path="tan-code/transaction" element={<DocSubPage section="tan-code" page="transaction" />} />
              {/* Standalone */}
              <Route path="ux-guide" element={<UxGuidePage />} />
              <Route path="terms" element={<TermsPage />} />
              <Route path="privacy" element={<PrivacyPage />} />
              <Route path="help" element={<HelpPage />} />
              <Route path="merchant-web" element={<MerchantWebPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;

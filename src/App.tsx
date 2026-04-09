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
import MerchantQrGeneratePage from "./pages/docs/MerchantQrGeneratePage";
import MerchantQrCheckPage from "./pages/docs/MerchantQrCheckPage";
import UserQrPage from "./pages/docs/UserQrPage";
import UserQrGeneratePage from "./pages/docs/UserQrGeneratePage";
import UserQrCheckPage from "./pages/docs/UserQrCheckPage";
import DeepLinkPage from "./pages/docs/DeepLinkPage";
import DeepLinkTokenPage from "./pages/docs/DeepLinkTokenPage";
import DeepLinkCreateInvoicePage from "./pages/docs/DeepLinkCreateInvoicePage";
import DeepLinkCheckInvoicePage from "./pages/docs/DeepLinkCheckInvoicePage";
import DeepLinkWebhookPage from "./pages/docs/DeepLinkWebhookPage";
import TanCodePage from "./pages/docs/TanCodePage";
import TanCodeCustomerPage from "./pages/docs/TanCodeCustomerPage";
import TanCodeRewardPage from "./pages/docs/TanCodeRewardPage";
import TanCodeSellPage from "./pages/docs/TanCodeSellPage";
import TanCodeSellConfirmPage from "./pages/docs/TanCodeSellConfirmPage";
import TanCodeSellCardPage from "./pages/docs/TanCodeSellCardPage";
import TanCodeTransactionPage from "./pages/docs/TanCodeTransactionPage";
import UxGuidePage from "./pages/docs/UxGuidePage";
import TermsPage from "./pages/docs/TermsPage";
import HelpPage from "./pages/docs/HelpPage";
import PrivacyPage from "./pages/docs/PrivacyPage";
import DocSubPage from "./pages/docs/DocSubPage";
import NotFound from "./pages/NotFound";
import MerchantWebHookPage from "./pages/docs/MerchantWebHookPage";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop/>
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
                <Route path="merchant-qr/generate" element={<MerchantQrGeneratePage />} />
                <Route path="merchant-qr/check" element={<MerchantQrCheckPage />} />
                <Route path="merchant-qr/webhook" element={<MerchantWebHookPage />} />
                {/* User QR */}
                <Route path="user-qr" element={<UserQrPage />} />
                <Route path="user-qr/generate" element={<UserQrGeneratePage />} />
                <Route path="user-qr/check-purchase" element={<UserQrCheckPage />} />
                <Route path="user-qr/webhook" element={<DocSubPage section="user-qr" page="webhook" />} />
                {/* Deep Link */}
                <Route path="deep-link" element={<DeepLinkPage />} />
                <Route path="deep-link/token" element={<DeepLinkTokenPage />} />
                <Route path="deep-link/create" element={<DeepLinkCreateInvoicePage />} />
                <Route path="deep-link/check" element={<DeepLinkCheckInvoicePage />} />
                <Route path="deep-link/webhook" element={<DeepLinkWebhookPage />} />
                {/* TAN Code */}
                <Route path="tan-code" element={<TanCodePage />} />
                <Route path="tan-code/customer" element={<TanCodeCustomerPage />} />
                <Route path="tan-code/reward" element={<TanCodeRewardPage />} />
                <Route path="tan-code/sell" element={<TanCodeSellPage />} />
                <Route path="tan-code/sell-confirm" element={<TanCodeSellConfirmPage />} />
                <Route path="tan-code/sell-card" element={<TanCodeSellCardPage />} />
                <Route path="tan-code/transaction" element={<TanCodeTransactionPage />} />
                {/* Standalone */}
                <Route path="ux-guide" element={<UxGuidePage />} />
                <Route path="terms" element={<TermsPage />} />
                <Route path="privacy" element={<PrivacyPage />} />
                <Route path="help" element={<HelpPage />} />
                {/* <Route path="merchant-web" element={<MerchantWebPage />} /> */}

              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;

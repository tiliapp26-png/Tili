import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/lib/auth/authContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LoginDialog } from "@/components/auth/LoginDialog";
import { ProUpgradeModal } from "@/components/modals/ProUpgradeModal";
import { ContactDialog } from "@/components/modals/ContactDialog";
import AnimationProvider from "@/providers/AnimationProvider";
import HomePage from "./pages/Home/Home";
import SearchTemplatePage from "./templates/SearchTemplate/SearchTemplate";
import NotFoundTemplatePage from "./templates/NotFoundTemplate/NotFoundTemplate";
import SinglePostTemplatePage from "./templates/SinglePostTemplate/SinglePostTemplate";
import AccountPage from "./pages/AccountPage";
import SavedItemsPage from "./pages/SavedItemsPage";
import LoginPage from "./pages/LoginPage";
import SearchPage from "./pages/SearchPage";
import InstallPage from "./pages/InstallPage";
import "@/lib/pwa/installPrompt";
import PaymentResultPage from "./pages/PaymentResultPage";
import LegalPage from "./pages/LegalPage";
import { FloatingTools } from "@/components/common/FloatingTools";
import { MobileBottomNav } from "@/components/ui/MobileBottomNav";
import { SeoHead } from "@/components/seo/SeoHead";
import "@/animations";

// Staff only: loaded on demand so visitors never download it.
const AdminPlacesPage = lazy(() => import("./pages/admin/AdminPlacesPage"));

// The site is public: anyone can browse. Signing in is asked for only when it's needed
// (saving across devices, coupon codes, Tuli, Pro) through the global sign-in dialog.
function AppRoutes() {
  return (
    <>
      <SeoHead />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/HomePage" element={<Navigate to="/" replace />} />
        <Route path="/בית" element={<Navigate to="/" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/app" element={<InstallPage />} />
        <Route path="/search/:query" element={<SearchTemplatePage />} />
        <Route path="/post/post/:post_id" element={<SinglePostTemplatePage />} />
        <Route path="/saved" element={<SavedItemsPage />} />
        <Route path="/account" element={<AuthGuard><AccountPage /></AuthGuard>} />
        <Route path="/payment/:result" element={<PaymentResultPage />} />
        <Route path="/terms" element={<LegalPage kind="terms" />} />
        <Route path="/privacy" element={<LegalPage kind="privacy" />} />
        <Route path="/accessibility" element={<LegalPage kind="accessibility" />} />
        <Route path="/admin" element={<Suspense fallback={null}><AdminPlacesPage /></Suspense>} />
        <Route path="/404" element={<NotFoundTemplatePage />} />
        <Route path="*" element={<NotFoundTemplatePage />} />
      </Routes>
      <FloatingTools />
      <MobileBottomNav />
      <LoginDialog />
      <ProUpgradeModal />
      <ContactDialog />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <AnimationProvider>
            <AppRoutes />
          </AnimationProvider>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

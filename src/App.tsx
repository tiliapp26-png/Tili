import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from "@/lib/auth/authContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import AnimationProvider from "@/providers/AnimationProvider";
import HomePage from "./pages/Home/Home"
import SearchTemplatePage from "./templates/SearchTemplate/SearchTemplate"
import NotFoundTemplatePage from "./templates/NotFoundTemplate/NotFoundTemplate"
import SinglePostTemplatePage from "./templates/SinglePostTemplate/SinglePostTemplate"
import AccountPage from "./pages/AccountPage"
import SavedItemsPage from "./pages/SavedItemsPage"
import { FloatingTools } from "@/components/common/FloatingTools"
import "@/animations";

function AppRoutes() {
    const location = useLocation();

    return (
      <>
            <Routes key={location.pathname} >
            <Route path="/" element={
              <AuthGuard>
                <HomePage />
              </AuthGuard>
            } />
            <Route path="/HomePage" element={
              <AuthGuard>
                <HomePage />
              </AuthGuard>
            } />
            <Route path="/בית" element={
              <AuthGuard>
                <HomePage />
              </AuthGuard>
            } />
            <Route path="/search/:query" element={
              <AuthGuard>
                <SearchTemplatePage />
              </AuthGuard>
            } />
            <Route path="/404" element={<NotFoundTemplatePage />} />
            <Route path="/post/post/:post_id" element={
              <AuthGuard>
                <SinglePostTemplatePage />
              </AuthGuard>
            } />
            <Route path="/account" element={
              <AuthGuard>
                <AccountPage />
              </AuthGuard>
            } />
            <Route path="/saved" element={
              <AuthGuard>
                <SavedItemsPage />
              </AuthGuard>
            } />
            </Routes>
            <FloatingTools />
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
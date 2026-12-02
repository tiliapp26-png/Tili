import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from "@/lib/auth/authContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import HomePage from "./pages/Home/Home"
import SearchTemplatePage from "./templates/SearchTemplate/SearchTemplate"
import NotFoundTemplatePage from "./templates/NotFoundTemplate/NotFoundTemplate"
import SinglePostTemplatePage from "./templates/SinglePostTemplate/SinglePostTemplate"

function AppRoutes() {
    const location = useLocation();

    return (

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
            </Routes>
            
    );
}

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="app">
                    <AppRoutes />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
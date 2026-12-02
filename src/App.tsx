import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from "@/lib/auth/authContext";
import HomePage from "./pages/Home/Home"
import SearchTemplatePage from "./templates/SearchTemplate/SearchTemplate"
import NotFoundTemplatePage from "./templates/NotFoundTemplate/NotFoundTemplate"
import SinglePostTemplatePage from "./templates/SinglePostTemplate/SinglePostTemplate"

function AppRoutes() {
    const location = useLocation();

    return (

            <Routes key={location.pathname} >
            <Route path="/" element={<HomePage />} />
            <Route path="/HomePage" element={<HomePage />} />
            <Route path="/בית" element={<HomePage />} />
            <Route path="/search/:query" element={<SearchTemplatePage />} />
            <Route path="/404" element={<NotFoundTemplatePage />} />
            <Route path="/post/post/:post_id" element={<SinglePostTemplatePage />} />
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
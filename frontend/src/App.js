import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { Toaster } from "@/components/ui/sonner";
import LandingPage from "@/pages/LandingPage";
import AuthCallback from "@/pages/AuthCallback";
import Dashboard from "@/pages/Dashboard";
import ProjectDetail from "@/pages/ProjectDetail";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useEffect } from "react";
import "@/App.css";

function AppRouter() {
  const location = useLocation();

  // Handle auth callback
  if (location.hash?.includes("session_id=")) {
    return <AuthCallback />;
  }

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/project/:projectId"
        element={
          <ProtectedRoute>
            <ProjectDetail />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

function App() {
  useEffect(() => {
    const widgetUrl = process.env.REACT_APP_WIDGET_URL;
    const projectKey = process.env.REACT_APP_WIDGET_PROJECT_KEY;
    if (!widgetUrl || !projectKey) return;
    if (document.querySelector("#conerai-chat-widget")) return;

    const s = document.createElement("script");
    s.id = "conerai-chat-widget";
    s.src = widgetUrl;
    s.setAttribute("data-project-key", projectKey);
    s.async = true;

    document.body.appendChild(s);
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRouter />
        <Toaster position="top-right" richColors closeButton />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
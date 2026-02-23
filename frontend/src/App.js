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
    // Prevent duplicate script injection
    if (document.querySelector("#emergent-chat-widget")) return;

    const s = document.createElement("script");
    s.id = "emergent-chat-widget";
    s.src = "https://rag-chat-widget-1.preview.emergentagent.com/api/widget.js";
    s.setAttribute(
      "data-project-key",
      "ep_ea30e50673834e3d92ef30e398fd1ee4"
    );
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
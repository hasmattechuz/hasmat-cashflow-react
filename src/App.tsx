// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// --- AUTH FLOW COMPONENTS ---
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ResetSuccess from "./pages/ResetSuccess";
import VerifyEmail from "./pages/VerifyEmail";

// --- DASHBOARD ---
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// --- AUTH CONTEXT ---
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              {/* AUTH FLOW */}
              <Route path="/" element={<Login />} />
              <Route path="/signup" element={<SignUp />} /> 
              <Route path="/login" element={<Login />} />
              <Route path="/login/:type" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/forgot-password/:type" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} /> 
              <Route path="/reset-success" element={<ResetSuccess />} />
              <Route path="/verify-email/:token" element={<VerifyEmail />} />

              {/* PROTECTED DASHBOARD */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              
              {/* FALLBACK */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
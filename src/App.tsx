// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// --- BASE COMPONENTS (Consolidated to handle both flows) ---
import UserTypeSelection from "./pages/UserTypeSelection";
import SignUp from "./pages/SignUp";
import Onboarding from "./pages/Onboarding";
import InterviewSetup from "./pages/InterviewSetup";
import InterviewSuccess from "./pages/InterviewSuccess";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ResetSuccess from "./pages/ResetSuccess";
import NotFound from "./pages/NotFound";

// --- AUTHENTICATED/CONTENT COMPONENTS ---
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Properties from "./pages/Properties";
import PropertyDetail from "./pages/PropertyDetail";
import Tools from "./pages/Tools";
import Videos from "./pages/Videos";
import VideoDetail from "./pages/VideoDetail";
import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";
import Calculator from "./pages/Calculator";
import IPPAAnalyzer from "./pages/IPPAAnalyzer";
import IPRAAnalyzer from "./pages/IPRAAnalyzer";
import IPAAnalyzer from "./pages/IPAAnalyzer";
import IPVE from "./pages/IPVE";
import TGWC from "./pages/TGWC";
import SubscriptionPlans from "./pages/SubscriptionPlans";
import Checkout from "./pages/Checkout";
import MySubscriptionSubscriber from "./pages/MySubscriptionSubscriber";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* 1. INITIAL SELECTION */}
          <Route path="/" element={<UserTypeSelection />} />
          <Route path="/subscription-plans" element={<SubscriptionPlans />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* 2. AUTHENTICATION FLOW (CONSOLIDATED) */}
          {/* Note: The :type parameter passes 'investor' or 'subscriber' to the component */}
          <Route path="/signup/:type" element={<SignUp />} /> 
          <Route path="/login/:type" element={<Login />} />
          <Route path="/forgot-password/:type" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} /> 
          <Route path="/reset-success/:type" element={<ResetSuccess />} />

          {/* 3. ONBOARDING & SETUP (CONSOLIDATED) */}
          <Route path="/onboarding/:type" element={<Onboarding />} />
          <Route path="/interview-setup/:type" element={<InterviewSetup />} />
          <Route path="/interview-success/:type" element={<InterviewSuccess />} />

          {/* 4. CORE AUTHENTICATED ROUTES (CONSOLIDATED ACCESS) */}
          
          {/* Property Management */}
          <Route path="/properties/:type" element={<Properties />} />
          <Route path="/property/:type/:id" element={<PropertyDetail />} />

          {/* User/Account */}
          <Route path="/notifications/:type" element={<Notifications />} />
          <Route path="/profile/:type" element={<Profile />} />
          <Route path="/my-subscription/:type" element={<MySubscriptionSubscriber />} />

          {/* Content & Tools */}
          <Route path="/tools/:type" element={<Tools />} />
          <Route path="/videos/:type" element={<Videos />} />
          <Route path="/video/:type/:id" element={<VideoDetail />} />
          <Route path="/blogs/:type" element={<Blogs />} />
          <Route path="/blog/:type/:id" element={<BlogDetail />} />
          <Route path="/calculator/:type" element={<Calculator />} />

          {/* Analyzer Tools */}
          <Route path="/ippa-analyzer/:type" element={<IPPAAnalyzer />} />
          <Route path="/ipra-analyzer/:type" element={<IPRAAnalyzer />} />
          
          {/* Investor Specific Tools */}
          <Route path="/ipa-analyzer/:type" element={<IPAAnalyzer />} />
          <Route path="/ipve/:type" element={<IPVE />} />
          <Route path="/tgwc/:type" element={<TGWC />} />
          
          {/* 5. FALLBACK */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
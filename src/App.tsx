import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import AppNavigation from "@/components/navigation/AppNavigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import SharedBottomNav from "@/components/navigation/SharedBottomNav";
import { useAuth } from "@/hooks/useAuth";

// Pages
import Splash from "./pages/Splash";
import Welcome from "./pages/Welcome";
import Index from "./pages/Index";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import TuitionScheduler from "./pages/TuitionScheduler";
import BankComparison from "./pages/BankComparison";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import FinancialGlossary from "./pages/FinancialGlossary";
import Help from "./pages/Help";
import Profile from "./pages/Profile";
import Security from "./pages/Security";
import CurrencyForecast from "./pages/CurrencyForecast";

const queryClient = new QueryClient();

const AppContent = () => {
  const { user, isAuthenticated, logout } = useAuth();

  // Don't show navigation on splash, welcome, onboarding, login, or signup pages
  const hideNavRoutes = ['/splash', '/welcome', '/onboarding', '/login', '/signup', '/'];
  const currentPath = window.location.pathname;
  const showNavigation = !hideNavRoutes.includes(currentPath);
  const showBottomNav = showNavigation && isAuthenticated;

  return (
    <>
      {showNavigation && (
        <AppNavigation 
          isAuthenticated={isAuthenticated} 
          user={user || undefined} 
          onLogout={logout} 
        />
      )}
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/splash" element={<Splash />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/index" element={<Index />} />
        
        {/* Protected home route */}
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        
        {/* Public resources - accessible to all */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/glossary" element={<FinancialGlossary />} />
        <Route path="/help" element={<Help />} />
        
        {/* Protected routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/tuition-scheduler" element={
          <ProtectedRoute>
            <TuitionScheduler />
          </ProtectedRoute>
        } />
        <Route path="/bank-comparison" element={
          <ProtectedRoute>
            <BankComparison />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/security" element={
          <ProtectedRoute>
            <Security />
          </ProtectedRoute>
        } />
        <Route path="/currency-forecast" element={
          <ProtectedRoute>
            <CurrencyForecast />
          </ProtectedRoute>
        } />
        
        {/* Catch-all route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      {showBottomNav && <SharedBottomNav />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

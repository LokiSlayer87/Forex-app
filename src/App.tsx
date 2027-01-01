import { lazy, Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { UserDataProvider } from "@/hooks/useUserData";
import AppNavigation from "@/components/navigation/AppNavigation";
import SharedBottomNav from "@/components/navigation/SharedBottomNav";
import ProtectedRoute from "@/components/ProtectedRoute";
import FullPageSpinner from "@/components/layout/FullPageSpinner";

import Splash from "./pages/Splash";
import Welcome from "./pages/Welcome";
import Onboarding from "./pages/Onboarding";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const Index = lazy(() => import("./pages/Index"));
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const TuitionScheduler = lazy(() => import("./pages/TuitionScheduler"));
const BankComparison = lazy(() => import("./pages/BankComparison"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const FinancialGlossary = lazy(() => import("./pages/FinancialGlossary"));
const Help = lazy(() => import("./pages/Help"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Profile = lazy(() => import("./pages/Profile"));
const Security = lazy(() => import("./pages/Security"));
const CurrencyForecast = lazy(() => import("./pages/CurrencyForecast"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const INTRO_ROUTES = ["/", "/splash", "/welcome", "/onboarding", "/login", "/signup"];

const PROTECTED_ROUTES = [
  { path: "/home", Page: Home },
  { path: "/dashboard", Page: Dashboard },
  { path: "/tuition-scheduler", Page: TuitionScheduler },
  { path: "/bank-comparison", Page: BankComparison },
  { path: "/currency-forecast", Page: CurrencyForecast },
  { path: "/profile", Page: Profile },
  { path: "/security", Page: Security },
];

const AppContent = () => {
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  const showNavigation = !INTRO_ROUTES.includes(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {showNavigation && <AppNavigation />}
      <Suspense fallback={<FullPageSpinner />}>
        <Routes>
          <Route path="/" element={<ProtectedRoute><Navigate to="/home" replace /></ProtectedRoute>} />
          <Route path="/splash" element={<Splash />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/index" element={<Index />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/glossary" element={<FinancialGlossary />} />
          <Route path="/help" element={<Help />} />
          <Route path="/privacy" element={<Privacy />} />

          {PROTECTED_ROUTES.map(({ path, Page }) => (
            <Route key={path} path={path} element={<ProtectedRoute><Page /></ProtectedRoute>} />
          ))}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {showNavigation && isAuthenticated && <SharedBottomNav />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster position="top-center" offset={76} />
      <BrowserRouter>
        <AuthProvider>
          <UserDataProvider>
            <AppContent />
          </UserDataProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

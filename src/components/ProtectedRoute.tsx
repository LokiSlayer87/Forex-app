import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import FullPageSpinner from "@/components/layout/FullPageSpinner";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <FullPageSpinner />;
  // Guests start on the index page. It remembers where they were going, so signing in takes them there.
  if (!isAuthenticated) return <Navigate to="/index" state={{ from: location.pathname }} replace />;
  return <>{children}</>;
};

export default ProtectedRoute;

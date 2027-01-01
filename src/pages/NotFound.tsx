import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const NotFound = () => {
  const { isAuthenticated } = useAuth();
  return (
    <main className="min-h-[70dvh] flex flex-col items-center justify-center gap-4 text-center px-4">
      <p className="text-5xl font-bold text-primary">404</p>
      <h1 className="text-xl font-semibold">We can't find that page</h1>
      <Button asChild><Link to={isAuthenticated ? "/home" : "/index"}>Go Home</Link></Button>
    </main>
  );
};

export default NotFound;

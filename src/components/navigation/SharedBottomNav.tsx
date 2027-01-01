import { Link, useLocation } from "react-router-dom";
import { Home, TrendingUp, Calendar, Building2, LineChart } from "lucide-react";

const navItems = [
  { to: "/home", icon: Home, label: "Home" },
  { to: "/dashboard", icon: TrendingUp, label: "Rates" },
  { to: "/tuition-scheduler", icon: Calendar, label: "Payments" },
  { to: "/currency-forecast", icon: LineChart, label: "Forecast" },
  { to: "/bank-comparison", icon: Building2, label: "Banks" },
];

const SharedBottomNav = () => {
  const location = useLocation();

  return (
    <nav aria-label="Sections" className="md:hidden print:hidden fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-md border-t border-border z-30 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-lg mx-auto px-1 sm:px-4 py-2 sm:py-3">
        <div className="flex justify-around">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            const Icon = item.icon;
            return (
              <Link key={item.to} to={item.to} aria-current={isActive ? "page" : undefined} className="flex-1 min-w-0 flex flex-col items-center gap-1">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isActive ? "bg-primary/10" : "bg-muted"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <span className={`text-xs ${isActive ? "text-primary font-medium" : "text-muted-foreground"}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default SharedBottomNav;

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BookOpen, BookText, Building2, Calendar, ChevronDown, HelpCircle, Home, LineChart, LogOut, Menu, Shield, TrendingUp,
  User, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import NotificationBell from "./NotificationBell";
import UserAvatar from "./UserAvatar";

const mainLinks = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/dashboard", label: "Rates", icon: TrendingUp },
  { to: "/tuition-scheduler", label: "Payments", icon: Calendar },
  { to: "/currency-forecast", label: "Forecast", icon: LineChart },
  { to: "/bank-comparison", label: "Banks", icon: Building2 },
];

const resourceLinks = [
  { to: "/blog", label: "Blog", icon: BookOpen },
  { to: "/glossary", label: "Glossary", icon: BookText },
  { to: "/help", label: "Help", icon: HelpCircle },
];

const accountLinks = [
  { to: "/profile", label: "Profile", icon: User },
  { to: "/security", label: "Security & privacy", icon: Shield },
];

const AppNavigation = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate("/index");
  };

  const isActive = (to: string) => pathname === to || pathname.startsWith(`${to}/`);
  const linkClass = (to: string) =>
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive(to) ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-muted"
    }`;

  const desktopLinks = isAuthenticated ? mainLinks : [{ to: "/index", label: "Home", icon: Home }, ...resourceLinks];
  // On phones the main sections are in the bottom bar, so the menu holds everything else.
  const mobileLinks = isAuthenticated ? [...resourceLinks, ...accountLinks] : desktopLinks;

  return (
    <nav className="bg-card/90 backdrop-blur-md border-b border-border sticky top-0 z-50 print:hidden" aria-label="Main">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to={isAuthenticated ? "/home" : "/index"} className="flex items-center gap-2">
            <img src="/lovable-uploads/bada1cab-80b3-467b-a050-2be086484d45.png" alt="" className="h-8 w-8" />
            <span className="text-xl font-bold text-foreground">ForEX</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {desktopLinks.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className={linkClass(to)} aria-current={isActive(to) ? "page" : undefined}>
                <Icon className="h-4 w-4 hidden lg:block" />
                {label}
              </Link>
            ))}
            {isAuthenticated && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    resourceLinks.some((l) => isActive(l.to)) ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-muted"
                  }`}
                >
                  Resources <ChevronDown className="h-3.5 w-3.5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  {resourceLinks.map(({ to, label, icon: Icon }) => (
                    <DropdownMenuItem key={to} asChild>
                      <Link to={to} className="cursor-pointer"><Icon className="h-4 w-4 mr-2" />{label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          <div className="flex items-center gap-1">
            {!isAuthenticated && (
              <div className="hidden md:flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild><Link to="/login" state={state}>Login</Link></Button>
                <Button size="sm" asChild><Link to="/signup" state={state}>Sign Up</Link></Button>
              </div>
            )}
            {isAuthenticated && <NotificationBell />}
            {isAuthenticated && (
              <DropdownMenu>
                <DropdownMenuTrigger className="hidden md:inline-flex rounded-full ml-1" aria-label="Account menu">
                  <UserAvatar />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <p className="truncate">{user?.name}</p>
                    <p className="text-xs font-normal text-muted-foreground truncate">{user?.email}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {accountLinks.map(({ to, label, icon: Icon }) => (
                    <DropdownMenuItem key={to} asChild>
                      <Link to={to} className="cursor-pointer"><Icon className="h-4 w-4 mr-2" />{label}</Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={handleLogout} className="cursor-pointer">
                    <LogOut className="h-4 w-4 mr-2" />Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-md text-foreground hover:text-primary hover:bg-muted"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border py-3 space-y-1">
            {isAuthenticated && (
              <div className="flex items-center gap-3 px-3 pb-3 mb-2 border-b border-border">
                <UserAvatar className="h-10 w-10" />
                <div className="min-w-0">
                  <p className="font-medium truncate">{user?.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{user?.email}</p>
                </div>
              </div>
            )}
            {mobileLinks.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} onClick={() => setMenuOpen(false)} className={linkClass(to)}>
                <Icon className="h-4 w-4" />{label}
              </Link>
            ))}
            {isAuthenticated ? (
              <button type="button" onClick={handleLogout} className={`${linkClass("-")} w-full`}>
                <LogOut className="h-4 w-4" />Logout
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-border">
                <Button variant="outline" asChild><Link to="/login" state={state}>Login</Link></Button>
                <Button asChild><Link to="/signup" state={state}>Sign Up</Link></Button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default AppNavigation;

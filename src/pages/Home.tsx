import { Link } from "react-router-dom";
import {
  AlertCircle, ArrowRight, BookOpen, BookText, Building2, Calendar, CalendarPlus, CheckCircle2, Clock, HelpCircle, LineChart,
  Shield, TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import PageShell from "@/components/layout/PageShell";
import RateChange from "@/components/rates/RateChange";
import { blogPosts } from "@/data/blogPosts";
import { useAuth } from "@/hooks/useAuth";
import { useRates } from "@/hooks/useRates";
import { useUserData } from "@/hooks/useUserData";
import { formatDate, todayISO } from "@/lib/dates";
import { CURRENCIES, formatMoney, formatRate } from "@/lib/money";
import { describeDue, getStatus, unpaid } from "@/lib/payments";
import { latestRate, RATE_CURRENCIES } from "@/services/ratesService";

const quickLinks = [
  { to: "/dashboard", icon: TrendingUp, label: "Exchange Rates", iconColor: "text-primary", bg: "bg-primary/10" },
  { to: "/tuition-scheduler", icon: Calendar, label: "Payments", iconColor: "text-green-600", bg: "bg-green-50" },
  { to: "/currency-forecast", icon: LineChart, label: "Forecast", iconColor: "text-indigo-600", bg: "bg-indigo-50" },
  { to: "/bank-comparison", icon: Building2, label: "Banks", iconColor: "text-purple-600", bg: "bg-purple-50" },
  { to: "/glossary", icon: BookText, label: "Glossary", iconColor: "text-amber-600", bg: "bg-amber-50" },
  { to: "/help", icon: HelpCircle, label: "Help", iconColor: "text-rose-600", bg: "bg-rose-50" },
];

const BANNER = {
  overdue: { bg: "from-destructive to-destructive/80", label: "Overdue" },
  today: { bg: "from-orange-600 to-orange-500", label: "Due Today" },
  soon: { bg: "from-orange-600 to-orange-500", label: "Due Soon" },
  upcoming: { bg: "from-primary to-primary/70", label: "Upcoming" },
};

const NextPayment = () => {
  const { payments, ready, error } = useUserData();
  const today = todayISO();
  const next = unpaid(payments)[0];

  if (error) return <Card className="border-destructive/30 bg-destructive/5"><CardContent className="p-5 text-sm text-destructive">{error}</CardContent></Card>;
  if (!ready) return <Skeleton className="h-32" />;

  const status = next ? getStatus(next, today) : null;
  const banner = status && status !== "paid" ? BANNER[status] : null;
  const view = next && banner
    ? { bg: banner.bg, Icon: status === "overdue" ? AlertCircle : Clock }
    : payments.length
      ? { bg: "from-green-700 to-green-600", Icon: CheckCircle2 }
      : { bg: "from-primary to-primary/70", Icon: CalendarPlus };

  return (
    <Link to="/tuition-scheduler" className="block">
      <Card className={`bg-gradient-to-r ${view.bg} text-primary-foreground border-0 shadow-lg hover:shadow-xl transition-shadow`}>
        <CardContent className="p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
          <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center shrink-0"><view.Icon className="h-6 w-6" /></span>
          <div className="flex-1 min-w-0">
            {next && banner ? (
              <>
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-sm whitespace-nowrap">Next Payment</h2>
                  <Badge className="bg-primary-foreground/20 hover:bg-primary-foreground/20 text-primary-foreground border-0 text-[11px] px-1.5 py-0">{banner.label}</Badge>
                </div>
                <p className="text-xl sm:text-2xl font-bold tabular-nums">{formatMoney(next.amount, next.currency)}</p>
                <p className="text-sm truncate">{next.university}</p>
                <p className="text-sm">{formatDate(next.dueDate)} · {describeDue(next.dueDate, today)}</p>
              </>
            ) : (
              <>
                <h2 className="font-semibold">{payments.length ? "You're all caught up" : "Plan your tuition payments"}</h2>
                <p className="text-sm">{payments.length ? "Every scheduled payment is marked as paid." : "Add your due dates and see what's next right here."}</p>
              </>
            )}
          </div>
          <ArrowRight className="h-5 w-5 shrink-0" />
        </CardContent>
      </Card>
    </Link>
  );
};

const SectionTitle = ({ children, to, link }: { children: string; to?: string; link?: string }) => (
  <div className="flex justify-between items-center mb-3">
    <h2 className="text-lg font-semibold">{children}</h2>
    {to && <Link to={to} className="text-primary text-sm font-medium flex items-center gap-1 py-2 -my-2 hover:underline">{link}<ArrowRight className="h-3.5 w-3.5" /></Link>}
  </div>
);

const Home = () => {
  const { user } = useAuth();
  const { data: rates, isLoading } = useRates();

  return (
    <PageShell title={`Hi, ${user?.name.split(" ")[0]}`} description="Your student buddy for money in France.">
      <div className="grid lg:grid-cols-[1fr_22rem] gap-8 items-start">
        <div className="space-y-8 min-w-0">
          <NextPayment />
          <section>
            <SectionTitle>Quick Actions</SectionTitle>
            <div className="grid grid-cols-3 gap-3">
              {quickLinks.map(({ to, icon: Icon, label, iconColor, bg }) => (
                <Link key={to} to={to}>
                  <Card className="bg-card/80 backdrop-blur-sm shadow-sm border-0 hover:shadow-md transition-shadow h-full">
                    <CardContent className="p-3 sm:p-5 flex flex-col items-center gap-2 text-center">
                      <span className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center`}><Icon className={`h-5 w-5 ${iconColor}`} /></span>
                      <span className="font-medium text-xs sm:text-sm leading-tight">{label}</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
          <section>
            <SectionTitle to="/blog" link="View all">Student Guides</SectionTitle>
            <div className="space-y-3">
              {blogPosts.slice(0, 3).map((post) => (
                <Link key={post.id} to={`/blog/${post.id}`} className="block">
                  <Card className="bg-card/80 backdrop-blur-sm shadow-sm border-0 hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0"><BookOpen className="h-5 w-5 text-orange-600" /></span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-medium leading-snug">{post.title}</span>
                        <span className="text-xs text-muted-foreground">{post.category} · {post.readTime}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section>
            <SectionTitle to="/dashboard" link="Details">Today's Rates</SectionTitle>
            <Card className="bg-card/80 backdrop-blur-sm shadow-sm border-0">
              <CardContent className="p-2">
                {rates ? (
                  <ul className="divide-y divide-border">
                    {RATE_CURRENCIES.map((code) => {
                      const { rate, change } = latestRate(rates.history[code]);
                      return (
                        <li key={code} className="flex items-center gap-3 px-3 py-3">
                          <span className="text-xl" aria-hidden>{CURRENCIES[code].flag}</span>
                          <span className="flex-1 text-sm font-medium">{code}</span>
                          <span className="font-semibold tabular-nums">{formatRate(rate)}</span>
                          <RateChange change={change} />
                        </li>
                      );
                    })}
                    <li className="px-3 py-2.5 text-xs text-muted-foreground">For €1 · {formatDate(rates.date)}{rates.stale && " · offline"}</li>
                  </ul>
                ) : isLoading ? (
                  <Skeleton className="h-52" />
                ) : (
                  <p className="px-3 py-10 text-center text-sm text-muted-foreground">Rates aren't available right now.</p>
                )}
              </CardContent>
            </Card>
          </section>
          <Link to="/security" className="block">
            <Card className="bg-gradient-to-r from-primary to-primary/70 text-primary-foreground border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-4 flex items-center gap-3">
                <Shield className="h-8 w-8 shrink-0" />
                <div className="flex-1">
                  <h2 className="font-semibold text-sm">Protect Your Account</h2>
                  <p className="text-xs">Review your security settings and your data.</p>
                </div>
                <ArrowRight className="h-5 w-5" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </PageShell>
  );
};

export default Home;

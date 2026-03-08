
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Calendar, Building2, BookOpen, LineChart, HelpCircle, BookText, Shield, ArrowRight, AlertCircle, Clock } from "lucide-react";
import { differenceInDays, format } from "date-fns";

const blogTopics = [
  { title: "How to Open a French Bank Account as a Student", tag: "Banking", color: "text-primary bg-primary/10" },
  { title: "Understanding CAF & Student Housing Aid", tag: "Finance", color: "text-green-600 bg-green-50" },
  { title: "Best Money Transfer Apps for Students in France", tag: "Transfers", color: "text-purple-600 bg-purple-50" },
];

const quickLinks = [
  { to: "/dashboard", icon: TrendingUp, label: "Exchange Rates", iconColor: "text-primary", bg: "bg-primary/10" },
  { to: "/tuition-scheduler", icon: Calendar, label: "Payments", iconColor: "text-green-600", bg: "bg-green-50" },
  { to: "/currency-forecast", icon: LineChart, label: "Forecast", iconColor: "text-indigo-600", bg: "bg-indigo-50" },
  { to: "/bank-comparison", icon: Building2, label: "Banks", iconColor: "text-purple-600", bg: "bg-purple-50" },
  { to: "/glossary", icon: BookText, label: "Glossary", iconColor: "text-amber-600", bg: "bg-amber-50" },
  { to: "/help", icon: HelpCircle, label: "Help", iconColor: "text-rose-600", bg: "bg-rose-50" },
];

const upcomingPayments = [
  { id: "1", university: "Sorbonne University", amount: 3000, dueDate: new Date("2025-01-15"), currency: "EUR", status: "overdue" },
  { id: "2", university: "Sorbonne University", amount: 3000, dueDate: new Date("2025-04-15"), currency: "EUR", status: "pending" },
] as const;

const Home = () => {
  const now = new Date();

  const nextPayment = upcomingPayments
    .filter((p) => p.status !== ("paid" as string))
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())[0];

  const daysUntilDue = nextPayment ? differenceInDays(nextPayment.dueDate, now) : null;

  const getAlertStyle = () => {
    if (!nextPayment) return { bg: "from-green-500 to-emerald-500", label: "All Caught Up" };
    if (daysUntilDue !== null && daysUntilDue < 0) return { bg: "from-destructive to-destructive/80", label: "Overdue" };
    if (daysUntilDue !== null && daysUntilDue <= 3) return { bg: "from-orange-500 to-amber-500", label: "Due Soon" };
    return { bg: "from-primary to-primary/70", label: "Upcoming" };
  };

  const alertStyle = getAlertStyle();

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-accent/30">
      {/* Header */}
      <div className="bg-card/80 backdrop-blur-md shadow-sm">
        <div className="max-w-md mx-auto px-4 py-5">
          <p className="text-muted-foreground text-sm">Welcome to ForEX</p>
          <h1 className="text-2xl font-bold text-primary">Your student buddy</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 pb-24 space-y-8">
        {/* Payment Alert Banner */}
        {nextPayment && (
          <section>
            <Link to="/tuition-scheduler">
              <Card className={`bg-gradient-to-r ${alertStyle.bg} text-primary-foreground border-0 shadow-lg hover:shadow-xl transition-all`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 flex items-center justify-center shrink-0 mt-0.5">
                      {daysUntilDue !== null && daysUntilDue < 0 ? (
                        <AlertCircle className="h-5 w-5" />
                      ) : (
                        <Clock className="h-5 w-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-sm">Next Payment Due</h3>
                        <Badge className="bg-primary-foreground/20 text-primary-foreground border-0 text-[10px] px-1.5 py-0">
                          {alertStyle.label}
                        </Badge>
                      </div>
                      <p className="text-sm font-bold">{nextPayment.currency} {nextPayment.amount.toLocaleString()}</p>
                      <p className="text-xs opacity-90 mt-0.5">
                        {nextPayment.university} · {format(nextPayment.dueDate, "MMM dd, yyyy")}
                      </p>
                      <p className="text-xs opacity-75 mt-1">
                        {daysUntilDue !== null && daysUntilDue < 0
                          ? `${Math.abs(daysUntilDue)} days overdue`
                          : daysUntilDue === 0
                          ? "Due today!"
                          : `${daysUntilDue} days remaining`}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 opacity-80 shrink-0 mt-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </section>
        )}

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-3">
            {quickLinks.map((item) => (
              <Link key={item.to} to={item.to}>
                <Card className="bg-card/80 backdrop-blur-sm shadow-sm border-0 hover:shadow-md transition-all h-full">
                  <CardContent className="p-3 text-center flex flex-col items-center gap-1.5">
                    <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center`}>
                      <item.icon className={`h-5 w-5 ${item.iconColor}`} />
                    </div>
                    <h3 className="font-medium text-xs leading-tight">{item.label}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Latest Blog Posts */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-foreground">Latest Articles</h2>
            <Link to="/blog" className="text-primary text-sm font-medium flex items-center gap-1">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {blogTopics.map((post, i) => (
              <Link key={i} to="/blog">
                <Card className="bg-card/80 backdrop-blur-sm shadow-sm border-0 hover:shadow-md transition-all">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                      <BookOpen className="h-5 w-5 text-orange-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground leading-snug">{post.title}</p>
                      <span className={`text-xs font-medium mt-1 inline-block px-2 py-0.5 rounded-full ${post.color}`}>
                        {post.tag}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Security Tip */}
        <section>
          <Card className="bg-gradient-to-r from-primary to-primary/70 text-primary-foreground border-0 shadow-lg">
            <CardContent className="p-4 flex items-center gap-3">
              <Shield className="h-8 w-8 opacity-90 shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold text-sm">Protect Your Account</h3>
                <p className="text-xs opacity-80 mt-0.5">Review your security settings and keep your data safe.</p>
              </div>
              <Link to="/security">
                <ArrowRight className="h-5 w-5 opacity-80" />
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Home;

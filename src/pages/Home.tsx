
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Calendar, Building2, BookOpen, LineChart, HelpCircle, BookText, Shield, ArrowRight } from "lucide-react";

const blogTopics = [
  { title: "How to Open a French Bank Account as a Student", tag: "Banking", color: "text-blue-600 bg-blue-50" },
  { title: "Understanding CAF & Student Housing Aid", tag: "Finance", color: "text-green-600 bg-green-50" },
  { title: "Best Money Transfer Apps for Students in France", tag: "Transfers", color: "text-purple-600 bg-purple-50" },
];

const quickLinks = [
  { to: "/dashboard", icon: TrendingUp, label: "Exchange Rates", desc: "Live ForEx monitoring", iconColor: "text-blue-600", bg: "bg-blue-50" },
  { to: "/tuition-scheduler", icon: Calendar, label: "Payment Scheduler", desc: "Manage tuition payments", iconColor: "text-green-600", bg: "bg-green-50" },
  { to: "/currency-forecast", icon: LineChart, label: "Currency Forecast", desc: "Predict exchange rates", iconColor: "text-indigo-600", bg: "bg-indigo-50" },
  { to: "/bank-comparison", icon: Building2, label: "Compare Banks", desc: "Find best bank deals", iconColor: "text-purple-600", bg: "bg-purple-50" },
  { to: "/glossary", icon: BookText, label: "Glossary", desc: "Financial terms explained", iconColor: "text-amber-600", bg: "bg-amber-50" },
  { to: "/help", icon: HelpCircle, label: "Help Center", desc: "FAQs & support", iconColor: "text-rose-600", bg: "bg-rose-50" },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-md mx-auto px-4 py-5">
          <p className="text-muted-foreground text-sm">Welcome to ForEX</p>
          <h1 className="text-2xl font-bold text-primary">Your student buddy</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 pb-24 space-y-8">
        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-3">
            {quickLinks.map((item) => (
              <Link key={item.to} to={item.to}>
                <Card className="bg-white/80 backdrop-blur-sm shadow-sm border-0 hover:shadow-md transition-all h-full">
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
                <Card className="bg-white/80 backdrop-blur-sm shadow-sm border-0 hover:shadow-md transition-all">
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
          <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0 shadow-lg">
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

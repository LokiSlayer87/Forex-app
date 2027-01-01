
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { TrendingUp, Calendar, Building2, BookOpen } from "lucide-react";

const FeaturesSection = () => {
  const { isAuthenticated } = useAuth();
  // These pages need an account, so guests sign in first and then land on the page they chose.
  const appLink = (path: string) => (isAuthenticated ? { to: path } : { to: "/login", state: { from: path } });

  return (
    <div className="py-20 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Everything You Need as an International Student
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From currency monitoring to bank comparison, we've got your financial needs covered.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Exchange Rates</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Follow daily rates for JPY, CNY, USD and INR against the euro. Get alerts when rates hit your target.
              </p>
              <Link {...appLink("/dashboard")} className="block">
                <Button variant="outline" className="w-full">
                  View Rates
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-xl">Tuition Scheduler</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Never miss a tuition payment again. Schedule payments, track progress, and get reminders before due dates.
              </p>
              <Link {...appLink("/tuition-scheduler")} className="block">
                <Button variant="outline" className="w-full">
                  Manage Payments
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Compare Banks</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Find the best bank for international students. Compare fees, services, and student offers side by side.
              </p>
              <Link {...appLink("/bank-comparison")} className="block">
                <Button variant="outline" className="w-full">
                  Compare Banks
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle className="text-xl">Student Life Guide</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Complete guides for international students in France. From visa applications to finding housing.
              </p>
              <Link to="/blog" className="block">
                <Button variant="outline" className="w-full">
                  Read Guides
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;

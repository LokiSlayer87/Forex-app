
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, CreditCard, Building2, BookOpen, Calendar, Menu, Bell, LineChart } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* <Menu className="h-6 w-6 text-gray-700" /> */}
            <Bell className="h-6 w-6 text-gray-700" />
          </div>
          <div className="mt-4">
            <p className="text-gray-600 text-sm">Welcome to ForEX</p>
            <h1 className="text-2xl font-bold text-blue-600">Your student buddy</h1>
          </div>
        </div>
      </div>

      {/* Payment Card */}
      <div className="max-w-md mx-auto px-4 py-6">
        <Card className="bg-gradient-to-r from-red-500 to-orange-500 text-white border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs opacity-80">VISA</div>
                <div className="text-sm opacity-80">Master Card • 6753</div>
              </div>
              <CreditCard className="h-8 w-8 opacity-80" />
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <Link to="/dashboard">
            <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0 hover:shadow-lg transition-all">
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Exchange Rates</h3>
                <p className="text-xs text-gray-600">Live ForEx monitoring</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/tuition-scheduler">
            <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0 hover:shadow-lg transition-all">
              <CardContent className="p-4 text-center">
                <Calendar className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Payment Scheduler</h3>
                <p className="text-xs text-gray-600">Manage tuition payments</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/currency-forecast">
            <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0 hover:shadow-lg transition-all">
              <CardContent className="p-4 text-center">
                <LineChart className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Currency Forecast</h3>
                <p className="text-xs text-gray-600">Predict exchange rates</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/bank-comparison">
            <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0 hover:shadow-lg transition-all">
              <CardContent className="p-4 text-center">
                <Building2 className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Compare Banks</h3>
                <p className="text-xs text-gray-600">Find best bank deals</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/blog">
            <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0 hover:shadow-lg transition-all">
              <CardContent className="p-4 text-center">
                <BookOpen className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Student Guide</h3>
                <p className="text-xs text-gray-600">Life in France tips</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Latest Trends */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Latest Trends</h2>
            <Link to="/dashboard" className="text-blue-600 text-sm">See All</Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-600">EUR vs INR</span>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
                <div className="text-green-600 font-semibold">+ ₹54.33</div>
                <div className="text-xs text-gray-500">22 December 2024</div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-600">EUR vs USD</span>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
                <div className="text-green-600 font-semibold">+ $62.54</div>
                <div className="text-xs text-gray-500">22 December 2024</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Latest Activity */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          
          <div className="space-y-3">
            <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">- $396.85</span>
                      <Badge variant="outline" className="text-xs">From John</Badge>
                    </div>
                    <div className="text-xs text-gray-500">22 December 2024</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">- $45.27</span>
                      <Badge variant="outline" className="text-xs">From Mellony</Badge>
                    </div>
                    <div className="text-xs text-gray-500">21 December 2024</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-white/20">
          <div className="max-w-md mx-auto px-4 py-3">
            <div className="flex justify-around">
              <Link to="/home" className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-blue-600 rounded"></div>
                </div>
                <span className="text-xs text-blue-600">Home</span>
              </Link>
              
              <Link to="/dashboard" className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-gray-600" />
                </div>
                <span className="text-xs text-gray-600">Rates</span>
              </Link>
              
              <Link to="/tuition-scheduler" className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-gray-600" />
                </div>
                <span className="text-xs text-gray-600">Payments</span>
              </Link>

              <Link to="/currency-forecast" className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <LineChart className="w-4 h-4 text-gray-600" />
                </div>
                <span className="text-xs text-gray-600">Forecast</span>
              </Link>
              
              <Link to="/bank-comparison" className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-gray-600" />
                </div>
                <span className="text-xs text-gray-600">Banks</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

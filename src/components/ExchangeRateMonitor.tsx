
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface ExchangeRate {
  pair: string;
  rate: number;
  change: number;
  changePercent: number;
  flag1: string;
  flag2: string;
}

const ExchangeRateMonitor = () => {
  const [rates, setRates] = useState<ExchangeRate[]>([
    { pair: "USD/EUR", rate: 0.8456, change: 0.0023, changePercent: 0.27, flag1: "🇺🇸", flag2: "🇪🇺" },
    { pair: "GBP/USD", rate: 1.2634, change: -0.0045, changePercent: -0.36, flag1: "🇬🇧", flag2: "🇺🇸" },
    { pair: "USD/JPY", rate: 149.23, change: 0.45, changePercent: 0.30, flag1: "🇺🇸", flag2: "🇯🇵" },
    { pair: "EUR/GBP", rate: 0.8723, change: -0.0012, changePercent: -0.14, flag1: "🇪🇺", flag2: "🇬🇧" },
    { pair: "AUD/USD", rate: 0.6587, change: 0.0034, changePercent: 0.52, flag1: "🇦🇺", flag2: "🇺🇸" },
    { pair: "USD/CAD", rate: 1.3456, change: -0.0023, changePercent: -0.17, flag1: "🇺🇸", flag2: "🇨🇦" },
  ]);

  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setRates(prevRates => 
        prevRates.map(rate => ({
          ...rate,
          rate: rate.rate + (Math.random() - 0.5) * 0.01,
          change: (Math.random() - 0.5) * 0.01,
          changePercent: (Math.random() - 0.5) * 1,
        }))
      );
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4" />;
    if (change < 0) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = (change: number) => {
    if (change > 0) return "text-green-600";
    if (change < 0) return "text-red-600";
    return "text-gray-500";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Exchange Rates</h1>
          <p className="text-gray-600 mb-4">Real-time forex rates for international students</p>
          <Badge variant="outline" className="text-xs">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rates.map((rate, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{rate.flag1}</span>
                    <span className="text-lg">{rate.flag2}</span>
                    <span className="text-lg font-semibold">{rate.pair}</span>
                  </div>
                  <div className={`flex items-center ${getTrendColor(rate.change)}`}>
                    {getTrendIcon(rate.change)}
                  </div>
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-gray-900">
                    {rate.rate.toFixed(4)}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${getTrendColor(rate.change)}`}>
                      {rate.change > 0 ? '+' : ''}{rate.change.toFixed(4)}
                    </span>
                    <Badge 
                      variant={rate.changePercent > 0 ? "default" : "destructive"}
                      className={rate.changePercent > 0 ? "bg-green-100 text-green-800" : ""}
                    >
                      {rate.changePercent > 0 ? '+' : ''}{rate.changePercent.toFixed(2)}%
                    </Badge>
                  </div>
                  
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${
                        rate.changePercent > 0 ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ 
                        width: `${Math.min(Math.abs(rate.changePercent) * 10, 100)}%` 
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Student-Friendly Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="text-2xl mb-2">📱</div>
                <h3 className="font-semibold mb-1">Real-time Updates</h3>
                <p className="text-sm text-gray-600">Live exchange rates updated every 5 seconds</p>
              </div>
              <div className="text-center p-4">
                <div className="text-2xl mb-2">💰</div>
                <h3 className="font-semibold mb-1">Student Deals</h3>
                <p className="text-sm text-gray-600">Special rates and reduced fees for students</p>
              </div>
              <div className="text-center p-4">
                <div className="text-2xl mb-2">🏦</div>
                <h3 className="font-semibold mb-1">Banking in English</h3>
                <p className="text-sm text-gray-600">Simple interface designed for international students</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ExchangeRateMonitor;

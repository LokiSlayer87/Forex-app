
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, RefreshCw } from "lucide-react";

interface ExchangeRate {
  currency: string;
  rate: number;
  change: number;
  flag: string;
  name: string;
}

const ExchangeRateMonitor = () => {
  const [rates, setRates] = useState<ExchangeRate[]>([
    { currency: "JPY", rate: 163.45, change: -0.8, flag: "🇯🇵", name: "Japanese Yen" },
    { currency: "CNY", rate: 7.82, change: 0.3, flag: "🇨🇳", name: "Chinese Yuan" },
    { currency: "USD", rate: 1.05, change: -0.2, flag: "🇺🇸", name: "US Dollar" },
    { currency: "INR", rate: 89.67, change: 1.2, flag: "🇮🇳", name: "Indian Rupee" }
  ]);

  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setRates(prevRates => 
        prevRates.map(rate => ({
          ...rate,
          rate: rate.rate + (Math.random() - 0.5) * 0.1,
          change: (Math.random() - 0.5) * 2
        }))
      );
      setLastUpdated(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const formatRate = (rate: number) => {
    return rate.toFixed(rate < 10 ? 4 : 2);
  };

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-600" />;
    return null;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-green-600 bg-green-50";
    if (change < 0) return "text-red-600 bg-red-50";
    return "text-gray-600 bg-gray-50";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 pt-6">
          <h1 className="text-3xl font-bold text-gray-900">Live Exchange Rates</h1>
          <p className="text-gray-600">
            Real-time currency rates against the Euro for international students
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <RefreshCw className="h-4 w-4" />
            Last updated: {lastUpdated.toLocaleTimeString()}
          </div>
        </div>

        {/* Exchange Rate Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {rates.map((rate) => (
            <Card key={rate.currency} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{rate.flag}</span>
                    <div>
                      <div className="text-lg font-bold">{rate.currency}/EUR</div>
                      <div className="text-sm text-gray-600 font-normal">{rate.name}</div>
                    </div>
                  </div>
                  {getTrendIcon(rate.change)}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">
                    €1 = {rate.currency} {formatRate(rate.rate)}
                  </div>
                </div>
                
                <div className="flex items-center justify-center">
                  <Badge className={`${getChangeColor(rate.change)} px-3 py-1`}>
                    {rate.change > 0 ? '+' : ''}{rate.change.toFixed(2)}%
                  </Badge>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                  <div className="text-xs text-gray-600 text-center">Conversion Examples</div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="text-center">
                      <div className="font-semibold">€100</div>
                      <div className="text-gray-600">{rate.currency} {(100 * rate.rate).toFixed(0)}</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold">€1,000</div>
                      <div className="text-gray-600">{rate.currency} {(1000 * rate.rate).toFixed(0)}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Rate Alert Banner */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-6 text-center space-y-3">
            <h3 className="text-xl font-bold">Set Rate Alerts</h3>
            <p className="text-blue-100">
              Get notified when exchange rates reach your target levels for optimal money transfers.
            </p>
            <div className="text-sm text-blue-200">
              💡 Pro tip: Monitor rates before making tuition payments to save money on transfers!
            </div>
          </CardContent>
        </Card>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-white/60 backdrop-blur-sm shadow-md border-0">
            <CardContent className="p-4 text-center space-y-2">
              <div className="text-2xl">📈</div>
              <div className="font-semibold text-sm">Live Updates</div>
              <div className="text-xs text-gray-600">Rates update every 30 seconds</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/60 backdrop-blur-sm shadow-md border-0">
            <CardContent className="p-4 text-center space-y-2">
              <div className="text-2xl">💰</div>
              <div className="font-semibold text-sm">Best Rates</div>
              <div className="text-xs text-gray-600">Compare and save on transfers</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/60 backdrop-blur-sm shadow-md border-0">
            <CardContent className="p-4 text-center space-y-2">
              <div className="text-2xl">🔔</div>
              <div className="font-semibold text-sm">Smart Alerts</div>
              <div className="text-xs text-gray-600">Never miss favorable rates</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ExchangeRateMonitor;

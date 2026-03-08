
import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, TrendingDown, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CLOUD_FUNCTION_URL = `https://xexneznbjfaxpgtknbft.supabase.co/functions/v1/get-forex-rates`;

interface ExchangeRate {
  currency: string;
  rate: number;
  change: number;
  flag: string;
  name: string;
}

const CURRENCY_META: Record<string, { flag: string; name: string }> = {
  JPY: { flag: "🇯🇵", name: "Japanese Yen" },
  CNY: { flag: "🇨🇳", name: "Chinese Yuan" },
  USD: { flag: "🇺🇸", name: "US Dollar" },
  INR: { flag: "🇮🇳", name: "Indian Rupee" },
};

const ExchangeRateMonitor = () => {
  const [rates, setRates] = useState<ExchangeRate[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isLive, setIsLive] = useState(true);
  const { toast } = useToast();

  const fetchRates = useCallback(async (showRefreshState = false) => {
    if (showRefreshState) setRefreshing(true);
    try {
      const response = await fetch(CLOUD_FUNCTION_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();

      const mapped: ExchangeRate[] = data.rates.map((r: { currency: string; rate: number; change: number }) => ({
        ...r,
        flag: CURRENCY_META[r.currency]?.flag || "🏳️",
        name: CURRENCY_META[r.currency]?.name || r.currency,
      }));

      setRates(mapped);
      setLastUpdated(new Date());
      setIsLive(true);
    } catch (err) {
      console.error("Failed to fetch rates:", err);
      setIsLive(false);
      if (rates.length === 0) {
        setRates([
          { currency: "JPY", rate: 163.45, change: 0, flag: "🇯🇵", name: "Japanese Yen" },
          { currency: "CNY", rate: 7.82, change: 0, flag: "🇨🇳", name: "Chinese Yuan" },
          { currency: "USD", rate: 1.05, change: 0, flag: "🇺🇸", name: "US Dollar" },
          { currency: "INR", rate: 89.67, change: 0, flag: "🇮🇳", name: "Indian Rupee" },
        ]);
      }
      toast({
        title: "Rate update failed",
        description: "Using cached rates. Will retry shortly.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [rates.length, toast]);

  useEffect(() => {
    fetchRates();
    const interval = setInterval(() => fetchRates(), 60000);
    return () => clearInterval(interval);
  }, [fetchRates]);

  const formatRate = (rate: number) => {
    return rate.toFixed(rate < 10 ? 4 : 2);
  };

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-destructive" />;
    return null;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-green-600 bg-green-50";
    if (change < 0) return "text-destructive bg-destructive/10";
    return "text-muted-foreground bg-muted";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary to-accent/30 px-3 sm:px-4 py-4 pb-24">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 pt-6">
          <h1 className="text-3xl font-bold text-foreground">Live Exchange Rates</h1>
          <p className="text-muted-foreground">
            Real-time currency rates against the Euro for international students
          </p>
          <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              {isLive ? (
                <Wifi className="h-4 w-4 text-green-500" />
              ) : (
                <WifiOff className="h-4 w-4 text-destructive" />
              )}
              <span>{isLive ? "Live" : "Offline"}</span>
            </div>
            {lastUpdated && (
              <span>Updated: {lastUpdated.toLocaleTimeString()}</span>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => fetchRates(true)}
              disabled={refreshing}
              className="h-8 px-2"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>

        {/* Exchange Rate Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
                  <CardHeader className="pb-3">
                    <Skeleton className="h-10 w-3/4" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Skeleton className="h-8 w-1/2 mx-auto" />
                    <Skeleton className="h-6 w-1/4 mx-auto" />
                    <Skeleton className="h-16 w-full" />
                  </CardContent>
                </Card>
              ))
            : rates.map((rate) => (
                <Card key={rate.currency} className="bg-card/80 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{rate.flag}</span>
                        <div>
                          <div className="text-lg font-bold">{rate.currency}/EUR</div>
                          <div className="text-sm text-muted-foreground font-normal">{rate.name}</div>
                        </div>
                      </div>
                      {getTrendIcon(rate.change)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground">
                        €1 = {rate.currency} {formatRate(rate.rate)}
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <Badge className={`${getChangeColor(rate.change)} px-3 py-1`}>
                        {rate.change > 0 ? "+" : ""}{rate.change.toFixed(2)}%
                      </Badge>
                      <span className="text-xs text-muted-foreground">vs previous day</span>
                    </div>

                    <div className="bg-muted rounded-lg p-3 space-y-2">
                      <div className="text-xs text-muted-foreground text-center">Conversion Examples</div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center">
                          <div className="font-semibold">€100</div>
                          <div className="text-muted-foreground">{rate.currency} {(100 * rate.rate).toFixed(0)}</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">€1,000</div>
                          <div className="text-muted-foreground">{rate.currency} {(1000 * rate.rate).toFixed(0)}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
        </div>

        {/* Rate Alert Banner */}
        <Card className="bg-gradient-to-r from-primary to-primary/70 text-primary-foreground border-0">
          <CardContent className="p-6 text-center space-y-3">
            <h3 className="text-xl font-bold">Set Rate Alerts</h3>
            <p className="text-primary-foreground/80">
              Get notified when exchange rates reach your target levels for optimal money transfers.
            </p>
            <div className="text-sm text-primary-foreground/60">
              💡 Pro tip: Monitor rates before making tuition payments to save money on transfers!
            </div>
          </CardContent>
        </Card>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="bg-card/60 backdrop-blur-sm shadow-md border-0">
            <CardContent className="p-4 text-center space-y-2">
              <div className="text-2xl">📈</div>
              <div className="font-semibold text-sm">Live Updates</div>
              <div className="text-xs text-muted-foreground">Rates refresh every 60 seconds</div>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm shadow-md border-0">
            <CardContent className="p-4 text-center space-y-2">
              <div className="text-2xl">💰</div>
              <div className="font-semibold text-sm">ECB Rates</div>
              <div className="text-xs text-muted-foreground">European Central Bank data</div>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm shadow-md border-0">
            <CardContent className="p-4 text-center space-y-2">
              <div className="text-2xl">🔔</div>
              <div className="font-semibold text-sm">Smart Alerts</div>
              <div className="text-xs text-muted-foreground">Never miss favorable rates</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ExchangeRateMonitor;

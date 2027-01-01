import { useState } from "react";
import { toast } from "sonner";
import { RefreshCw, Wifi, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import PageShell from "@/components/layout/PageShell";
import RateAlertsCard from "@/components/rates/RateAlertsCard";
import RateChange from "@/components/rates/RateChange";
import RatesError from "@/components/rates/RatesError";
import Sparkline from "@/components/rates/Sparkline";
import { useRates } from "@/hooks/useRates";
import { formatDate } from "@/lib/dates";
import { CURRENCIES, formatRate } from "@/lib/money";
import { latestRate, RATE_CURRENCIES } from "@/services/ratesService";

const ExchangeRateMonitor = () => {
  const { data, isLoading, isFetching, refetch } = useRates();
  const [euros, setEuros] = useState("1000");
  const amount = Math.max(0, Number(euros) || 0);

  const handleRefresh = async () => {
    const { data: fresh } = await refetch();
    if (fresh && !fresh.stale) toast.success("Rates are up to date");
    else toast.error("Couldn't reach the rates service");
  };

  return (
    <PageShell
      title="Exchange Rates"
      description="European Central Bank rates against the euro, updated every working day."
      actions={data && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {data.stale ? <WifiOff className="h-4 w-4 text-destructive" /> : <Wifi className="h-4 w-4 text-green-600" />}
          <span>{data.stale ? "Offline, saved rates from" : "Rates of"} {formatDate(data.date)}</span>
          <Button variant="ghost" size="icon" onClick={handleRefresh} disabled={isFetching} aria-label="Refresh rates">
            <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
          </Button>
        </div>
      )}
    >
      {isLoading ? (
        <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">{RATE_CURRENCIES.map((c) => <Skeleton key={c} className="h-60" />)}</div>
      ) : !data ? (
        <RatesError onRetry={() => refetch()} retrying={isFetching} />
      ) : (
        <>
          <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
            <CardContent className="p-4 sm:p-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Label htmlFor="euros" className="text-base font-semibold">Convert</Label>
              <div className="relative w-44">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">€</span>
                <Input id="euros" type="number" inputMode="decimal" min="0" step="any" className="pl-8 font-semibold" value={euros} onChange={(e) => setEuros(e.target.value)} />
              </div>
              <p className="text-sm text-muted-foreground">The result shows on each card below.</p>
            </CardContent>
          </Card>

          <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
            {RATE_CURRENCIES.map((code) => {
              const points = data.history[code];
              const { rate, change } = latestRate(points);
              return (
                <Card key={code} className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
                  <CardContent className="p-4 sm:p-6 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl" aria-hidden>{CURRENCIES[code].flag}</span>
                        <div>
                          <h2 className="font-bold">EUR/{code}</h2>
                          <p className="text-sm text-muted-foreground">{CURRENCIES[code].name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <RateChange change={change} />
                        <p className="text-xs text-muted-foreground mt-1">vs previous day</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 items-end">
                      <div>
                        <p className="text-xs text-muted-foreground">€1 =</p>
                        <p className="text-2xl sm:text-3xl font-bold tabular-nums">{formatRate(rate)}</p>
                      </div>
                      <div>
                        <Sparkline points={points.slice(-30)} currency={CURRENCIES[code].name} />
                        <p className="text-xs text-muted-foreground text-center">Last 30 working days</p>
                      </div>
                    </div>
                    <div className="bg-muted rounded-lg px-3 py-2.5 flex flex-wrap justify-between gap-x-3 text-sm">
                      <span className="text-muted-foreground">€{amount.toLocaleString("en-US")} is</span>
                      <span className="font-semibold tabular-nums">
                        {code} {(amount * rate).toLocaleString("en-US", { maximumFractionDigits: CURRENCIES[code].decimals })}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <RateAlertsCard rates={data} />
          <p className="text-xs text-muted-foreground">These are reference rates. Banks and transfer services add their own margin or fee, so compare the final amount before you send money.</p>
        </>
      )}
    </PageShell>
  );
};

export default ExchangeRateMonitor;

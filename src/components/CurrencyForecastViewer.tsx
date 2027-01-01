import { useMemo, useState } from "react";
import { addDays, subDays } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import PageShell from "@/components/layout/PageShell";
import RatesError from "@/components/rates/RatesError";
import ForecastChart from "@/components/forecast/ForecastChart";
import ForecastForm from "@/components/forecast/ForecastForm";
import ForecastTable from "@/components/forecast/ForecastTable";
import { useRates } from "@/hooks/useRates";
import { formatDate, toISODate } from "@/lib/dates";
import { forecastRates } from "@/lib/forecast";
import type { RateCurrency } from "@/services/ratesService";

const CurrencyForecastViewer = () => {
  const { data, isLoading, isFetching, refetch } = useRates();
  const [currency, setCurrency] = useState<RateCurrency>("INR");
  const [endDate, setEndDate] = useState(() => toISODate(addDays(new Date(), 10)));
  const [showHistory, setShowHistory] = useState(false);

  const minDate = toISODate(addDays(new Date(), 1));
  const maxDate = toISODate(addDays(new Date(), 15));
  const validDate = endDate >= minDate && endDate <= maxDate;
  const pair = `EUR/${currency}`;

  const forecast = useMemo(() => {
    if (!data || !validDate) return [];
    try {
      return forecastRates(data.history[currency], endDate);
    } catch {
      return [];
    }
  }, [data, currency, endDate, validDate]);

  // By default only the two days before today are drawn, plus always the last published rate.
  const allHistory = data?.history[currency] ?? [];
  const recent = allHistory.filter((p) => p.date >= toISODate(subDays(new Date(), 2)));
  const history = showHistory ? allHistory.slice(-30) : recent.length ? recent : allHistory.slice(-1);

  return (
    <PageShell title="Currency Forecast Viewer" description="See where an exchange rate may go over the next two weeks.">
      <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3">
        <p className="text-xs sm:text-sm text-destructive font-medium">
          ⚠️ Disclaimer: The forecasts provided are estimates for informational purposes only. We are not responsible for any financial decisions made based on this data. All investment and currency exchange decisions are entirely your own responsibility.
        </p>
      </div>

      {isLoading ? (
        <div className="grid lg:grid-cols-[20rem_1fr] gap-6"><Skeleton className="h-80" /><Skeleton className="h-96" /></div>
      ) : !data ? (
        <RatesError onRetry={() => refetch()} retrying={isFetching} />
      ) : (
        <div className="grid lg:grid-cols-[20rem_1fr] gap-6 items-start">
          <div className="space-y-6">
            <ForecastForm {...{ currency, setCurrency, endDate, setEndDate, minDate, maxDate, showHistory, setShowHistory }} />
            <Card className="bg-card/60 border-0 shadow-md hidden lg:block"><CardContent className="p-5">{explanation(data.date)}</CardContent></Card>
          </div>
          {forecast.length > 0 ? (
            <div className="space-y-6 min-w-0">
              <ForecastChart pair={pair} history={history} forecast={forecast} />
              <ForecastTable pair={pair} forecast={forecast} />
              <Card className="bg-card/60 border-0 shadow-md lg:hidden"><CardContent className="p-5">{explanation(data.date)}</CardContent></Card>
            </div>
          ) : (
            <Card className="bg-card/80 border-0 shadow-lg">
              <CardContent className="py-16 text-center text-sm text-muted-foreground">
                {validDate ? "There are no working days in this period. Choose a later date." : `Choose a date from ${formatDate(minDate)} to ${formatDate(maxDate)}.`}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </PageShell>
  );
};

const explanation = (date: string) => (
  <div className="space-y-2 text-sm text-muted-foreground">
    <h2 className="font-semibold text-foreground">How this is calculated</h2>
    <p>The forecast continues the recent trend in European Central Bank rates, up to {formatDate(date)}, and lets it fade over time.</p>
    <p>The likely range is where the rate should land about 8 times out of 10 if it keeps moving as much as it has lately.</p>
  </div>
);

export default CurrencyForecastViewer;

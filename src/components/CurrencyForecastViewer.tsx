import React, { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { fetchForecast, ForecastPoint } from "@/services/forecastService";
import ForecastHeader from "./forecast/ForecastHeader";
import ForecastForm from "./forecast/ForecastForm";
import ForecastChart from "./forecast/ForecastChart";
import ForecastTable from "./forecast/ForecastTable";
import { Card, CardContent } from "@/components/ui/card";
import { Loader } from "lucide-react";

const CurrencyForecastViewer = () => {
  const today = new Date().toISOString().split("T")[0];
  const [selectedPair, setSelectedPair] = useState<string>("");
  const [startDate, setStartDate] = useState<string>(today);
  const [endDate, setEndDate] = useState<string>("");
  const [forecastData, setForecastData] = useState<ForecastPoint[]>([]);
  const [historicalData, setHistoricalData] = useState<ForecastPoint[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Min = tomorrow, Max = 15 days from today
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateString = minDate.toISOString().split("T")[0];
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 15);
  const maxDateString = maxDate.toISOString().split("T")[0];

  const validateForm = () => {
    if (!selectedPair) {
      toast({ title: "Missing Information", description: "Please select a currency pair.", variant: "destructive" });
      return false;
    }
    if (!startDate || !endDate) {
      toast({ title: "Missing Information", description: "Please select both start and end dates.", variant: "destructive" });
      return false;
    }
    if (new Date(endDate) <= new Date(today)) {
      toast({ title: "Invalid Date Range", description: "To date must be after today.", variant: "destructive" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setForecastData([]);
    setHistoricalData([]);

    try {
      const result = await fetchForecast({ currency: selectedPair, startDate, endDate });
      setHistoricalData(result.historical);
      setForecastData(result.forecast);
      toast({ title: "Forecast Complete", description: `Generated ${result.forecast.length} predictions for ${selectedPair}.` });
    } catch (error: any) {
      console.error("Forecast error:", error);
      const message = error.message || "Failed to generate forecast.";
      if (message === "RATE_LIMITED" || message.includes("429")) {
        toast({ title: "Rate Limited", description: "Too many requests. Please wait a moment and try again.", variant: "destructive" });
      } else if (message === "PAYMENT_REQUIRED" || message.includes("402")) {
        toast({ title: "Credits Required", description: "AI credits are depleted. Please add funds.", variant: "destructive" });
      } else {
        toast({ title: "Forecast Error", description: message, variant: "destructive" });
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Filter historical data to only 2 days before current date
  const twoDaysAgo = new Date();
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
  const twoDaysAgoStr = twoDaysAgo.toISOString().split("T")[0];

  const recentHistorical = historicalData.filter((d) => d.date >= twoDaysAgoStr);

  const allData = [
    ...recentHistorical.map((d) => ({ id: 0, date: d.date, value: d.value, currency: d.currency })),
    ...forecastData.map((d, i) => ({ id: i + 1, date: d.date, value: d.value, currency: d.currency })),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-accent/30">
      <ForecastHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24">
        <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3 mb-6">
          <p className="text-xs sm:text-sm text-destructive font-medium">
            ⚠️ Disclaimer: The forecasts provided are AI-generated estimates for informational purposes only. We are not responsible for any financial decisions made based on this data. All investment and currency exchange decisions are entirely your own responsibility.
          </p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6 mb-6">
          <div className="w-full">
            <ForecastForm
              selectedPair={selectedPair}
              setSelectedPair={setSelectedPair}
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              minDateString={minDateString}
              maxDateString={maxDateString}
            />
          </div>

          <div className="w-full">
            {isLoading ? (
              <Card className="bg-card/80 backdrop-blur-sm shadow-md border-0 h-full">
                <CardContent className="p-6 lg:p-8 text-center flex flex-col justify-center h-full min-h-[300px]">
                  <Loader className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
                  <h3 className="text-lg font-semibold mb-2">Generating Forecast</h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    Fetching historical data and generating AI-powered predictions...
                  </p>
                  <div className="bg-primary/10 rounded-lg p-3">
                    <p className="text-sm text-primary">
                      Currency: <span className="font-semibold">{selectedPair}</span>
                    </p>
                    <p className="text-sm text-primary">
                      Period: {startDate} to {endDate}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <ForecastChart data={allData} />
            )}
          </div>
        </div>

        <div className="w-full">
          <ForecastTable data={allData} />
        </div>
      </div>
    </div>
  );
};

export default CurrencyForecastViewer;

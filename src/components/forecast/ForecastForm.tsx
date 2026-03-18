
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ForecastFormProps {
  selectedPair: string;
  setSelectedPair: (value: string) => void;
  startDate: string;
  setStartDate: (value: string) => void;
  endDate: string;
  setEndDate: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  minDateString: string;
  maxDateString: string;
}

const ForecastForm = ({
  selectedPair,
  setSelectedPair,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onSubmit,
  isLoading,
  minDateString,
  maxDateString
}: ForecastFormProps) => {
  const currencyPairs = [
    { value: "EURINR", label: "EUR/INR" },
    { value: "EURUSD", label: "EUR/USD" },
    { value: "EURCNH", label: "EUR/CNH" },
    { value: "EURJPY", label: "EUR/JPY" }
  ];

  return (
    <Card className="bg-card/80 backdrop-blur-sm shadow-md border-0 h-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Forecast Parameters</CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currency-pair" className="text-sm font-medium">
              Select Currency Pair
            </Label>
            <Select value={selectedPair} onValueChange={setSelectedPair}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose currency pair" />
              </SelectTrigger>
              <SelectContent>
                {currencyPairs.map((pair) => (
                  <SelectItem key={pair.value} value={pair.value}>
                    {pair.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-date" className="text-sm font-medium">
                From Date
              </Label>
              <Input
                id="start-date"
                type="date"
                value={startDate}
                readOnly
                disabled
                className="w-full bg-muted cursor-not-allowed"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="end-date" className="text-sm font-medium">
                To Date
              </Label>
              <Input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                min={minDateString}
                max={maxDateString}
                className="w-full"
              />
            </div>
          </div>

          <p className="text-xs text-muted-foreground italic">
            ⚠️ The further the selected date, the lesser the forecast accuracy.
          </p>

          <Button type="submit" className="w-full" disabled={isLoading || !selectedPair}>
            {isLoading ? "Submitting..." : "View Predictions"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ForecastForm;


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
  minDateString
}: ForecastFormProps) => {
  const currencyPairs = [
    { value: "EURINR", label: "EUR/INR" },
    { value: "EURUSD", label: "EUR/USD" },
    { value: "EURCNH", label: "EUR/CNH" },
    { value: "EURJPY", label: "EUR/JPY" }
  ];

  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Forecast Parameters</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <Label htmlFor="currency-pair">Select Currency Pair</Label>
            <Select value={selectedPair} onValueChange={setSelectedPair}>
              <SelectTrigger>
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

          <div>
            <Label htmlFor="start-date">From Date</Label>
            <Input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              min={minDateString}
              max={endDate}
            />
          </div>

          <div>
            <Label htmlFor="end-date">To Date</Label>
            <Input
              id="end-date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? "Submitting..." : "View Predictions"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ForecastForm;

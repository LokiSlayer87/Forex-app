import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { addDays } from "date-fns";
import { toISODate } from "@/lib/dates";
import { CURRENCIES } from "@/lib/money";
import { RATE_CURRENCIES, type RateCurrency } from "@/services/ratesService";

interface ForecastFormProps {
  currency: RateCurrency;
  setCurrency: (value: RateCurrency) => void;
  endDate: string;
  setEndDate: (value: string) => void;
  minDate: string;
  maxDate: string;
  showHistory: boolean;
  setShowHistory: (value: boolean) => void;
}

const ForecastForm = ({ currency, setCurrency, endDate, setEndDate, minDate, maxDate, showHistory, setShowHistory }: ForecastFormProps) => (
  <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
    <CardHeader className="pb-4"><CardTitle className="text-lg">Forecast Parameters</CardTitle></CardHeader>
    <CardContent className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="currency-pair">Currency Pair</Label>
        <Select value={currency} onValueChange={(v) => setCurrency(v as RateCurrency)}>
          <SelectTrigger id="currency-pair"><SelectValue /></SelectTrigger>
          <SelectContent>
            {RATE_CURRENCIES.map((code) => (
              <SelectItem key={code} value={code}>{CURRENCIES[code].flag} EUR/{code}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="end-date">Forecast Until</Label>
        <div className="grid grid-cols-3 gap-2">
          {[5, 10, 15].map((days) => {
            const value = toISODate(addDays(new Date(), days));
            return (
              <Button key={days} type="button" size="sm" variant={endDate === value ? "default" : "outline"} aria-pressed={endDate === value} onClick={() => setEndDate(value)}>
                {days} days
              </Button>
            );
          })}
        </div>
        <Input id="end-date" type="date" value={endDate} min={minDate} max={maxDate} onChange={(e) => setEndDate(e.target.value)} />
        <p className="text-xs text-muted-foreground">Up to 15 days ahead. The further the date, the less accurate the forecast.</p>
      </div>
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor="show-history">Show last 30 working days</Label>
        <Switch id="show-history" checked={showHistory} onCheckedChange={setShowHistory} />
      </div>
    </CardContent>
  </Card>
);

export default ForecastForm;

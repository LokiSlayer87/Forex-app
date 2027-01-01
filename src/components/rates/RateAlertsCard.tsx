import { useState } from "react";
import { toast } from "sonner";
import { Bell, BellRing, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { errorMessage } from "@/lib/errors";
import { CURRENCIES, formatRate } from "@/lib/money";
import { isAlertReached, type RateAlert } from "@/lib/rateAlerts";
import { useUserData } from "@/hooks/useUserData";
import { addToList, removeFromList, saveProfile } from "@/lib/userStore";
import { latestRate, RATE_CURRENCIES, type RateCurrency, type RateData } from "@/services/ratesService";

const RateAlertsCard = ({ rates }: { rates: RateData }) => {
  const { uid, profile, ready } = useUserData();
  const [currency, setCurrency] = useState<RateCurrency>("INR");
  const [direction, setDirection] = useState<RateAlert["direction"]>("above");
  const [target, setTarget] = useState("");
  const [saving, setSaving] = useState(false);
  const current = latestRate(rates.history[currency]).rate;

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(target);
    if (!uid || !(value > 0)) return;
    const alert: RateAlert = { id: crypto.randomUUID(), currency, direction, target: value };
    if (isAlertReached(alert, current)) {
      toast.error(`€1 is already ${direction} ${formatRate(value)} ${currency}`, { description: `It's ${formatRate(current)} now.` });
      return;
    }
    setSaving(true);
    try {
      await addToList(uid, "rateAlerts", alert);
      if (!profile.reminders.forexAlert) await saveProfile(uid, { reminders: { ...profile.reminders, forexAlert: true } });
      setTarget("");
      toast.success("Rate alert saved", { description: "You'll see it under the bell when the rate gets there." });
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = (alert: RateAlert) =>
    removeFromList(uid!, "rateAlerts", alert).catch((error) => toast.error(errorMessage(error)));

  return (
    <Card className="bg-gradient-to-r from-primary to-primary/70 text-primary-foreground border-0 shadow-lg">
      <CardContent className="p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-xl font-bold">Set Rate Alerts</h2>
          <p className="text-sm text-primary-foreground/90">Pick a target and ForEX tells you when the rate reaches it, so you can time your transfers.</p>
        </div>
        <form onSubmit={handleAdd} className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] gap-3 items-end text-foreground">
          <div className="space-y-1.5">
            <Label htmlFor="alert-currency" className="text-primary-foreground">When €1 in</Label>
            <Select value={currency} onValueChange={(v) => setCurrency(v as RateCurrency)}>
              <SelectTrigger id="alert-currency" className="bg-card"><SelectValue /></SelectTrigger>
              <SelectContent>
                {RATE_CURRENCIES.map((code) => <SelectItem key={code} value={code}>{CURRENCIES[code].flag} {code}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="alert-direction" className="text-primary-foreground">goes</Label>
            <Select value={direction} onValueChange={(v) => setDirection(v as RateAlert["direction"])}>
              <SelectTrigger id="alert-direction" className="bg-card"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="above">above</SelectItem>
                <SelectItem value="below">below</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="alert-target" className="text-primary-foreground">Target rate</Label>
            <Input id="alert-target" type="number" inputMode="decimal" min="0" step="any" required className="bg-card" placeholder={formatRate(current)} value={target} onChange={(e) => setTarget(e.target.value)} />
          </div>
          <Button type="submit" variant="secondary" disabled={saving || !ready}><Bell className="h-4 w-4 mr-2" />Add alert</Button>
        </form>

        {profile.rateAlerts.length > 0 && (
          <ul className="grid sm:grid-cols-2 gap-2">
            {profile.rateAlerts.map((alert) => {
              const reached = isAlertReached(alert, latestRate(rates.history[alert.currency]).rate);
              return (
                <li key={alert.id} className="flex items-center gap-3 rounded-lg bg-primary-foreground/15 pl-3 pr-1 py-1">
                  {reached ? <BellRing className="h-4 w-4 shrink-0" /> : <Bell className="h-4 w-4 shrink-0 opacity-70" />}
                  <span className="text-sm flex-1">
                    {CURRENCIES[alert.currency].flag} {alert.currency} {alert.direction} <strong className="tabular-nums">{formatRate(alert.target)}</strong>
                    {reached && " · Reached"}
                  </span>
                  <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-primary-foreground/20 hover:text-primary-foreground" onClick={() => handleRemove(alert)} aria-label={`Delete ${alert.currency} alert`}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default RateAlertsCard;

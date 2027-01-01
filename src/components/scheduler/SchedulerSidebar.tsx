import { toast } from "sonner";
import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { errorMessage } from "@/lib/errors";
import { downloadFile } from "@/lib/files";
import { formatMoney } from "@/lib/money";
import { buildCalendar, type Payment, type ReminderSettings, totalsByCurrency, unpaid } from "@/lib/payments";
import { saveProfile } from "@/lib/userStore";

const SWITCHES: { key: keyof ReminderSettings; label: string }[] = [
  { key: "threeDays", label: "3 days before" },
  { key: "oneDay", label: "1 day before" },
  { key: "dayOf", label: "Day of payment" },
  { key: "forexAlert", label: "Forex rate alerts" },
];

export const ProgressCard = ({ payments }: { payments: Payment[] }) => (
  <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
    <CardHeader className="pb-3"><CardTitle className="text-lg">Payment Progress</CardTitle></CardHeader>
    <CardContent className="space-y-5">
      {totalsByCurrency(payments).map(({ currency, paid, total, remaining, percent }) => (
        <div key={currency} className="space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-xl font-bold tabular-nums">{formatMoney(paid, currency)}</p>
            <p className="text-sm text-muted-foreground tabular-nums">of {formatMoney(total, currency)}</p>
          </div>
          <Progress value={percent} className="h-3" aria-label={`${currency} paid`} />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{percent}% complete</span>
            <span className="tabular-nums">{formatMoney(remaining, currency)} left</span>
          </div>
        </div>
      ))}
    </CardContent>
  </Card>
);

export const RemindersCard = ({ uid, payments, reminders }: { uid: string; payments: Payment[]; reminders: ReminderSettings }) => {
  const hasUnpaid = unpaid(payments).length > 0;

  const handleChange = (key: keyof ReminderSettings, checked: boolean) =>
    saveProfile(uid, { reminders: { ...reminders, [key]: checked } }).catch((e) => toast.error(errorMessage(e)));

  const handleExport = () => {
    downloadFile(buildCalendar(payments, reminders), "tuition-payments.ics", "text/calendar;charset=utf-8");
    toast.success("Calendar file downloaded", { description: "Open it to add your due dates and reminders to your calendar." });
  };

  return (
    <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Reminders & Alerts</CardTitle>
        <p className="text-sm text-muted-foreground">Shown under the bell when you open ForEX.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {SWITCHES.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between">
            <Label htmlFor={key}>{label}</Label>
            <Switch id={key} checked={reminders[key]} onCheckedChange={(checked) => handleChange(key, checked)} />
          </div>
        ))}
        <div className="pt-4 border-t border-border space-y-2">
          <Button variant="outline" className="w-full" onClick={handleExport} disabled={!hasUnpaid}>
            <CalendarPlus className="h-4 w-4 mr-2" />Add to my calendar
          </Button>
          <p className="text-xs text-muted-foreground">
            Your phone's calendar can remind you even when ForEX is closed. Download again after you change your payments.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

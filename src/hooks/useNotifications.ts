import { todayISO } from "@/lib/dates";
import { describeDue, getStatus, needsReminder, unpaid } from "@/lib/payments";
import { formatMoney, formatRate } from "@/lib/money";
import { isAlertReached } from "@/lib/rateAlerts";
import { latestRate } from "@/services/ratesService";
import { useRates } from "./useRates";
import { useUserData } from "./useUserData";

export interface Notification {
  id: string;
  kind: "overdue" | "due" | "rate";
  title: string;
  detail: string;
  to: string;
}

export function useNotifications(): Notification[] {
  const { profile, payments } = useUserData();
  const { data: rates } = useRates();
  const today = todayISO();

  const due = unpaid(payments)
    .filter((p) => needsReminder(p, profile.reminders, today))
    .map((p): Notification => ({
      id: p.id,
      kind: getStatus(p, today) === "overdue" ? "overdue" : "due",
      title: `${p.university}: ${formatMoney(p.amount, p.currency)}`,
      detail: describeDue(p.dueDate, today),
      to: "/tuition-scheduler",
    }));

  const reached = !rates || !profile.reminders.forexAlert ? [] : profile.rateAlerts.flatMap((alert): Notification[] => {
    const { rate } = latestRate(rates.history[alert.currency]);
    if (!isAlertReached(alert, rate)) return [];
    return [{
      id: alert.id,
      kind: "rate",
      title: `€1 = ${alert.currency} ${formatRate(rate)}`,
      detail: `Your alert: ${alert.direction} ${formatRate(alert.target)}`,
      to: "/dashboard",
    }];
  });

  return [...due, ...reached];
}

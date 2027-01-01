import { addDays, addMonths, parseISO } from "date-fns";
import { daysBetween, toISODate } from "./dates";
import { CURRENCIES, type Currency, formatMoney } from "./money";

export interface Payment {
  id: string;
  /** Instalments created together share a planId. */
  planId: string;
  university: string;
  amount: number;
  currency: Currency;
  dueDate: string;
  paidDate: string | null;
  installment: number;
  installments: number;
  notes: string;
  hasReceipt: boolean;
}

export type NewPayment = Omit<Payment, "id">;
export type PaymentStatus = "paid" | "overdue" | "today" | "soon" | "upcoming";
export type Frequency = "monthly" | "quarterly" | "semester" | "custom";

export interface ReminderSettings {
  threeDays: boolean;
  oneDay: boolean;
  dayOf: boolean;
  forexAlert: boolean;
}

export const MAX_INSTALLMENTS = 36;

export const FREQUENCIES: Record<Frequency, string> = {
  monthly: "Every month",
  quarterly: "Every 3 months",
  semester: "Every 6 months",
  custom: "Custom interval",
};

const MONTHS: Record<Exclude<Frequency, "custom">, number> = { monthly: 1, quarterly: 3, semester: 6 };

/** Splits exactly: the parts always add up to the total, with leftover cents on the first ones. */
export function splitAmount(total: number, count: number, decimals: number): number[] {
  const factor = 10 ** decimals;
  const units = Math.round(total * factor);
  const base = Math.floor(units / count);
  const extra = units - base * count;
  return Array.from({ length: count }, (_, i) => (base + (i < extra ? 1 : 0)) / factor);
}

export interface PlanInput {
  total: number;
  currency: Currency;
  count: number;
  frequency: Frequency;
  customDays: number;
  firstDate: string;
}

export function buildSchedule(plan: PlanInput): { amount: number; dueDate: string }[] {
  const first = parseISO(plan.firstDate);
  return splitAmount(plan.total, plan.count, CURRENCIES[plan.currency].decimals).map((amount, i) => ({
    amount,
    // Always counted from the first date, so the 31st goes to Feb 28 and back to Mar 31.
    dueDate: toISODate(
      plan.frequency === "custom"
        ? addDays(first, plan.customDays * i)
        : addMonths(first, MONTHS[plan.frequency] * i),
    ),
  }));
}

export function getStatus(payment: Pick<Payment, "dueDate" | "paidDate">, today: string): PaymentStatus {
  if (payment.paidDate) return "paid";
  const days = daysBetween(today, payment.dueDate);
  if (days < 0) return "overdue";
  if (days === 0) return "today";
  return days <= 3 ? "soon" : "upcoming";
}

export function describeDue(dueDate: string, today: string): string {
  const days = daysBetween(today, dueDate);
  const unit = Math.abs(days) === 1 ? "day" : "days";
  if (days < 0) return `${-days} ${unit} overdue`;
  if (days === 0) return "Due today";
  return days === 1 ? "Due tomorrow" : `In ${days} ${unit}`;
}

export const sortByDue = (payments: Payment[]) =>
  [...payments].sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.installment - b.installment);

export const unpaid = (payments: Payment[]) => sortByDue(payments.filter((p) => !p.paidDate));

export interface CurrencyTotal {
  currency: Currency;
  paid: number;
  total: number;
  remaining: number;
  percent: number;
}

/** Different currencies are never added together. */
export function totalsByCurrency(payments: Payment[]): CurrencyTotal[] {
  const sums = new Map<Currency, { paid: number; total: number }>();
  for (const p of payments) {
    const factor = 10 ** CURRENCIES[p.currency].decimals;
    const units = Math.round(p.amount * factor);
    const sum = sums.get(p.currency) ?? { paid: 0, total: 0 };
    sum.total += units;
    if (p.paidDate) sum.paid += units;
    sums.set(p.currency, sum);
  }
  return [...sums].map(([currency, { paid, total }]) => {
    const factor = 10 ** CURRENCIES[currency].decimals;
    return {
      currency,
      paid: paid / factor,
      total: total / factor,
      remaining: (total - paid) / factor,
      percent: total ? Math.floor((paid / total) * 100) : 0,
    };
  });
}

/** Overdue payments always need attention; others follow the reminder switches. */
export function needsReminder(payment: Payment, reminders: ReminderSettings, today: string): boolean {
  if (payment.paidDate) return false;
  const days = daysBetween(today, payment.dueDate);
  if (days < 0) return true;
  return (
    (reminders.threeDays && days <= 3) || (reminders.oneDay && days <= 1) || (reminders.dayOf && days === 0)
  );
}

const escapeICS = (text: string) =>
  text.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** Calendar files limit lines to 75 bytes; longer ones continue on a line starting with a space. */
function foldICS(line: string): string {
  const encoder = new TextEncoder();
  const lines: string[] = [];
  let current = "";
  for (const char of line) {
    if (encoder.encode(current + char).length > 74) {
      lines.push(current);
      current = "";
    }
    current += char;
  }
  return [...lines, current].join("\r\n ");
}

/** A calendar file whose alarms ring at 9:00 on the days chosen in the reminder settings. */
export function buildCalendar(payments: Payment[], reminders: ReminderSettings, now = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const triggers = [
    reminders.threeDays && "-P2DT15H",
    reminders.oneDay && "-PT15H",
    reminders.dayOf && "PT9H",
  ].filter(Boolean);

  const events = unpaid(payments).flatMap((p) => {
    const title = `Tuition: ${p.university} (${formatMoney(p.amount, p.currency)})`;
    return [
      "BEGIN:VEVENT",
      `UID:${p.id}@forex-app`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${p.dueDate.replace(/-/g, "")}`,
      `DTEND;VALUE=DATE:${toISODate(addDays(parseISO(p.dueDate), 1)).replace(/-/g, "")}`,
      `SUMMARY:${escapeICS(title)}`,
      ...(p.notes ? [`DESCRIPTION:${escapeICS(p.notes)}`] : []),
      ...triggers.flatMap((trigger) => [
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escapeICS(title)}`,
        `TRIGGER:${trigger}`,
        "END:VALARM",
      ]),
      "END:VEVENT",
    ];
  });

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ForEX//Tuition Scheduler//EN",
    "CALSCALE:GREGORIAN",
    ...events,
    "END:VCALENDAR",
  ]
    .map(foldICS)
    .join("\r\n")
    .concat("\r\n");
}

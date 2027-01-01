import { describe, expect, it } from "vitest";
import {
  buildCalendar, buildSchedule, describeDue, getStatus, needsReminder, type Payment, splitAmount, totalsByCurrency,
} from "./payments";

const today = "2027-01-10";
const payment = (over: Partial<Payment> = {}): Payment => ({
  id: "a", planId: "p", university: "Sorbonne", amount: 100, currency: "EUR", dueDate: "2027-01-20",
  paidDate: null, installment: 1, installments: 1, notes: "", hasReceipt: false, ...over,
});

describe("splitAmount", () => {
  it("always adds up to the total", () => {
    expect(splitAmount(1000, 3, 2)).toEqual([333.34, 333.33, 333.33]);
    expect(splitAmount(100000, 3, 0)).toEqual([33334, 33333, 33333]);
  });
});

describe("buildSchedule", () => {
  const plan = { total: 12000, currency: "EUR" as const, count: 4, customDays: 30, firstDate: "2027-01-31" };
  it("keeps the end of the month without drifting", () => {
    expect(buildSchedule({ ...plan, frequency: "monthly" }).map((p) => p.dueDate)).toEqual([
      "2027-01-31", "2027-02-28", "2027-03-31", "2027-04-30",
    ]);
  });
  it("supports every interval", () => {
    expect(buildSchedule({ ...plan, frequency: "quarterly" })[1].dueDate).toBe("2027-04-30");
    expect(buildSchedule({ ...plan, frequency: "semester" })[1].dueDate).toBe("2027-07-31");
    expect(buildSchedule({ ...plan, frequency: "custom", customDays: 10 })[1].dueDate).toBe("2027-02-10");
  });
});

describe("status", () => {
  it("treats a payment due today as due, not overdue", () => {
    expect(getStatus(payment({ dueDate: today }), today)).toBe("today");
    expect(getStatus(payment({ dueDate: "2027-01-09" }), today)).toBe("overdue");
    expect(getStatus(payment({ dueDate: "2027-01-13" }), today)).toBe("soon");
    expect(getStatus(payment({ dueDate: "2027-01-14" }), today)).toBe("upcoming");
    expect(getStatus(payment({ dueDate: "2020-01-01", paidDate: today }), today)).toBe("paid");
  });
  it("describes the time left", () => {
    expect(describeDue("2027-01-09", today)).toBe("1 day overdue");
    expect(describeDue("2027-01-11", today)).toBe("Due tomorrow");
    expect(describeDue("2027-01-15", today)).toBe("In 5 days");
  });
});

describe("totalsByCurrency", () => {
  it("keeps currencies apart and avoids rounding drift", () => {
    const totals = totalsByCurrency([
      payment({ amount: 0.1, paidDate: today }), payment({ amount: 0.2 }), payment({ amount: 500, currency: "INR" }),
    ]);
    expect(totals).toEqual([
      { currency: "EUR", paid: 0.1, total: 0.3, remaining: 0.2, percent: 33 },
      { currency: "INR", paid: 0, total: 500, remaining: 500, percent: 0 },
    ]);
  });
});

describe("needsReminder", () => {
  const off = { threeDays: false, oneDay: false, dayOf: false, forexAlert: false };
  it("follows the switches but always shows overdue payments", () => {
    expect(needsReminder(payment({ dueDate: "2027-01-13" }), { ...off, threeDays: true }, today)).toBe(true);
    expect(needsReminder(payment({ dueDate: "2027-01-13" }), { ...off, oneDay: true }, today)).toBe(false);
    expect(needsReminder(payment({ dueDate: today }), off, today)).toBe(false);
    expect(needsReminder(payment({ dueDate: "2027-01-01" }), off, today)).toBe(true);
    expect(needsReminder(payment({ dueDate: "2027-01-01", paidDate: today }), off, today)).toBe(false);
  });
});

describe("buildCalendar", () => {
  const all = { threeDays: true, oneDay: true, dayOf: true, forexAlert: false };
  it("exports unpaid payments with alarms and escapes text", () => {
    const ics = buildCalendar(
      [payment({ notes: "Ref: 12; room, B" }), payment({ id: "b", paidDate: today })], all, new Date("2027-01-10T10:00:00Z"),
    );
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1);
    expect(ics.match(/BEGIN:VALARM/g)).toHaveLength(3);
    expect(ics).toContain("DTSTART;VALUE=DATE:20270120\r\nDTEND;VALUE=DATE:20270121");
    expect(ics).toContain("DESCRIPTION:Ref: 12\\; room\\, B");
    expect(ics).toContain("DTSTAMP:20270110T100000Z");
  });
  it("folds long lines", () => {
    const ics = buildCalendar([payment({ university: "École ".repeat(30) })], all);
    for (const line of ics.split("\r\n")) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
  });
});

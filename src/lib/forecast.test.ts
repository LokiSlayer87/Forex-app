import { describe, expect, it } from "vitest";
import { addDays, isWeekend, parseISO } from "date-fns";
import { toISODate } from "./dates";
import { forecastRates } from "./forecast";
import { latestRate, parseRates, RATE_CURRENCIES } from "@/services/ratesService";
import { isAlertReached } from "./rateAlerts";

// 90 calendar days ending Friday 2027-01-08
const series = (value: (i: number) => number) =>
  Array.from({ length: 90 }, (_, i) => addDays(parseISO("2027-01-08"), i - 89))
    .filter((d) => !isWeekend(d))
    .map((d, i) => ({ date: toISODate(d), value: value(i) }));

describe("forecastRates", () => {
  it("predicts working days only, up to the end date", () => {
    expect(forecastRates(series(() => 1.1), "2027-01-13").map((p) => p.date)).toEqual([
      "2027-01-11", "2027-01-12", "2027-01-13",
    ]);
  });
  it("stays flat for a flat rate and follows a trend", () => {
    expect(forecastRates(series(() => 1.1), "2027-01-13")[2].value).toBeCloseTo(1.1, 8);
    const rising = series((i) => 90 + i * 0.1);
    const result = forecastRates(rising, "2027-01-22");
    expect(result[0].value).toBeGreaterThan(rising[rising.length - 1].value);
    expect(result[result.length - 1].value).toBeLessThan(100);
  });
  it("gets less certain further out", () => {
    const result = forecastRates(series((i) => 1.1 + Math.sin(i * 1.7) * 0.01), "2027-01-22");
    const widths = result.map((p) => p.high - p.low);
    expect(widths.every((w, i) => i === 0 || w > widths[i - 1])).toBe(true);
    expect(result.every((p) => p.low < p.value && p.value < p.high)).toBe(true);
  });
  it("refuses to guess from too little data", () => {
    expect(() => forecastRates(series(() => 1).slice(0, 5), "2027-01-22")).toThrow();
  });
});

describe("rates", () => {
  const rows = RATE_CURRENCIES.flatMap((quote) => [
    { date: "2027-01-08", base: "EUR", quote, rate: 110 },
    { date: "2027-01-07", base: "EUR", quote, rate: 100 },
  ]);
  it("sorts by date and computes the daily change", () => {
    const data = parseRates(rows);
    expect(data.date).toBe("2027-01-08");
    expect(latestRate(data.history.INR).rate).toBe(110);
    expect(latestRate(data.history.INR).change).toBeCloseTo(10);
  });
  it("rejects incomplete data instead of showing wrong rates", () => {
    expect(() => parseRates(rows.filter((r) => r.quote !== "INR"))).toThrow("INR");
  });
  it("checks alerts in both directions", () => {
    const alert = { id: "1", currency: "INR" as const, target: 100 };
    expect(isAlertReached({ ...alert, direction: "above" }, 101)).toBe(true);
    expect(isAlertReached({ ...alert, direction: "below" }, 101)).toBe(false);
  });
});

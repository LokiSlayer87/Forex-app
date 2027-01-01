import { subDays } from "date-fns";
import { toISODate } from "@/lib/dates";

/** European Central Bank reference rates, published once per working day. Free, no key needed. */
const RATES_URL = "https://api.frankfurter.dev/v2/rates";
const CACHE_KEY = "forex.rates";
const HISTORY_DAYS = 130;

export const RATE_CURRENCIES = ["JPY", "CNY", "USD", "INR"] as const;
export type RateCurrency = (typeof RATE_CURRENCIES)[number];

export interface RatePoint {
  date: string;
  value: number;
}

export interface RateData {
  history: Record<RateCurrency, RatePoint[]>;
  /** Date of the newest published rate. */
  date: string;
  /** True when the service could not be reached and these are the last saved rates. */
  stale: boolean;
}

interface RateRow {
  date: string;
  base: string;
  quote: string;
  rate: number;
}

export function parseRates(rows: RateRow[]): RateData {
  const history = {} as Record<RateCurrency, RatePoint[]>;
  for (const currency of RATE_CURRENCIES) {
    const byDate = new Map(
      rows
        .filter((r) => r.quote === currency && Number.isFinite(r.rate) && r.rate > 0)
        .map((r) => [r.date, r.rate]),
    );
    history[currency] = [...byDate]
      .map(([date, value]) => ({ date, value }))
      .sort((a, b) => a.date.localeCompare(b.date));
    if (history[currency].length < 2) throw new Error(`No recent rates for ${currency}`);
  }
  const date = RATE_CURRENCIES.map((c) => history[c][history[c].length - 1].date).sort().pop()!;
  return { history, date, stale: false };
}

function readCache(): RateData | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    return cached ? { ...JSON.parse(cached), stale: true } : null;
  } catch {
    return null;
  }
}

export async function fetchRates(): Promise<RateData> {
  try {
    const params = new URLSearchParams({
      base: "EUR",
      quotes: RATE_CURRENCIES.join(","),
      providers: "ECB",
      from: toISODate(subDays(new Date(), HISTORY_DAYS)),
    });
    const response = await fetch(`${RATES_URL}?${params}`, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`Rates service answered ${response.status}`);
    const data = parseRates(await response.json());
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch {
      // Storage full or blocked: the rates still work, they just aren't saved for offline use.
    }
    return data;
  } catch (error) {
    const cached = readCache();
    if (cached) return cached;
    throw error;
  }
}

export function latestRate(points: RatePoint[]) {
  const current = points[points.length - 1].value;
  const previous = points[points.length - 2].value;
  return { rate: current, change: ((current - previous) / previous) * 100 };
}

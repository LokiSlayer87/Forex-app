import { addDays, isWeekend, parseISO } from "date-fns";
import { toISODate } from "./dates";

export interface SeriesPoint {
  date: string;
  value: number;
}

export interface ForecastPoint extends SeriesPoint {
  low: number;
  high: number;
}

const DAMPING = 0.9;
/** 80% of a normal distribution lies within ±1.2816 standard deviations. */
const Z80 = 1.2816;

function smooth(y: number[], alpha: number, beta: number) {
  let level = y[0];
  let trend = 0;
  let squaredError = 0;
  for (let i = 1; i < y.length; i++) {
    const predicted = level + DAMPING * trend;
    const error = y[i] - predicted;
    squaredError += error * error;
    level = predicted + alpha * error;
    trend = DAMPING * trend + alpha * beta * error;
  }
  return { level, trend, squaredError };
}

/**
 * Damped-trend exponential smoothing (Holt) on log rates, tuned to the history
 * it is given. The low–high range widens with time based on how much the rate
 * has been moving from day to day.
 */
export function forecastRates(history: SeriesPoint[], endDate: string): ForecastPoint[] {
  if (history.length < 10) throw new Error("Not enough recent rates to make a forecast.");

  const y = history.map((p) => Math.log(p.value));
  let best = smooth(y, 1, 0);
  for (let alpha = 0.5; alpha <= 1.001; alpha += 0.1) {
    for (let beta = 0; beta <= 0.301; beta += 0.05) {
      const fit = smooth(y, alpha, beta);
      if (fit.squaredError < best.squaredError) best = fit;
    }
  }

  const sigma = Math.sqrt(best.squaredError / (y.length - 1));
  const result: ForecastPoint[] = [];
  let center = best.level;
  let damp = 1;
  let date = addDays(parseISO(history[history.length - 1].date), 1);

  for (; toISODate(date) <= endDate; date = addDays(date, 1)) {
    if (isWeekend(date)) continue;
    damp *= DAMPING;
    center += damp * best.trend;
    const spread = Z80 * sigma * Math.sqrt(result.length + 1);
    result.push({
      date: toISODate(date),
      value: Math.exp(center),
      low: Math.exp(center - spread),
      high: Math.exp(center + spread),
    });
  }
  return result;
}

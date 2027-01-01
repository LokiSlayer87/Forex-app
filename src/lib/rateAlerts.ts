import type { RateCurrency } from "@/services/ratesService";

export interface RateAlert {
  id: string;
  currency: RateCurrency;
  direction: "above" | "below";
  target: number;
}

export const isAlertReached = (alert: RateAlert, rate: number) =>
  alert.direction === "above" ? rate >= alert.target : rate <= alert.target;

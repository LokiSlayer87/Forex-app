/**
 * Forecast Service — Modular service layer for currency forecasting.
 * 
 * This module encapsulates all forecast API calls. To swap backends
 * (e.g., move to an external Python API), just change the implementation
 * of `fetchForecast()` below. No other files need to change.
 */

import { supabase } from "@/integrations/supabase/client";

export interface ForecastPoint {
  date: string;
  value: number;
  currency: string;
  type: "historical" | "forecast";
}

export interface ForecastResult {
  currency: string;
  historical: ForecastPoint[];
  forecast: ForecastPoint[];
}

export interface ForecastRequest {
  currency: string;
  startDate: string;
  endDate: string;
}

/**
 * Calls the forecast edge function and returns structured results.
 * Replace this function body to point at a different backend.
 */
export async function fetchForecast(
  request: ForecastRequest
): Promise<ForecastResult> {
  const { data, error } = await supabase.functions.invoke("forecast-currency", {
    body: request,
  });

  if (error) {
    throw new Error(error.message || "Failed to fetch forecast");
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  return data as ForecastResult;
}

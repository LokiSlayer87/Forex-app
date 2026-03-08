/**
 * Forecast Service — Modular service layer for currency forecasting.
 * 
 * This module encapsulates all forecast API calls. To swap backends
 * (e.g., move to an external Python API), just change the implementation
 * of `fetchForecast()` below. No other files need to change.
 */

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

const CLOUD_URL = `https://${import.meta.env.VITE_SUPABASE_PROJECT_ID}.supabase.co/functions/v1/forecast-currency`;

/**
 * Calls the forecast edge function and returns structured results.
 * Replace this function body to point at a different backend.
 */
export async function fetchForecast(
  request: ForecastRequest
): Promise<ForecastResult> {
  const response = await fetch(CLOUD_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }

  const data = await response.json();
  if (data?.error) {
    throw new Error(data.error);
  }

  return data as ForecastResult;
}

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface ForecastRequest {
  currency: string; // e.g. "EURUSD"
  startDate: string; // today (YYYY-MM-DD)
  endDate: string; // future date (YYYY-MM-DD)
}

interface HistoricalRate {
  date: string;
  rate: number;
}

function parseCurrencyPair(pair: string): { from: string; to: string } {
  const mapping: Record<string, { from: string; to: string }> = {
    EURUSD: { from: "EUR", to: "USD" },
    EURINR: { from: "EUR", to: "INR" },
    EURJPY: { from: "EUR", to: "JPY" },
    EURCNH: { from: "EUR", to: "CNY" },
  };
  return mapping[pair] || { from: pair.slice(0, 3), to: pair.slice(3) };
}

async function fetchHistoricalRates(
  from: string,
  to: string,
  endDate: string
): Promise<HistoricalRate[]> {
  // Fetch last 90 days of history ending today for context
  const end = new Date(endDate);
  const start = new Date(end);
  start.setDate(start.getDate() - 90);
  const startStr = start.toISOString().split("T")[0];

  const url = `https://api.frankfurter.dev/v1/${startStr}..${endDate}?from=${from}&to=${to}`;
  console.log("Fetching historical rates:", url);

  const resp = await fetch(url);
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`Frankfurter API error ${resp.status}: ${text}`);
  }

  const data = await resp.json();
  const rates: HistoricalRate[] = [];

  if (data.rates) {
    for (const [date, currencies] of Object.entries(data.rates)) {
      const rate = (currencies as Record<string, number>)[to];
      if (rate !== undefined) {
        rates.push({ date, rate });
      }
    }
  }

  rates.sort((a, b) => a.date.localeCompare(b.date));
  return rates;
}

function countBusinessDays(fromDate: string, toDate: string): number {
  let count = 0;
  const current = new Date(fromDate);
  const end = new Date(toDate);
  current.setDate(current.getDate() + 1); // start from next day
  while (current <= end) {
    const day = current.getDay();
    if (day !== 0 && day !== 6) count++;
    current.setDate(current.getDate() + 1);
  }
  return Math.max(count, 1);
}

async function generateForecast(
  historicalRates: HistoricalRate[],
  currency: string,
  forecastDays: number,
  fromDate: string,
  toDate: string
): Promise<{ date: string; value: number }[]> {
  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

  const recentRates = historicalRates.slice(-60);
  const ratesText = recentRates.map((r) => `${r.date}: ${r.rate}`).join("\n");

  const systemPrompt = `You are a financial forecasting expert. Analyze historical exchange rate data and predict future rates using statistical methods similar to ARIMA(2,0,4) on differenced data. Return ONLY a valid JSON array of forecasted values, nothing else.`;

  const userPrompt = `Given the following historical ${currency} exchange rates:

${ratesText}

Predict the exchange rates for the next ${forecastDays} business days starting from the day after ${fromDate} up to ${toDate}.

Return ONLY a JSON array of objects with "date" (YYYY-MM-DD format, business days only) and "value" (predicted rate as a number with 6 decimal places). Example:
[{"date":"2025-01-06","value":1.123456}]

Important:
- Use the trend and patterns in the data
- Account for recent momentum and mean-reversion
- Predict realistic values close to recent rates
- Skip weekends (Saturday/Sunday)
- Return exactly ${forecastDays} predictions`;

  const response = await fetch(
    "https://ai.gateway.lovable.dev/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    }
  );

  if (!response.ok) {
    if (response.status === 429) throw new Error("RATE_LIMITED");
    if (response.status === 402) throw new Error("PAYMENT_REQUIRED");
    const text = await response.text();
    throw new Error(`AI gateway error ${response.status}: ${text}`);
  }

  const aiData = await response.json();
  const content = aiData.choices?.[0]?.message?.content || "";

  const jsonMatch = content.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    console.error("AI response:", content);
    throw new Error("Could not parse forecast from AI response");
  }

  const forecast = JSON.parse(jsonMatch[0]);
  return forecast.map((f: any) => ({
    date: f.date,
    value: Number(Number(f.value).toFixed(6)),
  }));
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { currency, startDate, endDate } =
      (await req.json()) as ForecastRequest;

    if (!currency || !startDate || !endDate) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: currency, startDate, endDate" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { from, to } = parseCurrencyPair(currency);

    // 1. Fetch historical rates (last 90 days up to today)
    console.log(`Fetching ${from}/${to} history up to ${startDate}`);
    const historicalRates = await fetchHistoricalRates(from, to, startDate);

    if (historicalRates.length < 5) {
      return new Response(
        JSON.stringify({ error: "Insufficient historical data for forecasting." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 2. Calculate business days between today and end date
    const forecastDays = countBusinessDays(startDate, endDate);
    console.log(`Generating ${forecastDays} day forecast from ${startDate} to ${endDate}`);
    const forecast = await generateForecast(historicalRates, currency, forecastDays, startDate, endDate);

    // 3. Return combined data
    const result = {
      currency,
      historical: historicalRates.slice(-30).map((r) => ({
        date: r.date,
        value: r.rate,
        type: "historical",
      })),
      forecast: forecast.map((f) => ({
        ...f,
        type: "forecast",
        currency,
      })),
    };

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("forecast-currency error:", e);

    const message = e instanceof Error ? e.message : "Unknown error";
    let status = 500;
    if (message === "RATE_LIMITED") status = 429;
    if (message === "PAYMENT_REQUIRED") status = 402;

    return new Response(
      JSON.stringify({ error: message }),
      { status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

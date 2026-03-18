import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Frankfurter API is free, no key needed, provides ECB rates
    const response = await fetch(
      'https://api.frankfurter.app/latest?from=EUR&to=USD,JPY,CNY,INR'
    );

    if (!response.ok) {
      throw new Error(`Frankfurter API error: ${response.status}`);
    }

    const data = await response.json();

    // Also fetch previous day for change calculation
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    // Skip weekends
    const day = yesterday.getDay();
    if (day === 0) yesterday.setDate(yesterday.getDate() - 2);
    if (day === 6) yesterday.setDate(yesterday.getDate() - 1);
    
    const prevDate = yesterday.toISOString().split('T')[0];
    const prevResponse = await fetch(
      `https://api.frankfurter.app/${prevDate}?from=EUR&to=USD,JPY,CNY,INR`
    );

    let prevRates: Record<string, number> = {};
    if (prevResponse.ok) {
      const prevData = await prevResponse.json();
      prevRates = prevData.rates;
    }

    const rates = Object.entries(data.rates).map(([currency, rate]) => {
      const prevRate = prevRates[currency] || (rate as number);
      const change = prevRate ? ((rate as number) - prevRate) / prevRate * 100 : 0;
      return { currency, rate, change: parseFloat(change.toFixed(2)) };
    });

    return new Response(JSON.stringify({ rates, date: data.date }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching forex rates:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

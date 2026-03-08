import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { title, category } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are a knowledgeable, warm, and practical blog writer specializing in helping international students thrive in France. 

Your writing style:
- Friendly and encouraging tone, like a helpful senior student or mentor
- Use clear, well-structured sections with ## headers
- Include practical, actionable advice with specific steps
- Add real-world tips, common mistakes to avoid, and insider knowledge
- Use bullet points for lists and bold for key terms
- Include approximate costs in euros where relevant
- Mention specific French institutions, websites, or services by name
- Keep paragraphs short (2-3 sentences max) for easy mobile reading

Structure every article with:
1. A brief, engaging introduction (2-3 sentences)
2. 4-6 well-organized sections with ## headers
3. Practical tips or a checklist near the end
4. A brief encouraging conclusion

Write 800-1200 words. Do NOT include the title as an H1 — it's already displayed above.`,
          },
          {
            role: "user",
            content: `Write a comprehensive, helpful blog article about: "${title}" (Category: ${category}). 
            
Focus on practical, actionable guidance specifically for international students in France. Include specific resources, websites, or organizations they can use. Make it genuinely useful — something a student would bookmark and refer back to.`,
          },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required. Please add credits." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("generate-blog error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

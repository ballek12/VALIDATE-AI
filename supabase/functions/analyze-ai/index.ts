import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { buildPrompt } from "./prompts.ts";

const PERPLEXITY_API_KEY = Deno.env.get("PERPLEXITY_API_KEY");
const PERPLEXITY_API_URL = "https://api.perplexity.ai/chat/completions";
const FIRECRAWL_API_KEY = Deno.env.get("FIRECRAWL_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function fetchFirecrawlData(query: string, type: string, url?: string) {
  try {
    const results: any[] = [];
    const headers = {
      "Authorization": `Bearer ${FIRECRAWL_API_KEY}`,
      "Content-Type": "application/json"
    };

    if (url && (url.startsWith('http') || url.includes('.'))) {
      const targetUrl = url.startsWith('http') ? url : `https://${url}`;
      try {
        const scrapeResponse = await fetch("https://api.firecrawl.dev/v2/scrape", {
          method: "POST",
          headers,
          body: JSON.stringify({
            url: targetUrl,
            formats: ["markdown"],
            onlyMainContent: true
          })
        });

        if (scrapeResponse.ok) {
          const scrapeData = await scrapeResponse.json();
          if (scrapeData.success && scrapeData.data) {
            results.push({
              url: targetUrl,
              markdown: scrapeData.data.markdown,
              title: "Site Web Officiel"
            });
          }
        }
      } catch (e) {
        console.error(`[Firecrawl] Erreur lors du scrape de ${targetUrl}:`, e);
      }
    }

    const searchQuery = type === 'competitor' 
      ? `${query} business model funding employees products strategy news 2024 2025`
      : `${query} market size trends competitors growth 2024 2025`;

    const searchResponse = await fetch("https://api.firecrawl.dev/v2/search", {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: searchQuery,
        sources: ["web", "news"],
        limit: 8,
        scrapeOptions: {
          onlyMainContent: true,
          formats: ["markdown"]
        }
      })
    });

    if (searchResponse.ok) {
      const searchData = await searchResponse.json();
      if (searchData.success && Array.isArray(searchData.data)) {
        results.push(...searchData.data);
      }
    }

    return { success: true, data: results };
  } catch (error) {
    console.error("[Firecrawl] Erreur lors de l'appel:", error);
    return { success: false, error: String(error) };
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    if (!PERPLEXITY_API_KEY) {
      throw new Error("Missing PERPLEXITY_API_KEY");
    }

    const { type, query, details } = await req.json();

    let firecrawlContext = "";
    if (type === 'competitor' || type === 'market' || type === 'due-diligence') {
      const websiteUrl = details?.website || details?.url;
      const firecrawlResults = await fetchFirecrawlData(query.trim(), type, websiteUrl);
      if (firecrawlResults && Array.isArray(firecrawlResults.data)) {
        firecrawlContext = "\n\n**DONNÉES TEMPS RÉEL RÉCUPÉRÉES VIA FIRECRAWL:**\n";
        firecrawlResults.data.forEach((result: any, index: number) => {
          firecrawlContext += `\n--- SOURCE ${index + 1}: ${result.url || 'N/A'} ---\n`;
          firecrawlContext += result.markdown || result.content || "Pas de contenu";
          firecrawlContext += "\n";
        });
      }
    }

    const enhancedDetails = { ...details, firecrawlData: firecrawlContext };
    const prompt = buildPrompt(type, query.trim(), enhancedDetails);

    const apiPayload = {
      model: 'sonar-pro',
      messages: [
        {
          role: 'system',
          content: 'Tu es un consultant expert en stratégie d\'entreprise de niveau Partner (McKinsey/BCG). Tes réponses sont extrêmement détaillées, exhaustives, structurées et basées sur des données factuelles récentes.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.2,
      max_tokens: 4000
    };

    const response = await fetch(PERPLEXITY_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${PERPLEXITY_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(apiPayload),
    });

    const data = await response.json();

    return new Response(JSON.stringify({
      success: true,
      data: {
        type,
        query,
        analysis: data.choices[0].message.content,
        metadata: {
          model: data.model,
          usage: data.usage,
          timestamp: new Date().toISOString()
        }
      }
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
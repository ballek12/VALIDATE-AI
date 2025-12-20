import { NextRequest, NextResponse } from 'next/server';
import { buildPrompt, AnalysisType, PromptDetails } from './prompts';

const PERPLEXITY_API_KEY = process.env.PERPLEXITY_API_KEY;
const PERPLEXITY_API_URL = 'https://api.perplexity.ai/chat/completions';
const FIRECRAWL_API_KEY = process.env.FIRECRAWL_API_KEY || "fc-ca38e6a2d0184baf804a120f573be870";

/**
 * Scrape une URL spécifique avec Firecrawl
 */
async function scrapeUrl(url: string, headers: Record<string, string>) {
  try {
    const targetUrl = url.startsWith('http') ? url : `https://${url}`;
    console.log(`[Firecrawl] Scrape de: ${targetUrl}`);
    
    const scrapeResponse = await fetch("https://api.firecrawl.dev/v1/scrape", {
      method: "POST",
      headers,
      body: JSON.stringify({
        url: targetUrl,
        formats: ["markdown"],
        onlyMainContent: false,
        includeTags: ["main", "article", "section", "div", "p", "h1", "h2", "h3", "ul", "ol", "table"],
        waitFor: 2000
      })
    });

    if (scrapeResponse.ok) {
      const scrapeData = await scrapeResponse.json();
      if (scrapeData.success && scrapeData.data) {
        return {
          url: targetUrl,
          markdown: scrapeData.data.markdown || scrapeData.data.content,
          title: scrapeData.data.metadata?.title || "Page scrapée",
          description: scrapeData.data.metadata?.description || ""
        };
      }
    }
    return null;
  } catch (e) {
    console.error(`[Firecrawl] Erreur scrape:`, e);
    return null;
  }
}

/**
 * Crawl complet d'un site web concurrent avec Firecrawl
 */
async function crawlCompetitorSite(baseUrl: string, headers: Record<string, string>) {
  try {
    const targetUrl = baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`;
    console.log(`[Firecrawl] Crawl complet du site: ${targetUrl}`);
    
    // Lancer le crawl
    const crawlResponse = await fetch("https://api.firecrawl.dev/v1/crawl", {
      method: "POST",
      headers,
      body: JSON.stringify({
        url: targetUrl,
        limit: 15,
        scrapeOptions: {
          formats: ["markdown"],
          onlyMainContent: false
        }
      })
    });

    if (!crawlResponse.ok) {
      console.error(`[Firecrawl] Erreur crawl: ${crawlResponse.status}`);
      return null;
    }

    const crawlData = await crawlResponse.json();
    
    if (crawlData.success && crawlData.id) {
      // Attendre et récupérer les résultats du crawl
      let attempts = 0;
      const maxAttempts = 30;
      
      while (attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const statusResponse = await fetch(`https://api.firecrawl.dev/v1/crawl/${crawlData.id}`, {
          method: "GET",
          headers
        });
        
        if (statusResponse.ok) {
          const statusData = await statusResponse.json();
          
          if (statusData.status === "completed" && statusData.data) {
            console.log(`[Firecrawl] Crawl terminé: ${statusData.data.length} pages`);
            return statusData.data;
          } else if (statusData.status === "failed") {
            console.error(`[Firecrawl] Crawl échoué`);
            return null;
          }
        }
        attempts++;
      }
    }
    
    return null;
  } catch (e) {
    console.error(`[Firecrawl] Erreur crawl:`, e);
    return null;
  }
}

/**
 * Appelle l'API Firecrawl pour obtenir des données fraîches et détaillées.
 */
async function fetchFirecrawlData(query: string, type: string, url?: string) {
  try {
    console.log(`[Firecrawl] Recherche pour: ${query} (Type: ${type}, URL: ${url || 'N/A'})`);
    
    const results: any[] = [];
    const headers = {
      "Authorization": `Bearer ${FIRECRAWL_API_KEY}`,
      "Content-Type": "application/json"
    };

    // 1. Pour l'analyse concurrentielle avec URL, faire un crawl complet du site
    if (type === 'competitor' && url && (url.startsWith('http') || url.includes('.'))) {
      console.log(`[Firecrawl] Mode analyse concurrentielle - Crawl complet activé`);
      
      // D'abord scraper la page principale
      const mainPage = await scrapeUrl(url, headers);
      if (mainPage) {
        results.push({
          ...mainPage,
          title: "🏠 PAGE D'ACCUEIL OFFICIELLE"
        });
      }
      
      // Ensuite crawler les pages importantes
      const crawledPages = await crawlCompetitorSite(url, headers);
      if (crawledPages && Array.isArray(crawledPages)) {
        crawledPages.forEach((page: any, index: number) => {
          if (page.markdown || page.content) {
            results.push({
              url: page.url || page.sourceURL,
              markdown: page.markdown || page.content,
              title: page.metadata?.title || `Page ${index + 1}`
            });
          }
        });
      }
      
      // Scraper des pages spécifiques importantes si elles existent
      const importantPaths = ['/about', '/pricing', '/features', '/team', '/company', '/products', '/solutions'];
      const baseUrl = url.startsWith('http') ? url : `https://${url}`;
      const urlObj = new URL(baseUrl);
      
      for (const path of importantPaths) {
        const pageUrl = `${urlObj.origin}${path}`;
        const pageData = await scrapeUrl(pageUrl, headers);
        if (pageData && pageData.markdown && pageData.markdown.length > 200) {
          results.push({
            ...pageData,
            title: `📄 ${path.toUpperCase().replace('/', '')}`
          });
        }
      }
    } else if (url && (url.startsWith('http') || url.includes('.'))) {
      // Scrape simple pour les autres types
      const mainPage = await scrapeUrl(url, headers);
      if (mainPage) {
        results.push(mainPage);
      }
    }

    // 2. Recherche élargie pour le contexte (news, concurrents, marché)
    const searchQuery = type === 'competitor' 
      ? `${query} company profile funding employees products pricing strategy news 2024 2025`
      : `${query} market size trends competitors growth 2024 2025`;

    const searchResponse = await fetch("https://api.firecrawl.dev/v1/search", {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: searchQuery,
        limit: 10,
        scrapeOptions: {
          onlyMainContent: true,
          formats: ["markdown"]
        }
      })
    });

    if (searchResponse.ok) {
      const searchData = await searchResponse.json();
      if (searchData.success && Array.isArray(searchData.data)) {
        results.push(...searchData.data.map((r: any) => ({
          url: r.url,
          markdown: r.markdown || r.content,
          title: r.title || "Résultat de recherche"
        })));
      }
    }

    return { success: true, data: results };
  } catch (error) {
    console.error("[Firecrawl] Erreur lors de l'appel:", error);
    return { success: false, error: String(error) };
  }
}

// Types pour la requête entrante
interface AnalyzeRequest {
  type: AnalysisType;
  query: string;
  details?: PromptDetails;
}

// Types pour la réponse de l'API Perplexity
interface PerplexityMessage {
  role: string;
  content: string;
}

interface PerplexityChoice {
  index: number;
  finish_reason: string;
  message: PerplexityMessage;
}

interface PerplexityUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

interface PerplexityResponse {
  id: string;
  model: string;
  object: string;
  created: number;
  choices: PerplexityChoice[];
  usage?: PerplexityUsage;
}

/**
 * Handler POST pour l'analyse.
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Validation de la configuration
    if (!PERPLEXITY_API_KEY) {
      console.error('ERREUR CONFIGURATION: PERPLEXITY_API_KEY manquant');
      return NextResponse.json(
        { 
          error: 'Configuration Error', 
          message: 'Server configuration error: API key missing.' 
        },
        { status: 500 }
      );
    }

    // 2. Parsing et validation du body
    let body: AnalyzeRequest;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Bad Request', message: 'Invalid JSON body' },
        { status: 400 }
      );
    }

    const { type, query, details } = body;

    // Validation des champs requis
    if (!type) {
      return NextResponse.json(
        { error: 'Missing Parameter', message: 'Field "type" is required' },
        { status: 400 }
      );
    }

    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return NextResponse.json(
        { error: 'Missing Parameter', message: 'Field "query" is required and cannot be empty' },
        { status: 400 }
      );
    }

    // Validation du type d'analyse
    const validTypes: AnalysisType[] = ['idea', 'competitor', 'market', 'general', 'due-diligence'];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { 
          error: 'Invalid Parameter', 
          message: `Invalid type "${type}". Supported types: ${validTypes.join(', ')}` 
        },
        { status: 400 }
      );
    }

    // 3. Récupération des données Firecrawl si nécessaire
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
      } else if (firecrawlResults && firecrawlResults.success === false) {
        console.warn("[Firecrawl] L'API a retourné un échec:", firecrawlResults.error);
      }
    }

    // 4. Construction du prompt
    const enhancedDetails = {
      ...details,
      firecrawlData: firecrawlContext
    };
    const prompt = buildPrompt(type, query.trim(), enhancedDetails);

    // 5. Appel à l'API Perplexity
    const apiPayload = {
      model: 'sonar-pro',
      messages: [
        {
          role: 'system',
          content: 'Tu es un consultant expert en stratégie d\'entreprise de niveau Partner (McKinsey/BCG). Tes réponses sont extrêmement détaillées, exhaustives, structurées et basées sur des données factuelles récentes. Ne fais pas de résumés courts, fournis une analyse profonde et complète pour chaque section demandée. Utilise les données fournies pour étayer chaque point avec des preuves concrètes.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.2,
      top_p: 0.9,
      frequency_penalty: 1,
      max_tokens: 4000
    };

    console.log('Appel API Perplexity avec payload:', JSON.stringify(apiPayload, null, 2));

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 120000); // Timeout de 120 secondes

    let response: Response;
    try {
      response = await fetch(PERPLEXITY_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${PERPLEXITY_API_KEY}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(apiPayload),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
    } catch (fetchError: unknown) {
      clearTimeout(timeoutId);
      console.error('Erreur lors de l\'appel API Perplexity:', fetchError);
      
      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        return NextResponse.json(
          { error: 'Timeout', message: 'Request timeout. Please try again.' },
          { status: 408 }
        );
      }
      
      return NextResponse.json(
        { error: 'Network Error', message: 'Failed to connect to analysis service.' },
        { status: 502 }
      );
    }

    // 5. Gestion de la réponse API
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Erreur API Perplexity (${response.status}):`, errorText);
      
      let errorMessage = 'External API Error';
      let statusCode = 502;

      if (response.status === 401) {
        errorMessage = 'Unauthorized: Invalid API Key';
        statusCode = 500;
      } else if (response.status === 429) {
        errorMessage = 'Rate Limit Exceeded. Please try again later.';
        statusCode = 429;
      }

      return NextResponse.json(
        { error: 'Analysis Failed', message: errorMessage, details: errorText },
        { status: statusCode }
      );
    }

    const data: PerplexityResponse = await response.json();

    // Vérification du contenu de la réponse
    if (!data.choices || data.choices.length === 0 || !data.choices[0].message?.content) {
      console.error('Réponse API Perplexity vide ou malformée:', data);
      return NextResponse.json(
        { error: 'Empty Response', message: 'No analysis generated by the AI.' },
        { status: 502 }
      );
    }

    const analysisContent = data.choices[0].message.content;

    // 6. Réponse finale réussie
    return NextResponse.json({
      success: true,
      data: {
        type,
        query,
        analysis: analysisContent,
        metadata: {
          model: data.model,
          usage: data.usage,
          timestamp: new Date().toISOString()
        }
      }
    });

  } catch (error: unknown) {
    console.error('Erreur non gérée dans /api/analyze:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { 
        error: 'Internal Server Error', 
        message: 'An unexpected error occurred.',
        details: errorMessage 
      },
      { status: 500 }
    );
  }
}

/**
 * Handler GET pour indiquer que seule la méthode POST est autorisée.
 */
export async function GET() {
  return NextResponse.json(
    { message: 'Method POST required for analysis.' },
    { status: 405 }
  );
}

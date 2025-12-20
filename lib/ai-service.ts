// Service centralisé pour les appels IA

import { getSupabaseClient } from '@/lib/supabase/client';

export type AnalysisType = 'idea' | 'competitor' | 'market' | 'general' | 'due-diligence';

export interface AnalysisRequest {
  type: AnalysisType;
  query: string;
  details?: Record<string, any>;
}

export interface AnalysisResponse {
  success: boolean;
  analysis: string;
  type: AnalysisType;
  query: string;
  structuredData?: any;
  error?: string;
}

export interface IdeaFormData {
  name: string;
  description: string;
  problem: string;
  solution: string;
  industry: string;
  targetAudience: string;
  competitors: string;
}

export async function analyzeWithAI(request: AnalysisRequest): Promise<AnalysisResponse> {
  const supabaseClient = getSupabaseClient();
  
  // S'assurer qu'on a une session active pour le debug
  const { data: { session } } = await supabaseClient.auth.getSession();
  console.log("Session status:", !!session);
  
  const { data, error } = await supabaseClient.functions.invoke('analyze-ai', {
    body: request,
  });

  if (error) {
    throw new Error(error.message || 'Erreur lors de l\'analyse');
  }

  if (data.success && data.data) {
    const analysis = data.data.analysis;
    let structuredData = null;

    // Tentative d'extraction du JSON à la fin du markdown
    const jsonMatch = analysis.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      try {
        structuredData = JSON.parse(jsonMatch[1]);
      } catch (e) {
        console.error("Erreur parsing JSON structuré:", e);
      }
    }

    return {
      success: true,
      analysis: analysis.replace(/```json\s*[\s\S]*?\s*```/, '').trim(),
      type: data.data.type,
      query: data.data.query,
      structuredData,
    };
  } else {
    throw new Error(data.message || 'Erreur lors de l\'analyse');
  }
}

export async function analyzeIdea(formData: IdeaFormData): Promise<AnalysisResponse> {
  const query = `
Idée: ${formData.name}
Description: ${formData.description}
Secteur: ${formData.industry}
Problème résolu: ${formData.problem}
Solution proposée: ${formData.solution}
Cible: ${formData.targetAudience || 'Non spécifiée'}
Concurrents connus: ${formData.competitors || 'Non spécifiés'}
  `.trim();

  return analyzeWithAI({
    type: 'due-diligence',
    query,
    details: formData,
  });
}

export async function analyzeCompetitor(competitorName: string, context?: string): Promise<AnalysisResponse> {
  // Extraire l'URL du contexte si présente
  const urlMatch = context?.match(/(?:Site web:|https?:\/\/|www\.)?([a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?)/i);
  const websiteUrl = urlMatch ? urlMatch[0].replace('Site web:', '').trim() : undefined;
  
  return analyzeWithAI({
    type: 'competitor',
    query: competitorName,
    details: { 
      context: context || "",
      website: websiteUrl,
      url: websiteUrl
    },
  });
}

export async function analyzeMarket(marketDescription: string): Promise<AnalysisResponse> {
  return analyzeWithAI({
    type: 'market',
    query: marketDescription,
  });
}

/**
 * Recherche des informations en temps réel sur le web via Firecrawl
 */
export async function searchWithFirecrawl(query: string, limit: number = 5) {
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.functions.invoke('firecrawl-ai', {
      body: { query, limit },
    });

    if (error) {
      throw new Error('Erreur lors de la recherche Firecrawl');
    }

    return data;
  } catch (error) {
    console.error('Firecrawl search error:', error);
    return { data: [] };
  }
}

// Parsing du markdown en sections structurées
export interface AnalysisSection {
  title: string;
  content: string;
  subsections?: { title: string; content: string }[];
}

export function parseAnalysisToSections(markdown: string): AnalysisSection[] {
  const sections: AnalysisSection[] = [];
  const lines = markdown.split('\n');
  let currentSection: AnalysisSection | null = null;
  let currentSubsection: { title: string; content: string } | null = null;

  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (currentSubsection && currentSection) {
        currentSection.subsections = currentSection.subsections || [];
        currentSection.subsections.push(currentSubsection);
        currentSubsection = null;
      }
      if (currentSection) sections.push(currentSection);
      currentSection = { title: line.replace('## ', ''), content: '' };
    } else if (line.startsWith('### ') && currentSection) {
      if (currentSubsection) {
        currentSection.subsections = currentSection.subsections || [];
        currentSection.subsections.push(currentSubsection);
      }
      currentSubsection = { title: line.replace('### ', ''), content: '' };
    } else if (currentSubsection) {
      currentSubsection.content += line + '\n';
    } else if (currentSection) {
      currentSection.content += line + '\n';
    }
  }

  if (currentSubsection && currentSection) {
    currentSection.subsections = currentSection.subsections || [];
    currentSection.subsections.push(currentSubsection);
  }
  if (currentSection) sections.push(currentSection);

  return sections;
}

// Calcul du score de viabilité basé sur l'analyse
export function calculateViabilityScore(analysis: string): number {
  const positiveIndicators = [
    'opportunité', 'croissance', 'potentiel élevé', 'marché en expansion',
    'forte demande', 'avantage concurrentiel', 'différenciation',
    'rentable', 'scalable', 'innovant'
  ];
  const negativeIndicators = [
    'risque élevé', 'marché saturé', 'forte concurrence',
    'barrières importantes', 'faible marge', 'difficile',
    'complexe', 'coûteux', 'incertain'
  ];

  const lowerAnalysis = analysis.toLowerCase();
  let score = 50;

  positiveIndicators.forEach(indicator => {
    if (lowerAnalysis.includes(indicator)) score += 5;
  });

  negativeIndicators.forEach(indicator => {
    if (lowerAnalysis.includes(indicator)) score -= 5;
  });

  return Math.max(0, Math.min(100, score));
}

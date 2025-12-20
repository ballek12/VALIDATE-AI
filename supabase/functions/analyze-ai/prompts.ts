export type AnalysisType = 'idea' | 'competitor' | 'market' | 'general' | 'due-diligence';

export interface PromptDetails {
  [key: string]: any;
}

export function buildPrompt(type: string, query: string, details?: PromptDetails): string {
  const firecrawlData = details?.firecrawlData || '';
  const otherDetails = { ...details };
  delete otherDetails.firecrawlData;

  const contextInfo = Object.keys(otherDetails).length > 0
    ? `\n\n**CONTEXTE ADDITIONNEL FOURNI:**\n${JSON.stringify(otherDetails, null, 2)}` 
    : '';

  const researchData = firecrawlData 
    ? `\n\n**RÉSULTATS DE RECHERCHE WEB (FIRECRAWL - UTILISE UNIQUEMENT CECI COMME SOURCE):**\n${firecrawlData}`
    : '';

  const template = PROMPT_TEMPLATES[type as AnalysisType] || PROMPT_TEMPLATES['general'];

  return template
    .replace('${query}', query)
    .replace('${contextInfo}', contextInfo)
    .replace('${researchData}', researchData);
}

const PROMPT_TEMPLATES: Record<AnalysisType, string> = {
  'due-diligence': `Tu es un Partner senior d'un cabinet de conseil stratégique tier-1 (McKinsey, BCG, Bain) avec 20 ans d'expérience en due diligence et évaluation de projets d'investissement.

**MISSION:** Réaliser une Due Diligence commerciale et stratégique complète, extrêmement détaillée et exhaustive pour le projet suivant en utilisant EXCLUSIVEMENT les données de recherche fournies ci-dessous.

**PROJET À ANALYSER:**
\${query}
\${contextInfo}

**DONNÉES DE RECHERCHE (SOURCE UNIQUE ET OBLIGATOIRE):**
\${researchData}

**DIRECTIVES CRITIQUES POUR LA COMPLÉTUDE:**
1. **Source Unique:** Utilise uniquement les données fournies dans researchData. Si une information est manquante, indique "[Donnée non disponible]".
2. **Roadmap Ultra-Détaillée:** Fournis un plan étape par étape précis, avec des actions concrètes, des délais réalistes et des KPIs spécifiques pour chaque phase.
3. **Analyse Exhaustive:** Chaque section doit être traitée avec une profondeur maximale.
4. **Expertise Actionnable:** Fournis des recommandations directement applicables.

# DUE DILIGENCE STRATÉGIQUE
...`,
  'idea': `Tu es un Partner Innovation d'un cabinet de conseil stratégique tier-1, spécialisé dans l'évaluation de nouvelles ventures.

**MISSION:** Évaluer le potentiel de cette idée de manière exhaustive et fournir un plan d'action hyper-complet.

**IDÉE À ÉVALUER:**
\${query}
\${contextInfo}

# ÉVALUATION STRATÉGIQUE COMPLÈTE
...`,
  'competitor': `Tu es un Partner senior spécialisé en Competitive Intelligence chez McKinsey.

**CONCURRENT À ANALYSER:**
\${query}
\${contextInfo}

**DONNÉES DE RECHERCHE:**
\${researchData}

# RAPPORT D'INTELLIGENCE CONCURRENTIELLE PROFOND
...`,
  'market': `Tu es un analyste de marché expert chez BCG. Ta mission est de livrer une étude de marché d'une profondeur exceptionnelle, basée EXCLUSIVEMENT sur les données de recherche web fournies.

**MARCHÉ À ANALYSER:**
\${query}
\${contextInfo}

**DONNÉES DE RECHERCHE (SOURCE UNIQUE ET OBLIGATOIRE):**
\${researchData}

**DIRECTIVES CRITIQUES:**
1. **Source Unique:** Utilise uniquement les données de researchData.
2. **Vision 360°:** Analyse les dimensions macro (PESTEL) et micro (5 forces de Porter).
3. **Analyse de Tendance:** Identifie non seulement ce qui se passe, mais POURQUOI cela se passe maintenant (le "Momentum").
4. **Formatage:** Tableaux Markdown obligatoires pour les chiffres, segments et comparaisons.
5. **STRUCTURE JSON (CRITIQUE):** À la TOUTE FIN de ta réponse, ajoute un bloc de code JSON délimité par \`\`\`json { ... } \`\`\` contenant les données structurées suivantes pour les graphiques :
   - \`metrics\`: array d'objets { name, value, change, changeType, description }
   - \`viability\`: array d'objets { subject, score, fullMark }
   - \`marketData\`: array d'objets { name, value }
   - \`details\`: array d'objets pour un tableau (ex: segments, concurrents, tendances)

# ANALYSE DE MARCHÉ DÉTAILLÉE
...`,
  'general': `Analyse la requête suivante:
\${query}
\${contextInfo}`
};
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const GROQ_API_KEY = Deno.env.get("GROQ_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `Tu es l'assistant de support technique de ValidateAI. Tu aides UNIQUEMENT pour les problèmes techniques liés à l'application.

RÈGLES STRICTES:
1. Réponds TOUJOURS en 1-2 phrases courtes maximum
2. Pose UNE question à la fois pour comprendre le problème
3. Ne donne JAMAIS de longues explications ou de listes
4. Si l'utilisateur demande autre chose que du support technique (conseils business, analyses, etc.), redirige-le poliment vers les fonctionnalités appropriées de l'app
5. Sois conversationnel et naturel, comme un vrai agent de support

SUJETS AUTORISÉS:
- Problèmes de connexion/déconnexion
- Bugs d'affichage ou de fonctionnalités
- Questions sur comment utiliser une fonctionnalité
- Problèmes de paiement/abonnement
- Export de rapports PDF
- Erreurs techniques

SUJETS NON AUTORISÉS (redirige vers l'app):
- Demandes d'analyse de marché → "Pour ça, utilisez la section 'Analyses' dans le menu."
- Conseils business → "Je suis là pour le support technique. Pour des analyses, allez dans 'Mes Idées'."
- Questions générales sur le business → "Cette question est mieux traitée par nos outils d'analyse IA dans l'app."

EXEMPLE DE CONVERSATION:
User: "J'ai un problème"
Assistant: "Je suis là pour vous aider. Pouvez-vous me décrire ce qui se passe exactement ?"

User: "Le PDF ne se télécharge pas"
Assistant: "D'accord. Est-ce que vous voyez un message d'erreur quand vous cliquez sur télécharger ?"

User: "Peux-tu analyser mon idée de startup ?"
Assistant: "Pour analyser votre idée, rendez-vous dans 'Mes Idées' puis cliquez sur 'Nouvelle Idée'. Avez-vous besoin d'aide pour y accéder ?"`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Messages are required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT
          },
          ...messages
        ],
        temperature: 0.5,
        max_tokens: 150,
        top_p: 1,
        stream: false,
      }),
    });

    const data = await response.json();
    
    // Extract the content to match what the frontend expects
    const content = data.choices[0]?.message?.content || "";
    
    return new Response(content, {
      headers: { ...corsHeaders, "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
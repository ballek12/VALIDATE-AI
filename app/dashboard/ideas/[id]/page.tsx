"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button } from "@/components/ui/button"
import { 
  Lightbulb, 
  ChevronLeft, 
  Calendar, 
  Target, 
  Users, 
  Clock, 
  Share2, 
  Trash2, 
  Edit,
  Download,
  Sparkles,
  BarChart3,
  TrendingUp,
  ShieldCheck,
  Zap
} from "lucide-react"
import { PremiumAnalysisRenderer } from "@/components/premium-analysis-renderer"

// Mock data for the idea detail (fallback)
const mockIdea = {
  id: "1",
  name: "App de livraison éco-responsable",
  description: "Service de livraison utilisant uniquement des véhicules électriques et des emballages recyclables pour réduire l'empreinte carbone urbaine.",
  problem: "La pollution urbaine liée à la livraison du dernier kilomètre est en constante augmentation, tandis que les consommateurs demandent des alternatives durables.",
  solution: "Une flotte 100% électrique couplée à un algorithme d'optimisation de tournées pour minimiser les kilomètres parcourus.",
  industry: "Logistique verte",
  targetAudience: "B2B - Restaurants & Commerces locaux",
  score: 85,
  status: "validated",
  date: "12 Déc 2024",
  views: 234,
  analysis: `
## 1. Analyse de la Proposition de Valeur
Votre solution s'attaque à un point de douleur majeur : la conformité environnementale et l'image de marque des commerçants.
- **Différenciateur :** Flotte 100% propre vs hybride chez les concurrents.
- **Impact :** Réduction immédiate de 90% des émissions de CO2 par livraison.

## 2. Étude de Marché & Opportunités
Le marché de la logistique verte est en pleine explosion (+25% par an). Les réglementations ZFE (Zones à Faibles Émissions) agissent comme un catalyseur massif pour votre projet.

## 3. Analyse Concurrentielle
Bien que des acteurs comme Stuart ou Deliveroo intègrent des vélos, votre spécialisation exclusive sur le "zéro émission" vous permet de capturer les segments premium et institutionnels.

## 4. Viabilité Économique
Le modèle semble solide. Les coûts opérationnels des véhicules électriques sont plus bas à long terme, compensant l'investissement initial plus élevé.
- **ROI estimé :** 18-24 mois
- **Marge brute cible :** 35%
`
}

export default function IdeaDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [idea, setIdea] = useState<any>(mockIdea)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Tenter de charger les données réelles
    const id = params.id as string
    
    if (id === 'latest') {
      const latest = localStorage.getItem('latest_analysis')
      if (latest) {
        try {
          const parsed = JSON.parse(latest)
          setIdea({
            ...parsed,
            views: 1, // Nouvelle idée
            status: "validated"
          })
        } catch (e) {
          console.error("Erreur parsing latest analysis", e)
        }
      }
    } else {
      // Pour les autres IDs, on pourrait chercher dans une liste d'idées sauvegardées
      const savedIdeas = localStorage.getItem('saved_ideas')
      if (savedIdeas) {
        try {
          const ideas = JSON.parse(savedIdeas)
          const found = ideas.find((i: any) => i.id === id)
          if (found) setIdea(found)
        } catch (e) {
          console.error("Erreur parsing saved ideas", e)
        }
      }
    }
    setLoading(false)
  }, [params.id])

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-500"
    if (score >= 60) return "text-amber-500"
    return "text-red-500"
  }

  if (loading) {
    return <div className="flex items-center justify-center min-h-[400px]">
      <Sparkles className="w-8 h-8 text-[#5100fd] animate-pulse" />
    </div>
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header with Breadcrumb-like back button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => router.push('/dashboard/ideas')}
            className="rounded-full hover:bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-500 border border-emerald-500/20`}>
                Validé
              </span>
              <span className="text-xs text-zinc-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Créé le {idea.date}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-light tracking-tight">{idea.name}</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            onClick={() => {
              // Logic to save the current analysis to saved_ideas
              const savedIdeas = JSON.parse(localStorage.getItem('saved_ideas') || '[]')
              const alreadySaved = savedIdeas.some((i: any) => i.id === (params.id === 'latest' ? idea.id : params.id))
              if (!alreadySaved) {
                const ideaToSave = { ...idea, id: idea.id || Date.now().toString(), date: new Date().toLocaleDateString('fr-FR') }
                localStorage.setItem('saved_ideas', JSON.stringify([...savedIdeas, ideaToSave]))
                alert('Analyse enregistrée avec succès !')
              } else {
                alert('Cette analyse est déjà enregistrée.')
              }
            }}
            className="bg-[#5100fd] hover:bg-[#6610ff] text-white gap-2 shadow-lg shadow-[#5100fd]/20"
          >
            <ShieldCheck className="w-4 h-4" />
            Enregistrer
          </Button>
          <Button variant="outline" className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800 gap-2">
            <Download className="w-4 h-4" />
            Exporter
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Core Info - Horizontal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative rounded-2xl border border-zinc-800 p-1">
            <GlowingEffect blur={0} borderWidth={2} spread={60} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
            <div className="relative bg-zinc-950 rounded-xl p-6 h-full flex flex-col justify-between">
              <div>
                <p className="text-sm text-zinc-400 mb-2">Score de viabilité</p>
                <span className={`text-3xl font-bold ${getScoreColor(idea.score)}`}>{idea.score}%</span>
              </div>
              <div className="mt-4 w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#5100fd] to-[#7c3aed] shadow-[0_0_15px_rgba(81,0,253,0.5)]" 
                  style={{ width: `${idea.score}%` }}
                />
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-zinc-900/30 border border-zinc-800/50 space-y-2">
            <div className="flex items-center gap-2 text-[#5100fd]">
              <Target className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Le Problème</h3>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">{idea.problem}</p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-900/30 border border-zinc-800/50 space-y-2">
            <div className="flex items-center gap-2 text-emerald-500">
              <Zap className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">La Solution</h3>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">{idea.solution}</p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-900/30 border border-zinc-800/50 space-y-2">
            <div className="flex items-center gap-2 text-amber-500">
              <Users className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Cible</h3>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">{idea.targetAudience}</p>
          </div>
        </div>

        {/* AI Analysis Visualization - Full Width */}
        <div className="space-y-6">
          <div className="relative rounded-2xl border border-zinc-800 p-1">
            <GlowingEffect blur={0} borderWidth={2} spread={100} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
            <div className="relative bg-zinc-950 rounded-xl overflow-hidden">
              {/* Analysis Header */}
              <div className="p-6 md:p-8 border-b border-zinc-900 bg-gradient-to-r from-[#5100fd]/5 to-transparent flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#5100fd] flex items-center justify-center shadow-lg shadow-[#5100fd]/20">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-medium">Analyse Stratégique IA</h2>
                    <p className="text-sm text-zinc-500">Générée par ValidateAI Intelligence</p>
                  </div>
                </div>
              </div>

              {/* Analysis Content */}
              <div className="p-6 md:p-8">
                <div className="bg-zinc-900/10 rounded-2xl p-2">
                  <PremiumAnalysisRenderer content={idea.analysis} />
                </div>

                {/* Recommendations Shortcut */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl border border-[#5100fd]/20 bg-[#5100fd]/5 space-y-3">
                    <div className="flex items-center gap-2 text-[#5100fd]">
                      <TrendingUp className="w-5 h-5" />
                      <h4 className="text-sm font-bold uppercase tracking-wider">Potentiel de Croissance</h4>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">Très élevé selon l'analyse sectorielle actuelle. Les indicateurs suggèrent une opportunité de marché majeure.</p>
                  </div>
                  <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-500">
                      <ShieldCheck className="w-5 h-5" />
                      <h4 className="text-sm font-bold uppercase tracking-wider">Recommandation Stratégique</h4>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">Suivre la roadmap détaillée fournie dans l'analyse pour maximiser les chances de succès opérationnel.</p>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-8 border-t border-zinc-900 bg-zinc-900/20 flex justify-center">
                <Button 
                  onClick={() => router.push(`/dashboard/reports/${params.id}`)}
                  className="bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 px-8 h-12 rounded-xl gap-3 transition-all hover:scale-105"
                >
                  <BarChart3 className="w-5 h-5 text-[#5100fd]" />
                  Accéder au rapport complet détaillé
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

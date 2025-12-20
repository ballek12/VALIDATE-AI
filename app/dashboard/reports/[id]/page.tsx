"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  FileText, 
  Download, 
  Share2, 
  ChevronLeft, 
  Calendar, 
  Clock, 
  BarChart3, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Zap,
  Target,
  ArrowUpRight,
  Printer,
  Copy,
  CheckCircle2,
  Info,
  AlertTriangle
} from "lucide-react"
import { PremiumAnalysisRenderer } from "@/components/premium-analysis-renderer"
import { ScoreGauge } from "@/components/analysis/score-gauge"

// Mock data for a detailed report
const mockReport = {
  id: "1",
  name: "Rapport de validation - App de livraison éco-responsable",
  type: "Validation complète",
  date: "12 Déc 2024",
  status: "completed",
  score: 85,
  author: "ValidateAI Engine v2.4",
  readTime: "8 min",
  summary: "Analyse approfondie de la viabilité du projet d'application de livraison utilisant des véhicules électriques et des emballages recyclables.",
  sections: [
    { id: "exec-summary", title: "Résumé Exécutif", icon: Zap },
    { id: "market-analysis", title: "Analyse du Marché", icon: BarChart3 },
    { id: "competitors", title: "Concurrence", icon: Users },
    { id: "swot", title: "Analyse SWOT", icon: TrendingUp },
    { id: "viability", title: "Viabilité Financière", icon: ShieldCheck },
    { id: "roadmap", title: "Roadmap Stratégique", icon: Target },
    { id: "risks", title: "Analyse des Risques", icon: AlertTriangle }
  ],
  content: `
## Résumé Exécutif
L'idée de **livraison éco-responsable** présente un potentiel de marché significatif, particulièrement dans les zones urbaines denses. Le score de **85%** reflète une forte adéquation entre la solution proposée et les tendances actuelles du marché vers la durabilité.

Score Global: 85
Verdict: **GO**

---

## Analyse du Marché
Le marché de la logistique du dernier kilomètre est en pleine mutation. La demande pour des solutions décarbonées explose avec les nouvelles réglementations urbaines.

| Segment | Valeur | Méthodologie |
| --- | --- | --- |
| TAM | 12.5 Md€ | Logistique urbaine Europe |
| SAM | 3.2 Md€ | Livraison dernier km France |
| SOM | 450 M€ | Villes > 200k hab (Cible 3 ans) |

CAGR: 18% sur les 5 prochaines années.

---

## Analyse Concurrentielle
Le paysage est dominé par des acteurs traditionnels, mais la niche éco-responsable reste fragmentée.

| Concurrent | Catégorie | Part de Marché | Menace | Forces clés | Faiblesse |
| --- | --- | --- | --- | --- | --- |
| Stuart | Leader | 35% | Haute | Réseau massif | Image sociale |
| Deliveroo | Challenger | 20% | Moyenne | Notoriété | Focus food |
| **EcoLiv (Vous)** | **Nouveau** | **0%** | **-** | **Full Electrique** | **Notoriété** |

---

## Analyse SWOT

### Forces
- Flotte 100% électrique propriétaire.
- Algorithme d'optimisation de tournées spécialisé "faibles émissions".
- Partenariats exclusifs avec des fabricants d'emballages biodégradables.

### Faiblesses
- Coût d'acquisition initial élevé par véhicule.
- Dépendance aux infrastructures de recharge publiques.
- Équipe opérationnelle à constituer.

### Opportunités
- Extension des Zones à Faibles Émissions (ZFE) dans 42 métropoles.
- Crédits carbone revendables.
- Subventions d'État pour la transition écologique.

### Menaces
- Arrivée de concurrents avec des flottes hybrides plus flexibles.
- Volatilité des coûts de l'électricité.
- Pénurie de composants pour les véhicules électriques.

---

## Viabilité Financière
Le business model repose sur une structure de coûts optimisée et une scalabilité rapide.

| Métrique | Cible Année 1 | Valeur | Benchmark |
| --- | --- | --- | --- |
| Marge Brute | 42% | 1.2 M€ | Secteur: 35% |
| CAC | 85€ | - | Secteur: 110€ |
| LTV | 920€ | - | Secteur: 750€ |
| ROI | 18 mois | - | Secteur: 24 mois |

---

## Roadmap Stratégique
Plan de déploiement par phases pour minimiser les risques opérationnels.

1. **Phase 1: Validation (M0-M3)**: Lancement du pilote à Lyon avec 5 véhicules.
2. **Phase 2: Optimisation (M3-M6)**: Ajustement du modèle opérationnel et levée de fonds.
3. **Phase 3: Expansion (M6-M12)**: Déploiement à Paris, Bordeaux et Nantes.

---

## Analyse des Risques
Identification et stratégies de mitigation des points de friction.

| Risque | Probabilité | Impact | Stratégie |
| --- | --- | --- | --- |
| Retard livraison véhicules | Haute | Significatif | Location temporaire fleet |
| Réglementation changeante | Basse | Critique | Veille juridique active |
| Recrutement livreurs | Moyenne | Modéré | Package social attractif |
`
}

export default function ReportDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [activeSection, setActiveSection] = useState("exec-summary")
  const [copied, setCopied] = useState(false)
  const [report, setReport] = useState(mockReport)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = params.id as string
    
    if (id === 'latest') {
      const latest = localStorage.getItem('latest_analysis')
      if (latest) {
        try {
          const parsed = JSON.parse(latest)
          setReport({
            id: 'latest',
            name: `Rapport de validation - ${parsed.name || parsed.title || 'Nouveau Projet'}`,
            type: "Validation complète",
            date: parsed.date || new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }),
            status: "completed",
            score: parsed.score || 80,
            author: "ValidateAI Engine v2.4",
            readTime: "8 min",
            summary: parsed.description || "Analyse approfondie de la viabilité du projet.",
            sections: [
              { id: "exec-summary", title: "Résumé Exécutif", icon: Zap },
              { id: "market-analysis", title: "Analyse du Marché", icon: BarChart3 },
              { id: "competitors", title: "Concurrence", icon: Users },
              { id: "swot", title: "Analyse SWOT", icon: TrendingUp },
              { id: "viability", title: "Viabilité Financière", icon: ShieldCheck },
              { id: "roadmap", title: "Roadmap Stratégique", icon: Target },
              { id: "risks", title: "Analyse des Risques", icon: AlertTriangle }
            ],
            content: parsed.analysis || parsed.content || ""
          })
        } catch (e) {
          console.error("Erreur parsing latest analysis", e)
        }
      }
    } else if (id !== "1") {
      // Pour les autres IDs, on pourrait charger depuis une API
      // Pour l'instant, on garde les mocks ou on affiche une erreur
    }
    setLoading(false)
  }, [params.id])

  // Track active section on scroll
  useEffect(() => {
    if (loading) return

    const observers = new Map()
    
    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(callback, {
      rootMargin: '-100px 0px -70% 0px',
      threshold: 0
    })

    report.sections.forEach(section => {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [loading, report.sections])

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5100fd]"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Top Navigation & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-900">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => router.push('/dashboard/reports')}
            className="rounded-full hover:bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge className="bg-[#5100fd]/10 text-[#5100fd] border-[#5100fd]/20 hover:bg-[#5100fd]/20 transition-colors">
                {report.type}
              </Badge>
              <span className="text-xs text-zinc-500 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Généré le {report.date}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-light tracking-tight text-white">{report.name}</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            onClick={() => {
              const savedReports = JSON.parse(localStorage.getItem('saved_reports') || '[]')
              const alreadySaved = savedReports.some((r: any) => r.id === (params.id === 'latest' ? report.id : params.id))
              if (!alreadySaved) {
                const reportToSave = { ...report, id: report.id || Date.now().toString() }
                localStorage.setItem('saved_reports', JSON.stringify([...savedReports, reportToSave]))
                alert('Rapport enregistré avec succès !')
              } else {
                alert('Ce rapport est déjà enregistré.')
              }
            }}
            className="bg-[#5100fd] hover:bg-[#6610ff] text-white gap-2 shadow-lg shadow-[#5100fd]/20"
          >
            <ShieldCheck className="w-4 h-4" />
            Enregistrer
          </Button>
          <Button 
            variant="outline"
            className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800 gap-2"
          >
            <Download className="w-4 h-4" />
            Télécharger PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Main Content Area - Full Width */}
        <div className="space-y-8">
          {/* Report Summary Header */}
          <div className="relative rounded-3xl border border-zinc-800 p-1 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#5100fd]/10 blur-[100px] -mr-32 -mt-32" />
            <div className="relative bg-zinc-950 rounded-[22px] p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-20 h-20 rounded-2xl bg-[#5100fd] flex items-center justify-center shadow-2xl shadow-[#5100fd]/40 shrink-0">
                  <FileText className="w-10 h-10 text-white" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl md:text-3xl font-medium text-white">Résumé de l'analyse</h2>
                  <p className="text-lg text-zinc-400 leading-relaxed max-w-3xl">
                    {report.summary}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400">
                      <Users className="w-3.5 h-3.5" />
                      Audience: B2B
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400">
                      <Target className="w-3.5 h-3.5" />
                      Marché: Logistique
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400">
                      <Zap className="w-3.5 h-3.5" />
                      Impact: Élevé
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Content */}
          <div className="relative rounded-3xl border border-zinc-800 p-1">
            <div className="relative bg-zinc-950 rounded-[22px] p-8 md:p-12">
              <PremiumAnalysisRenderer content={report.content} />

              {/* End of Report Action */}
              <div className="mt-16 pt-12 border-t border-zinc-900 flex flex-col items-center text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-medium text-white">Fin du rapport d'analyse</h3>
                  <p className="text-zinc-500">Ce rapport a été généré dynamiquement en fonction de vos critères spécifiques.</p>
                </div>
                <div className="flex gap-4">
                  <Button className="bg-[#5100fd] hover:bg-[#6610ff] text-white px-8 h-12 rounded-xl">
                    Télécharger le rapport (PDF)
                  </Button>
                  <Button variant="outline" onClick={() => router.push('/dashboard/ideas/new')} className="bg-zinc-950 border-zinc-800 text-white hover:bg-zinc-900 h-12 rounded-xl px-8">
                    Analyser une autre idée
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

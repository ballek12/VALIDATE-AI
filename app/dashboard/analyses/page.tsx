"use client"

import { useState, useEffect } from "react"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TrendingUp, TrendingDown, Users, DollarSign, Globe, Search, Sparkles, Download, ArrowRight, Lightbulb, Trash2 } from "lucide-react"
import { analyzeWithAI, parseAnalysisToSections } from "@/lib/ai-service"
import { downloadReportAsPDF, type ReportData } from "@/lib/pdf-generator"
import { LoadingAnalysis } from "@/components/loading-analysis"
import { motion, AnimatePresence } from "framer-motion"
import { ViabilityScoreChart } from "@/components/viability-score-chart"
import { MarketDataChart } from "@/components/market-data-chart"
import { AnalysesSkeleton } from "@/components/skeletons"
import { toast } from "sonner"
import { DataTable } from "@/components/analysis/data-table"
import { getSupabaseClient } from "@/lib/supabase/client"

const defaultMetrics = [
  { name: "Taille du marche", value: "--", change: "--", changeType: "neutral" as const, icon: Globe, description: "Marche adressable total" },
  { name: "Croissance annuelle", value: "--", change: "--", changeType: "neutral" as const, icon: TrendingUp, description: "CAGR projete sur 5 ans" },
  { name: "Concurrents identifies", value: "--", change: "--", changeType: "neutral" as const, icon: Users, description: "Dans votre segment" },
  { name: "Investissements secteur", value: "--", change: "--", changeType: "neutral" as const, icon: DollarSign, description: "Leves au Q4 2024" },
]

export default function AnalysesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [liveAnalysis, setLiveAnalysis] = useState<string | null>(null)
  const [structuredData, setStructuredData] = useState<any>(null)
  const [metrics, setMetrics] = useState(defaultMetrics)
  const [recentAnalyses, setRecentAnalyses] = useState<{id: string, query: string, analysis: string, date: string, structuredData?: any}[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchRecentAnalyses = async () => {
      const supabase = getSupabaseClient()
      
      // Récupérer les analyses récentes
      const { data, error } = await supabase
        .from('market_analyses')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10)
      
      if (error) {
        console.error("Error fetching analyses:", error)
        toast.error("Erreur lors du chargement des analyses")
      } else if (data) {
        setRecentAnalyses(data.map((a: any) => ({
          id: a.id,
          query: a.query,
          analysis: a.analysis_content,
          date: a.created_at ? new Date(a.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : 'N/A',
          structuredData: null
        })))
      }

      // Récupérer les stats pour les métriques
      const { count: analysesCount } = await supabase
        .from('market_analyses')
        .select('*', { count: 'exact', head: true })

      const { count: competitorsCount } = await supabase
        .from('competitors')
        .select('*', { count: 'exact', head: true })

      const { data: ideasData } = await supabase
        .from('ideas')
        .select('score')

      // Calculer les métriques réelles
      const avgScore = ideasData && ideasData.length > 0
        ? Math.round(ideasData.reduce((acc: number, curr: any) => acc + (curr.score || 0), 0) / ideasData.length)
        : 0

      setMetrics([
        { 
          name: "Analyses réalisées", 
          value: (analysesCount || 0).toString(), 
          change: `+${analysesCount || 0}`, 
          changeType: "positive" as const, 
          icon: Globe, 
          description: "Total des analyses de marché" 
        },
        { 
          name: "Score moyen", 
          value: `${avgScore}%`, 
          change: avgScore > 70 ? "+5%" : "-", 
          changeType: avgScore > 70 ? "positive" as const : "neutral" as const, 
          icon: TrendingUp, 
          description: "Score de viabilité moyen" 
        },
        { 
          name: "Concurrents analysés", 
          value: (competitorsCount || 0).toString(), 
          change: `+${competitorsCount || 0}`, 
          changeType: "neutral" as const, 
          icon: Users, 
          description: "Dans votre veille concurrentielle" 
        },
        { 
          name: "Idées évaluées", 
          value: (ideasData?.length || 0).toString(), 
          change: `+${ideasData?.length || 0}`, 
          changeType: "positive" as const, 
          icon: DollarSign, 
          description: "Idées passées en revue" 
        },
      ])

      setIsLoading(false)
    }

    fetchRecentAnalyses()
  }, [])

  const saveAnalyses = async (newAnalysis: { query: string, analysis: string, structuredData?: any }) => {
    const supabase = getSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) return

    const { data, error } = await supabase
      .from('market_analyses')
      .insert({
        user_id: user.id,
        query: newAnalysis.query,
        analysis_content: newAnalysis.analysis,
      })
      .select()
      .single()

    if (error) {
      console.error("Error saving analysis:", error)
      toast.error("Erreur lors de la sauvegarde")
    } else if (data) {
      const formatted = {
        id: data.id,
        query: data.query,
        analysis: data.analysis_content,
        date: data.created_at ? new Date(data.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : 'N/A',
        structuredData: newAnalysis.structuredData
      }
      setRecentAnalyses(prev => [formatted, ...prev])
    }
  }

  const handleDeleteAnalysis = async (id: string) => {
    const supabase = getSupabaseClient()
    const { error } = await supabase
      .from('market_analyses')
      .delete()
      .eq('id', id)

    if (error) {
      toast.error("Erreur lors de la suppression")
    } else {
      setRecentAnalyses(prev => prev.filter(a => a.id !== id))
      toast.success("Analyse supprimée")
    }
  }

  const handleQuickAnalysis = async () => {
    if (!searchQuery.trim()) return
    
    setIsAnalyzing(true)
    try {
      const response = await analyzeWithAI({
        type: "market",
        query: searchQuery,
      })
      if (response.success) {
        setLiveAnalysis(response.analysis)
        
        // Extraire les données structurées du JSON ou du texte
        let extractedData = response.structuredData
        
        // Si pas de JSON structuré, essayer d'extraire les métriques du texte
        if (!extractedData) {
          extractedData = extractMarketDataFromText(response.analysis)
        }
        
        setStructuredData(extractedData)
        
        // Mettre à jour les métriques avec les données du marché analysé
        if (extractedData?.metrics) {
          const updatedMetrics = extractedData.metrics.map((m: any, i: number) => ({
            ...m,
            icon: defaultMetrics[i % defaultMetrics.length].icon,
            changeType: "positive" as const
          }))
          setMetrics(updatedMetrics)
        } else {
          // Extraire les métriques clés du texte d'analyse
          const textMetrics = extractMetricsFromAnalysis(response.analysis)
          setMetrics(textMetrics)
        }

        // Sauvegarder dans Supabase
        await saveAnalyses({
          query: searchQuery,
          analysis: response.analysis,
          structuredData: extractedData
        })
      }
    } catch (error) {
      console.error("Erreur analyse:", error)
      toast.error("Erreur lors de l'analyse")
    } finally {
      setIsAnalyzing(false)
    }
  }

  // Fonction pour extraire les métriques du texte d'analyse
  const extractMetricsFromAnalysis = (text: string) => {
    const metrics = []
    
    // Extraire TAM/Taille du marché
    const tamMatch = text.match(/TAM[^:]*:\s*\$?([\d.,]+)\s*(Mds?|B|milliards?|billions?|M|millions?)/i) ||
                     text.match(/marché\s+(?:total|global)[^:]*:\s*\$?([\d.,]+)\s*(Mds?|B|milliards?|billions?|M|millions?)/i) ||
                     text.match(/\$?([\d.,]+)\s*(Mds?|B|milliards?)\s*(?:de\s+)?(?:TAM|marché)/i)
    
    if (tamMatch) {
      metrics.push({
        name: "Taille du marché (TAM)",
        value: `${tamMatch[1]}${tamMatch[2]}`,
        change: "+",
        changeType: "positive" as const,
        icon: Globe,
        description: "Marché adressable total"
      })
    } else {
      metrics.push({
        name: "Taille du marché",
        value: "Voir analyse",
        change: "-",
        changeType: "neutral" as const,
        icon: Globe,
        description: "Marché adressable total"
      })
    }
    
    // Extraire CAGR/Croissance
    const cagrMatch = text.match(/CAGR[^:]*:\s*\+?([\d.,]+)\s*%/i) ||
                      text.match(/croissance[^:]*:\s*\+?([\d.,]+)\s*%/i) ||
                      text.match(/\+?([\d.,]+)\s*%\s*(?:de\s+)?(?:CAGR|croissance)/i)
    
    if (cagrMatch) {
      metrics.push({
        name: "Croissance annuelle",
        value: `${cagrMatch[1]}%`,
        change: `+${cagrMatch[1]}%`,
        changeType: "positive" as const,
        icon: TrendingUp,
        description: "CAGR projeté"
      })
    } else {
      metrics.push({
        name: "Croissance",
        value: "Voir analyse",
        change: "-",
        changeType: "neutral" as const,
        icon: TrendingUp,
        description: "Taux de croissance"
      })
    }
    
    // Extraire nombre de concurrents
    const competitorsMatch = text.match(/(\d+)\s*(?:concurrents?|acteurs?|players?)/i) ||
                             text.match(/concurrents?[^:]*:\s*(\d+)/i)
    
    metrics.push({
      name: "Concurrents identifiés",
      value: competitorsMatch ? competitorsMatch[1] : "Voir analyse",
      change: competitorsMatch ? `+${competitorsMatch[1]}` : "-",
      changeType: "neutral" as const,
      icon: Users,
      description: "Dans ce segment"
    })
    
    // Extraire SAM ou investissements
    const samMatch = text.match(/SAM[^:]*:\s*\$?([\d.,]+)\s*(Mds?|B|M|millions?)/i) ||
                     text.match(/investissements?[^:]*:\s*\$?([\d.,]+)\s*(Mds?|B|M|millions?)/i)
    
    metrics.push({
      name: samMatch ? "SAM" : "Investissements",
      value: samMatch ? `${samMatch[1]}${samMatch[2]}` : "Voir analyse",
      change: samMatch ? "+" : "-",
      changeType: samMatch ? "positive" as const : "neutral" as const,
      icon: DollarSign,
      description: samMatch ? "Marché adressable" : "Dans le secteur"
    })
    
    return metrics
  }

  // Fonction pour extraire les données de marché structurées
  const extractMarketDataFromText = (text: string) => {
    const data: any = {}
    
    // Essayer d'extraire le JSON si présent
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/)
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[1])
      } catch (e) {
        console.error("Erreur parsing JSON:", e)
      }
    }
    
    return data
  }

  const handleRecentClick = (item: any) => {
    setSearchQuery(item.query)
    setLiveAnalysis(item.analysis)
    setStructuredData(item.structuredData || null)
    if (item.structuredData?.metrics) {
      const updatedMetrics = item.structuredData.metrics.map((m: any, i: number) => ({
        ...m,
        icon: defaultMetrics[i % defaultMetrics.length].icon
      }))
      setMetrics(updatedMetrics)
    } else {
      setMetrics(defaultMetrics)
    }
  }

  const handleDownloadAnalysis = () => {
    if (!liveAnalysis) return
    
    const sections = parseAnalysisToSections(liveAnalysis)
    const reportData: ReportData = {
      title: `Analyse: ${searchQuery}`,
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      sections,
    }
    downloadReportAsPDF(reportData)
  }

  if (isLoading) {
    return <AnalysesSkeleton />
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-light">Analyses de marche</h1>
          <p className="text-zinc-400 mt-1">Vue d'ensemble et analyse en temps reel par IA</p>
        </div>
        {liveAnalysis && (
          <Button onClick={() => setLiveAnalysis(null)} variant="outline" className="border-zinc-800 text-zinc-400 hover:text-white">
            Nouvelle analyse
          </Button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {isAnalyzing ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <LoadingAnalysis />
          </motion.div>
        ) : liveAnalysis ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Analysis Result Header */}
            <div className="relative rounded-2xl border border-[#5100fd]/30 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#5100fd]/5 to-transparent" />
              <div className="relative p-6 lg:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#5100fd] flex items-center justify-center shadow-lg shadow-[#5100fd]/20">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-medium">Resultats de l'analyse</h2>
                      <p className="text-sm text-zinc-400">Genere pour : <span className="text-white">{searchQuery}</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button onClick={handleDownloadAnalysis} className="bg-white text-black hover:bg-zinc-200 gap-2">
                      <Download className="w-4 h-4" />
                      Telecharger le rapport
                    </Button>
                  </div>
                </div>

                {/* Métriques clés extraites de l'analyse */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {metrics.map((metric, idx) => (
                    <div key={idx} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="p-2 rounded-lg bg-zinc-800">
                          <metric.icon className="w-4 h-4 text-[#5100fd]" />
                        </div>
                        {metric.changeType === "positive" && (
                          <span className="text-xs text-emerald-500 flex items-center">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            {metric.change}
                          </span>
                        )}
                      </div>
                      <p className="text-xl font-bold text-white">{metric.value}</p>
                      <p className="text-xs text-zinc-500 mt-1">{metric.name}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    {parseAnalysisToSections(liveAnalysis).map((section, idx) => (
                      <div key={idx} className="space-y-4">
                        <h3 className="text-lg font-medium flex items-center gap-2">
                          <div className="w-1.5 h-6 bg-[#5100fd] rounded-full" />
                          {section.title}
                        </h3>
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
                          <div className="prose prose-invert prose-sm max-w-none">
                            {section.content.split('\n').map((line, lIdx) => {
                              if (line.startsWith('- ')) return <li key={lIdx} className="text-zinc-400 mb-2">{line.replace('- ', '')}</li>
                              if (line.trim()) return <p key={lIdx} className="text-zinc-400 mb-4 leading-relaxed">{line}</p>
                              return null
                            })}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Dynamic Charts for Live Analysis */}
                    {structuredData && (
                      <div className="space-y-8 pt-8 border-t border-zinc-800">
                        <h3 className="text-xl font-medium flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-[#5100fd]" />
                          Visualisation des données
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {structuredData.viability && (
                            <div className="relative rounded-xl border border-zinc-800 p-1">
                              <GlowingEffect blur={0} borderWidth={1} spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
                              <div className="relative rounded-lg overflow-hidden">
                                <ViabilityScoreChart data={structuredData.viability.map((v: any) => ({
                                  date: v.subject,
                                  score: v.score,
                                  moyenne: Math.round(v.score * 0.8) // Mock average for comparison
                                }))} />
                              </div>
                            </div>
                          )}

                          {structuredData.marketData && (
                            <div className="relative rounded-xl border border-zinc-800 p-1">
                              <GlowingEffect blur={0} borderWidth={1} spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
                              <div className="relative rounded-lg overflow-hidden">
                                <MarketDataChart data={structuredData.marketData.map((d: any, i: number) => ({
                                  date: d.name,
                                  analyses: d.value,
                                  idees: Math.round(d.value * 0.6) // Mock ideas for comparison
                                }))} />
                              </div>
                            </div>
                          )}
                        </div>

                        {structuredData.details && (
                          <div className="space-y-4">
                            <h4 className="font-medium text-zinc-300">Détails segmentés</h4>
                            <DataTable 
                              headers={Object.keys(structuredData.details[0] || {})} 
                              rows={structuredData.details} 
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
                      <h4 className="font-medium mb-4 flex items-center gap-2 text-[#5100fd]">
                        <Lightbulb className="w-4 h-4" />
                        Actions recommandees
                      </h4>
                      <ul className="space-y-4">
                        <li className="flex items-start gap-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                          <ArrowRight className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                          <p className="text-xs text-zinc-300">Valider la demande aupres d'un panel de 50 clients potentiels.</p>
                        </li>
                        <li className="flex items-start gap-3 p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                          <ArrowRight className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                          <p className="text-xs text-zinc-300">Analyser les tarifs des 3 principaux concurrents identifies.</p>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-[#5100fd]/10 border border-[#5100fd]/20 rounded-xl p-6">
                      <h4 className="font-medium mb-2">Besoin d'aller plus loin ?</h4>
                      <p className="text-xs text-zinc-400 mb-4">
                        Nos experts peuvent vous accompagner dans la mise en œuvre de cette strategie.
                      </p>
                      <Button variant="link" className="p-0 h-auto text-[#5100fd] text-xs hover:text-[#6610ff]">
                        Prendre rendez-vous <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="initial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Quick Analysis Search */}
            <div className="relative rounded-xl border border-[#5100fd]/30 p-1">
              <GlowingEffect blur={0} borderWidth={2} spread={80} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
              <div className="relative bg-zinc-950 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#5100fd]/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-[#5100fd]" />
                  </div>
                  <div>
                    <h2 className="font-medium">Nouvelle analyse</h2>
                    <p className="text-sm text-zinc-400">Posez une question sur n'importe quel marche ou secteur</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <Input
                      placeholder="Ex: Marche des applications de sante mentale en Europe..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleQuickAnalysis()}
                      className="pl-10 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]"
                    />
                  </div>
                  <Button
                    onClick={handleQuickAnalysis}
                    disabled={!searchQuery.trim() || isAnalyzing}
                    className="bg-[#5100fd] hover:bg-[#6610ff] text-white gap-2 px-6"
                  >
                    <Sparkles className="w-4 h-4" />
                    Analyser
                  </Button>
                </div>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {metrics.map((metric) => (
                <div key={metric.name} className="relative rounded-xl border border-zinc-800 p-1">
                  <GlowingEffect blur={0} borderWidth={2} spread={60} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
                  <div className="relative bg-zinc-950 rounded-lg p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2 rounded-lg bg-zinc-900">
                        <metric.icon className="w-5 h-5 text-[#5100fd]" />
                      </div>
                      <div className={`flex items-center text-sm ${
                        metric.changeType === "positive" ? "text-emerald-500" : metric.changeType === "negative" ? "text-red-500" : "text-zinc-400"
                      }`}>
                        {metric.changeType === "positive" ? <TrendingUp className="w-4 h-4 mr-1" /> : metric.changeType === "negative" ? <TrendingDown className="w-4 h-4 mr-1" /> : null}
                        {metric.change}
                      </div>
                    </div>
                    <p className="text-2xl font-semibold">{metric.value}</p>
                    <p className="text-sm text-zinc-400 mt-1">{metric.name}</p>
                    <p className="text-xs text-zinc-500 mt-2">{metric.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chart Section */}
            <div className="relative rounded-xl border border-zinc-800 p-1">
              <GlowingEffect blur={0} borderWidth={2} spread={80} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
              <div className="relative rounded-lg overflow-hidden">
                <ViabilityScoreChart />
              </div>
            </div>

            {/* Bar Chart Section */}
            <div className="relative rounded-xl border border-zinc-800 p-1">
              <GlowingEffect blur={0} borderWidth={2} spread={80} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
              <div className="relative rounded-lg overflow-hidden">
                <MarketDataChart />
              </div>
            </div>

            {/* Recent Analyses List */}
            {recentAnalyses.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Analyses récentes</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recentAnalyses.map((item) => (
                    <div key={item.id} className="group relative bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-[#5100fd]/50 transition-colors cursor-pointer" onClick={() => {
                      setSearchQuery(item.query)
                      setLiveAnalysis(item.analysis)
                    }}>
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#5100fd]" />
                          <span className="text-xs text-zinc-500">{item.date}</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDeleteAnalysis(item.id)
                          }}
                          className="p-1 hover:bg-red-500/10 rounded text-zinc-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="font-medium text-sm line-clamp-1">{item.query}</p>
                      <p className="text-xs text-zinc-500 mt-1 line-clamp-2">{item.analysis.substring(0, 100)}...</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

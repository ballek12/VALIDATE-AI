"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { getSupabaseClient } from "@/lib/supabase/client"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, ExternalLink, TrendingUp, TrendingDown, Users, DollarSign, Globe, Star, Trash2, Loader2, X, LayoutGrid, List, Sparkles, Eye, ShieldCheck, Zap, Target, FileDown } from "lucide-react"
import { analyzeCompetitor } from "@/lib/ai-service"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { generateCompetitorPDF } from "@/lib/pdf-service"

interface Competitor {
  id: string | number
  name: string
  logo: string
  website: string
  description: string
  funding: string
  employees: string
  founded: string
  score: number
  strengths: string[]
  weaknesses: string[]
  strategy: string
  trend: "up" | "down" | "stable"
  analysis_content?: string
}

export default function CompetitorsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [competitors, setCompetitors] = useState<Competitor[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid")
  const [newCompetitor, setNewCompetitor] = useState({ name: "", website: "" })

  useEffect(() => {
    const fetchCompetitors = async () => {
      const supabase = getSupabaseClient()
      const { data, error } = await supabase
        .from('competitors')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error("Error fetching competitors:", error)
        toast.error("Erreur lors du chargement des concurrents")
      } else if (data) {
        setCompetitors(data.map((c: any) => ({
          ...c,
          strengths: c.strengths || [],
          weaknesses: c.weaknesses || [],
          trend: c.trend || "stable"
        })))
      }
      setIsLoading(false)
    }

    fetchCompetitors()
  }, [])

  const saveCompetitor = async (analyzedData: any) => {
    const supabase = getSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) return

    const { data, error } = await supabase
      .from('competitors')
      .insert({
        user_id: user.id,
        name: analyzedData.name,
        logo: analyzedData.logo,
        website: analyzedData.website,
        description: analyzedData.description,
        funding: analyzedData.funding,
        employees: analyzedData.employees,
        founded: analyzedData.founded,
        score: analyzedData.score,
        strengths: analyzedData.strengths,
        weaknesses: analyzedData.weaknesses,
        strategy: analyzedData.strategy,
        trend: analyzedData.trend,
        analysis_content: analyzedData.analysis_content || null
      })
      .select()
      .single()

    if (error) {
      console.error("Error saving competitor:", error)
      toast.error("Erreur lors de la sauvegarde")
    } else if (data) {
      setCompetitors(prev => [{
        ...data,
        strengths: data.strengths || [],
        weaknesses: data.weaknesses || [],
        trend: data.trend || "stable"
      } as Competitor, ...prev])
      toast.success("Concurrent ajouté et analysé avec succès")
    }
  }

  const handleDelete = async (id: string | number) => {
    const supabase = getSupabaseClient()
    const { error } = await supabase
      .from('competitors')
      .delete()
      .eq('id', String(id))

    if (error) {
      toast.error("Erreur lors de la suppression")
    } else {
      setCompetitors(prev => prev.filter(c => c.id !== id))
      toast.success("Concurrent supprimé")
    }
  }

  const handleViewDetail = (id: string | number) => {
    router.push(`/dashboard/competitors/${id}`)
  }

  const handleAddCompetitor = async () => {
    if (!newCompetitor.name || !newCompetitor.website) {
      toast.error("Veuillez remplir tous les champs")
      return
    }

    setIsAnalyzing(true)
    try {
      const response = await analyzeCompetitor(newCompetitor.name, `Site web: ${newCompetitor.website}`)
      
      if (response.success) {
        const analyzedData = parseCompetitorAnalysis(response.analysis, newCompetitor.name, newCompetitor.website)
        await saveCompetitor(analyzedData)
        setIsAddDialogOpen(false)
        setNewCompetitor({ name: "", website: "" })
      }
    } catch (error) {
      console.error("Erreur:", error)
      toast.error("Erreur lors de l'analyse du concurrent")
    } finally {
      setIsAnalyzing(false)
    }
  }

  function parseCompetitorAnalysis(markdown: string, name: string, website: string) {
    // Essayer d'abord d'extraire le JSON structuré
    const jsonMatch = markdown.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[1]);
        return {
          id: Date.now(),
          name: parsed.name || name,
          logo: parsed.logo || name.substring(0, 2).toUpperCase(),
          website: parsed.website || website,
          description: parsed.description || "Analyse en cours d'optimisation.",
          funding: parsed.funding || "N/A",
          employees: parsed.employees || "N/A",
          founded: parsed.founded || "N/A",
          score: typeof parsed.score === 'number' ? parsed.score : 70,
          strengths: Array.isArray(parsed.strengths) ? parsed.strengths : ["Innovation", "Expertise secteur"],
          weaknesses: Array.isArray(parsed.weaknesses) ? parsed.weaknesses : ["Notoriété à renforcer"],
          strategy: parsed.strategy || "Surveillez de près leurs prochaines mises à jour.",
          trend: ["up", "down", "stable"].includes(parsed.trend) ? parsed.trend : "stable",
          analysis_content: markdown.replace(/```json\s*[\s\S]*?\s*```/, '').trim()
        };
      } catch (e) {
        console.error("Erreur parsing JSON concurrent:", e);
      }
    }

    // Fallback: parsing manuel du markdown
    const lines = markdown.split("\n")
    const cleanMarkdown = (text: string) => {
      return text
        .replace(/\*\*/g, "")
        .replace(/\[\d+\]/g, "")
        .trim()
    }

    const result = {
      id: Date.now(),
      name: name,
      logo: name.substring(0, 2).toUpperCase(),
      website: website,
      description: "",
      funding: "N/A",
      employees: "N/A",
      founded: "N/A",
      score: 70,
      strengths: [] as string[],
      weaknesses: [] as string[],
      strategy: "",
      trend: "stable" as const,
      analysis_content: markdown
    }

    let currentSection = ""
    for (const line of lines) {
      const cleanLine = line.trim()
      if (!cleanLine) continue

      if (cleanLine.startsWith("#")) {
        currentSection = cleanLine.toLowerCase()
        continue
      }

      // Extraction depuis les tableaux Markdown
      if (cleanLine.startsWith("|")) {
        const cells = cleanLine.split("|").map(c => cleanMarkdown(c))
        if (cells.length < 3) continue

        // Analyse Corporate (Fiche d'identité)
        if (currentSection.includes("corporate") || currentSection.includes("identité")) {
          const key = cells[1]?.toLowerCase() || ""
          const value = cells[2] || "N/A"
          if (key.includes("effectifs")) result.employees = value
          if (key.includes("création") || key.includes("date")) result.founded = value
        }

        // Santé Financière
        if (currentSection.includes("financière") || currentSection.includes("financement")) {
          const key = cells[1]?.toLowerCase() || ""
          const value = cells[2] || "N/A"
          if (key.includes("financement total") || key.includes("total levé")) {
            result.funding = value
          }
        }

        // SWOT (Forces et Faiblesses dans un tableau)
        if (currentSection.includes("swot") || currentSection.includes("comparative")) {
          if (!cells[1].toLowerCase().includes("forces") && !cells[1].toLowerCase().includes("internes")) {
            if (cells[1] && cells[1] !== "-" && cells[1] !== "N/A" && cells[1].length > 3) {
              const strength = cells[1].replace(/^- /, "").replace(/^\*\*/, "").replace(/\*\*:.*$/, "").trim()
              if (strength && !result.strengths.includes(strength)) result.strengths.push(strength)
            }
            if (cells[2] && cells[2] !== "-" && cells[2] !== "N/A" && cells[2].length > 3) {
              const weakness = cells[2].replace(/^- /, "").replace(/^\*\*/, "").replace(/\*\*:.*$/, "").trim()
              if (weakness && !result.weaknesses.includes(weakness)) result.weaknesses.push(weakness)
            }
          }
        }
      }

      // Description
      if (currentSection.includes("produit") || currentSection.includes("proposition de valeur") || currentSection.includes("offre") || currentSection.includes("disséction")) {
        if (!result.description && !cleanLine.startsWith("|") && !cleanLine.startsWith("#") && !cleanLine.startsWith("-") && cleanLine.length > 20) {
          result.description = cleanMarkdown(cleanLine)
        }
      }

      // Stratégie
      if (currentSection.includes("marketing") || currentSection.includes("go-to-market") || currentSection.includes("gtm")) {
        if (!result.strategy && !cleanLine.startsWith("|") && !cleanLine.startsWith("#") && !cleanLine.startsWith("-") && cleanLine.length > 30) {
          result.strategy = cleanMarkdown(cleanLine)
        }
      }

      // Forces et Faiblesses (Listes)
      if (cleanLine.startsWith("-") || cleanLine.startsWith("*") || /^\d+\./.test(cleanLine)) {
        const item = cleanMarkdown(cleanLine.replace(/^([-*]|\d+\.)\s+/, "").replace(/\[|\]/g, ""))
        if (item.toLowerCase() === "forces" || item.toLowerCase() === "faiblesses") continue
        
        if (currentSection.includes("forces") && !result.strengths.includes(item) && item.length > 3) {
          result.strengths.push(item)
        }
        if (currentSection.includes("faiblesses") && !result.weaknesses.includes(item) && item.length > 3) {
          result.weaknesses.push(item)
        }
      }

      // Stratégie de contre-attaque
      if (currentSection.includes("contre-attaque") || currentSection.includes("recommandations")) {
        if (!result.strategy && !cleanLine.startsWith("|") && !cleanLine.startsWith("#") && !cleanLine.startsWith("-") && cleanLine.length > 30) {
          result.strategy = cleanMarkdown(cleanLine)
        }
      }
    }

    // Fallbacks
    if (!result.description) result.description = "Analyse en cours d'optimisation."
    if (result.strengths.length === 0) result.strengths = ["Innovation", "Expertise secteur"]
    if (result.weaknesses.length === 0) result.weaknesses = ["Notoriété à renforcer", "Scalabilité"]
    
    // Limiter à 3 éléments max
    result.strengths = result.strengths.slice(0, 3)
    result.weaknesses = result.weaknesses.slice(0, 3)
    
    // Nettoyage final
    result.employees = cleanMarkdown(result.employees)
    result.funding = cleanMarkdown(result.funding)
    result.founded = cleanMarkdown(result.founded)
    
    // Génération d'une stratégie si manquante
    if (!result.strategy && result.weaknesses.length > 0) {
      const mainWeakness = result.weaknesses[0].toLowerCase()
      if (mainWeakness.includes("prix") || mainWeakness.includes("cher")) {
        result.strategy = `Misez sur une tarification agressive et plus transparente pour capturer leur part de marché sensible au coût.`
      } else if (mainWeakness.includes("complexe") || mainWeakness.includes("ux")) {
        result.strategy = `Positionnez votre solution comme l'alternative "zéro formation" avec une UX ultra-simplifiée.`
      } else if (mainWeakness.includes("client") || mainWeakness.includes("notoriété")) {
        result.strategy = `Exploitez leur manque de preuve sociale en mettant en avant vos propres témoignages clients et votre stabilité.`
      } else {
        result.strategy = `Concentrez vos efforts marketing sur leur point le plus vulnérable : ${result.weaknesses[0]}.`
      }
    } else if (!result.strategy) {
      result.strategy = "Surveillez de près leurs prochaines mises à jour pour identifier une ouverture sur un segment de niche."
    }

    // Calcul du score
    const positiveWords = ["leader", "fort", "croissance", "innovant", "unique", "référence"]
    const negativeWords = ["faible", "retard", "limité", "risque", "complexe", "cher"]
    
    let score = 75
    const content = markdown.toLowerCase()
    positiveWords.forEach(w => { if (content.includes(w)) score += 2 })
    negativeWords.forEach(w => { if (content.includes(w)) score -= 2 })
    
    result.score = Math.max(40, Math.min(98, score))
    return result
  }

  const filteredCompetitors = competitors.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-[#5100fd]" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-light">Analyse concurrentielle</h1>
          <p className="text-zinc-400 mt-1">Suivez et analysez vos concurrents en temps réel</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-zinc-900 rounded-lg p-1 border border-zinc-800">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-md transition-colors ${viewMode === "table" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <Button 
            onClick={() => setIsAddDialogOpen(true)}
            className="bg-[#5100fd] hover:bg-[#6610ff] text-white rounded-lg gap-2"
          >
            <Plus className="w-4 h-4" />
            Ajouter un concurrent
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <Input
          placeholder="Rechercher un concurrent..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] focus:ring-[#5100fd]"
        />
      </div>

      {/* View Content */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredCompetitors.map((competitor) => (
            <div key={competitor.id} className="relative rounded-xl border border-zinc-800 p-1 group">
              <GlowingEffect
                blur={0}
                borderWidth={2}
                spread={60}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative bg-zinc-950 rounded-lg p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5100fd] to-[#7c3aed] flex items-center justify-center text-lg font-bold">
                      {competitor.logo}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{competitor.name}</h3>
                        {competitor.trend === "up" ? (
                          <TrendingUp className="w-4 h-4 text-emerald-500" />
                        ) : competitor.trend === "down" ? (
                          <TrendingDown className="w-4 h-4 text-red-500" />
                        ) : null}
                      </div>
                      <a
                        href={competitor.website.startsWith("http") ? competitor.website : `https://${competitor.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm text-zinc-400 hover:text-[#5100fd]"
                      >
                        <Globe className="w-3 h-3" />
                        {competitor.website.replace("https://", "").replace("http://", "")}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right mr-2">
                      <p className="text-2xl font-bold text-[#5100fd]">{competitor.score}</p>
                      <p className="text-xs text-zinc-500">Score</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <button 
                        onClick={() => handleDelete(competitor.id)}
                        className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 mb-6 line-clamp-2 min-h-[40px]">{competitor.description}</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-zinc-800">
                  <div className="text-center">
                    <p className="font-medium text-white">{competitor.funding}</p>
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1">Levé</p>
                  </div>
                  <div className="text-center border-x border-zinc-800">
                    <p className="font-medium text-white">{competitor.employees}</p>
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1">Employés</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-white">{competitor.founded}</p>
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1">Fondé</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto gap-2">
                  <div className="flex -space-x-2">
                    {competitor.strengths.slice(0, 2).map((_, i) => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-zinc-950 bg-emerald-500/20 flex items-center justify-center">
                        <ShieldCheck className="w-3 h-3 text-emerald-500" />
                      </div>
                    ))}
                    {competitor.weaknesses.slice(0, 1).map((_, i) => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-zinc-950 bg-red-500/20 flex items-center justify-center">
                        <Zap className="w-3 h-3 text-red-500" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                       variant="outline" 
                       size="sm"
                       onClick={() => generateCompetitorPDF(competitor)}
                       className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white h-8 w-8 p-0"
                       title="Télécharger PDF"
                     >
                       <FileDown className="w-3.5 h-3.5" />
                     </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewDetail(competitor.id)}
                      className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300 hover:text-white gap-2 h-8"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Consulter
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-400">Concurrent</TableHead>
                <TableHead className="text-zinc-400">Financement</TableHead>
                <TableHead className="text-zinc-400">Effectifs</TableHead>
                <TableHead className="text-zinc-400">Score</TableHead>
                <TableHead className="text-zinc-400 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCompetitors.map((competitor) => (
                <TableRow key={competitor.id} className="border-zinc-800 hover:bg-zinc-800/50 group">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#5100fd]/10 flex items-center justify-center text-[#5100fd] text-xs font-bold">
                        {competitor.logo}
                      </div>
                      <div>
                        <div className="text-white flex items-center gap-2">
                          {competitor.name}
                          <a 
                            href={competitor.website.startsWith("http") ? competitor.website : `https://${competitor.website}`} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-zinc-600 hover:text-[#5100fd]"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <div className="text-xs text-zinc-500 line-clamp-1 max-w-[300px]">{competitor.description}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-zinc-400">{competitor.funding}</TableCell>
                  <TableCell className="text-zinc-400">{competitor.employees}</TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      competitor.score >= 80 ? 'bg-emerald-500/10 text-emerald-500' : 
                      competitor.score >= 60 ? 'bg-amber-500/10 text-amber-500' : 
                      'bg-zinc-500/10 text-zinc-400'
                    }`}>
                      {competitor.score}/100
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => generateCompetitorPDF(competitor)}
                        className="h-8 w-8 text-zinc-500 hover:text-white"
                        title="Télécharger PDF"
                      >
                        <FileDown className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleViewDetail(competitor.id)}
                        className="h-8 w-8 text-zinc-500 hover:text-white"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(competitor.id)}
                        className="h-8 w-8 text-zinc-500 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Add Competitor Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="bg-zinc-950 border-zinc-800 text-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Ajouter un concurrent</DialogTitle>
            <DialogDescription className="text-zinc-400">
              L'IA effectuera une recherche en temps réel pour extraire les données du concurrent.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom de l'entreprise</Label>
              <Input
                id="name"
                placeholder="Ex: Stripe"
                value={newCompetitor.name}
                onChange={(e) => setNewCompetitor({ ...newCompetitor, name: e.target.value })}
                className="bg-zinc-900 border-zinc-800 focus:border-[#5100fd]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Lien du site web</Label>
              <Input
                id="website"
                placeholder="Ex: stripe.com"
                value={newCompetitor.website}
                onChange={(e) => setNewCompetitor({ ...newCompetitor, website: e.target.value })}
                className="bg-zinc-900 border-zinc-800 focus:border-[#5100fd]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsAddDialogOpen(false)}
              className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-white"
            >
              Annuler
            </Button>
            <Button
              onClick={handleAddCompetitor}
              disabled={isAnalyzing || !newCompetitor.name || !newCompetitor.website}
              className="bg-[#5100fd] hover:bg-[#6610ff] text-white gap-2"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyse en cours...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analyser et ajouter
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

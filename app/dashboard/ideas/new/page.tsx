"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Sparkles, Lightbulb, Target, Users, Loader2, CheckCircle, AlertCircle, Download } from "lucide-react"
import Link from "next/link"
import { analyzeIdea, parseAnalysisToSections, calculateViabilityScore, type IdeaFormData } from "@/lib/ai-service"
import { downloadReportAsPDF, type ReportData } from "@/lib/pdf-generator"

const industries = [
  "SaaS / Logiciel",
  "E-commerce",
  "FinTech",
  "HealthTech",
  "EdTech",
  "Marketplace",
  "Mobile App",
  "IA / Machine Learning",
  "IoT",
  "Autre",
]

const targetAudiences = [
  "B2B - Grandes entreprises",
  "B2B - PME",
  "B2B - Startups",
  "B2C - Grand public",
  "B2C - Niche specifique",
  "B2B2C",
]

export default function NewIdeaPage() {
  const router = useRouter()
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<string | null>(null)
  const [analysisScore, setAnalysisScore] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState<IdeaFormData>({
    name: "",
    description: "",
    problem: "",
    solution: "",
    industry: "",
    targetAudience: "",
    competitors: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsAnalyzing(true)
    setError(null)
    setAnalysisResult(null)

    try {
      const response = await analyzeIdea(formData)
      if (response.success) {
        // Sauvegarder l'analyse en local pour la récupérer sur la page de détails
        const analysisData = {
          ...formData,
          analysis: response.analysis,
          score: calculateViabilityScore(response.analysis),
          date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
        }
        localStorage.setItem('latest_analysis', JSON.stringify(analysisData))
        
        // Rediriger vers la page de détails
        router.push('/dashboard/ideas/latest') 
      } else {
        setError(response.error || "Erreur lors de l'analyse")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inattendue")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleDownloadPDF = () => {
    if (!analysisResult) return

    const sections = parseAnalysisToSections(analysisResult)
    const reportData: ReportData = {
      title: `Analyse: ${formData.name}`,
      subtitle: formData.description,
      date: new Date().toLocaleDateString('fr-FR', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      }),
      score: analysisScore || undefined,
      sections,
      metadata: {
        industry: formData.industry,
        targetAudience: formData.targetAudience,
        competitors: formData.competitors,
      },
    }

    downloadReportAsPDF(reportData)
  }

  const isFormValid =
    formData.name && formData.description && formData.problem && formData.solution && formData.industry

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-500 bg-emerald-500/10"
    if (score >= 60) return "text-amber-500 bg-amber-500/10"
    return "text-red-500 bg-red-500/10"
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard/ideas"
          className="p-2 hover:bg-zinc-900 rounded-lg transition-colors text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl lg:text-3xl font-light">Nouvelle Idee</h1>
          <p className="text-zinc-400 mt-1">Decrivez votre idee pour obtenir une analyse complete par IA</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="relative rounded-xl border border-zinc-800 p-1">
          <GlowingEffect blur={0} borderWidth={2} spread={80} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
          <div className="relative bg-zinc-950 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-[#5100fd]/10 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-[#5100fd]" />
              </div>
              <div>
                <h2 className="font-medium">Informations de base</h2>
                <p className="text-sm text-zinc-400">Decrivez votre idee en quelques mots</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-zinc-300">Nom de l'idee *</Label>
                <Input
                  id="name"
                  placeholder="Ex: App de livraison eco-responsable"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] focus:ring-[#5100fd]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-zinc-300">Description courte *</Label>
                <Textarea
                  id="description"
                  placeholder="Decrivez votre idee en 2-3 phrases..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] focus:ring-[#5100fd] min-h-[100px]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="industry" className="text-zinc-300">Secteur d'activite *</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                  {industries.map((industry) => (
                    <button
                      key={industry}
                      type="button"
                      onClick={() => setFormData({ ...formData, industry })}
                      className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                        formData.industry === industry
                          ? "bg-[#5100fd] text-white"
                          : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800"
                      }`}
                    >
                      {industry}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Problem & Solution */}
        <div className="relative rounded-xl border border-zinc-800 p-1">
          <GlowingEffect blur={0} borderWidth={2} spread={80} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
          <div className="relative bg-zinc-950 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <h2 className="font-medium">Probleme & Solution</h2>
                <p className="text-sm text-zinc-400">Quel probleme resolvez-vous ?</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="problem" className="text-zinc-300">Le probleme *</Label>
                <Textarea
                  id="problem"
                  placeholder="Quel probleme votre idee resout-elle ? Pour qui ?"
                  value={formData.problem}
                  onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                  className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] focus:ring-[#5100fd] min-h-[100px]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="solution" className="text-zinc-300">Votre solution *</Label>
                <Textarea
                  id="solution"
                  placeholder="Comment votre produit/service resout ce probleme ?"
                  value={formData.solution}
                  onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                  className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] focus:ring-[#5100fd] min-h-[100px]"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Target & Competition */}
        <div className="relative rounded-xl border border-zinc-800 p-1">
          <GlowingEffect blur={0} borderWidth={2} spread={80} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
          <div className="relative bg-zinc-950 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h2 className="font-medium">Cible & Concurrence</h2>
                <p className="text-sm text-zinc-400">Qui sont vos clients et concurrents ?</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Audience cible</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {targetAudiences.map((audience) => (
                    <button
                      key={audience}
                      type="button"
                      onClick={() => setFormData({ ...formData, targetAudience: audience })}
                      className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 text-left ${
                        formData.targetAudience === audience
                          ? "bg-[#5100fd] text-white"
                          : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800"
                      }`}
                    >
                      {audience}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="competitors" className="text-zinc-300">Concurrents connus (optionnel)</Label>
                <Textarea
                  id="competitors"
                  placeholder="Listez vos principaux concurrents..."
                  value={formData.competitors}
                  onChange={(e) => setFormData({ ...formData, competitors: e.target.value })}
                  className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] focus:ring-[#5100fd] min-h-[80px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between pt-4">
          <Link href="/dashboard/ideas">
            <Button type="button" variant="outline" className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800 hover:text-white">
              Annuler
            </Button>
          </Link>
          <Button
            type="submit"
            disabled={!isFormValid || isAnalyzing}
            className="bg-[#5100fd] hover:bg-[#6610ff] text-white rounded-lg gap-2 px-8 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyse IA en cours...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Analyser mon idee
              </>
            )}
          </Button>
        </div>
      </form>


      {/* Error Message */}
      {error && (
        <div className="relative rounded-xl border border-red-500/20 p-1">
          <div className="relative bg-red-500/5 rounded-lg p-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <p className="text-red-400">{error}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

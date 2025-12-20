"use client"

import { useState } from "react"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FileText, Download, Eye, Calendar, Plus, BarChart3, TrendingUp, Users, X, Loader2, Sparkles, ArrowRight, Trash2 } from "lucide-react"
import { analyzeWithAI, parseAnalysisToSections, type AnalysisType } from "@/lib/ai-service"
import { downloadReportAsPDF, type ReportData } from "@/lib/pdf-generator"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { getSupabaseClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { useEffect } from "react"

interface Report {
  id: string | number
  name: string
  type: string
  date: string
  status: string
  score: number | null
  pages: number
  content: string | null
}

const reportTypes = [
  { value: "due-diligence", label: "Due Diligence Complete", description: "Analyse approfondie de viabilite" },
  { value: "market", label: "Analyse de Marche", description: "TAM/SAM/SOM et tendances" },
  { value: "competitor", label: "Analyse Concurrentielle", description: "Etude des concurrents" },
  { value: "idea", label: "Validation d'Idee", description: "Evaluation rapide" },
]

const getTypeIcon = (type: string) => {
  switch (type) {
    case "Validation complete": return TrendingUp
    case "Analyse de marche": return BarChart3
    case "Analyse concurrentielle": return Users
    default: return FileText
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "Validation complete": return "bg-emerald-500/10 text-emerald-500"
    case "Analyse de marche": return "bg-blue-500/10 text-blue-500"
    case "Analyse concurrentielle": return "bg-amber-500/10 text-amber-500"
    default: return "bg-[#5100fd]/10 text-[#5100fd]"
  }
}

export default function ReportsPage() {
  const router = useRouter()
  const [reports, setReports] = useState<Report[]>([])
  const [showNewReport, setShowNewReport] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedReport, setGeneratedReport] = useState<string | null>(null)
  const [newReportData, setNewReportData] = useState({
    type: "due-diligence" as AnalysisType,
    subject: "",
    context: "",
  })
  const [reportStats, setReportStats] = useState([
    { name: "Rapports generes", value: "0", icon: FileText },
    { name: "Analyses ce mois", value: "0", icon: BarChart3 },
    { name: "Score moyen", value: "0%", icon: TrendingUp },
    { name: "Idees validees", value: "0", icon: Users },
  ])

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchReports = async () => {
      const supabase = getSupabaseClient()
      
      // Récupérer les rapports
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error("Error fetching reports:", error)
        toast.error("Erreur lors du chargement des rapports")
      } else if (data) {
        setReports(data.map((r: any) => ({
          ...r,
          date: r.created_at ? new Date(r.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'
        })))
      }

      // Calculer les stats
      const { count: reportsCount } = await supabase
        .from('reports')
        .select('*', { count: 'exact', head: true })

      const { data: ideasData } = await supabase
        .from('ideas')
        .select('score, status')

      const validatedIdeas = ideasData?.filter((i: any) => i.status === 'validated').length || 0
      const avgScore = ideasData && ideasData.length > 0
        ? Math.round(ideasData.reduce((acc: number, curr: any) => acc + (curr.score || 0), 0) / ideasData.length)
        : 0

      setReportStats([
        { name: "Rapports generes", value: (reportsCount || 0).toString(), icon: FileText },
        { name: "Analyses ce mois", value: (reportsCount || 0).toString(), icon: BarChart3 },
        { name: "Score moyen", value: `${avgScore}%`, icon: TrendingUp },
        { name: "Idees validees", value: validatedIdeas.toString(), icon: Users },
      ])

      setIsLoading(false)
    }

    fetchReports()
  }, [])

  const saveReport = async (reportData: any) => {
    const supabase = getSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) return

    const { data, error } = await supabase
      .from('reports')
      .insert({
        user_id: user.id,
        name: reportData.name,
        type: reportData.type,
        subject: reportData.subject,
        context: reportData.context,
        content: reportData.content,
        score: reportData.score,
        pages: reportData.pages,
        status: reportData.status
      })
      .select()
      .single()

    if (error) {
      console.error("Error saving report:", error)
      toast.error("Erreur lors de la sauvegarde")
    } else if (data) {
      setReports(prev => [{
        ...data,
        date: data.created_at ? new Date(data.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'
      } as any, ...prev])
    }
  }

  const handleDelete = async (id: string | number) => {
    const supabase = getSupabaseClient()
    const { error } = await supabase
      .from('reports')
      .delete()
      .eq('id', String(id))

    if (error) {
      toast.error("Erreur lors de la suppression")
    } else {
      setReports(prev => prev.filter(r => r.id !== id))
      toast.success("Rapport supprimé")
    }
  }

  const handleGenerateReport = async () => {
    if (!newReportData.subject) return
    
    setIsGenerating(true)
    try {
      const response = await analyzeWithAI({
        type: newReportData.type,
        query: newReportData.subject,
        details: newReportData.context ? { context: newReportData.context } : undefined,
      })
      
      if (response.success) {
        setGeneratedReport(response.analysis)
        const newReport = {
          name: `Rapport ${reportTypes.find(t => t.value === newReportData.type)?.label} - ${newReportData.subject}`,
          type: newReportData.type,
          subject: newReportData.subject,
          context: newReportData.context,
          content: response.analysis,
          score: (response as any).structuredData?.score || null,
          pages: Math.ceil(response.analysis.length / 2000),
          status: "completed" as const,
        }
        await saveReport(newReport)
        toast.success("Rapport généré avec succès")
      }
    } catch (error) {
      console.error("Erreur generation:", error)
      toast.error("Erreur lors de la génération du rapport")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownloadPDF = () => {
    if (!generatedReport) return

    const sections = parseAnalysisToSections(generatedReport)
    const typeLabel = reportTypes.find(t => t.value === newReportData.type)?.label || "Rapport"
    
    const reportData: ReportData = {
      title: `${typeLabel}: ${newReportData.subject}`,
      subtitle: newReportData.context || undefined,
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      sections,
    }

    downloadReportAsPDF(reportData)
  }

  const resetForm = () => {
    setShowNewReport(false)
    setGeneratedReport(null)
    setNewReportData({ type: "due-diligence", subject: "", context: "" })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-light">Rapports</h1>
          <p className="text-zinc-400 mt-1">Generez et telechargez vos rapports d'analyse IA</p>
        </div>
        <Button 
          onClick={() => setShowNewReport(true)}
          className="bg-[#5100fd] hover:bg-[#6610ff] text-white rounded-lg gap-2"
        >
          <Plus className="w-4 h-4" />
          Nouveau rapport
        </Button>
      </div>

      {/* New Report Modal */}
      {showNewReport && (
        <div className="relative rounded-xl border border-[#5100fd]/30 p-1">
          <GlowingEffect blur={0} borderWidth={2} spread={80} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
          <div className="relative bg-zinc-950 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#5100fd]/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#5100fd]" />
                </div>
                <div>
                  <h2 className="font-medium">Generer un nouveau rapport</h2>
                  <p className="text-sm text-zinc-400">L'IA analysera votre sujet en profondeur</p>
                </div>
              </div>
              <button onClick={resetForm} className="p-2 hover:bg-zinc-800 rounded-lg">
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>

            {!generatedReport ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-zinc-300">Type de rapport</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {reportTypes.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setNewReportData({ ...newReportData, type: type.value as AnalysisType })}
                        className={`p-3 rounded-lg text-left transition-all ${
                          newReportData.type === type.value
                            ? "bg-[#5100fd] text-white"
                            : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 border border-zinc-800"
                        }`}
                      >
                        <p className="font-medium text-sm">{type.label}</p>
                        <p className={`text-xs mt-1 ${newReportData.type === type.value ? "text-white/70" : "text-zinc-500"}`}>
                          {type.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-zinc-300">Sujet de l'analyse *</Label>
                  <Input
                    id="subject"
                    placeholder="Ex: Marche des applications de fitness en France"
                    value={newReportData.subject}
                    onChange={(e) => setNewReportData({ ...newReportData, subject: e.target.value })}
                    className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="context" className="text-zinc-300">Contexte additionnel (optionnel)</Label>
                  <Textarea
                    id="context"
                    placeholder="Ajoutez des details specifiques pour affiner l'analyse..."
                    value={newReportData.context}
                    onChange={(e) => setNewReportData({ ...newReportData, context: e.target.value })}
                    className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] min-h-[80px]"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={resetForm} className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800">
                    Annuler
                  </Button>
                  <Button
                    onClick={handleGenerateReport}
                    disabled={!newReportData.subject || isGenerating}
                    className="bg-[#5100fd] hover:bg-[#6610ff] text-white gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Generation en cours...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generer le rapport
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-emerald-500">Rapport genere avec succes</h3>
                  <Button onClick={handleDownloadPDF} className="bg-[#5100fd] hover:bg-[#6610ff] text-white gap-2">
                    <Download className="w-4 h-4" />
                    Telecharger PDF
                  </Button>
                </div>
                
                <div className="max-h-96 overflow-y-auto bg-zinc-900 rounded-lg p-4">
                  <div className="prose prose-invert prose-sm max-w-none">
                    {generatedReport.split('\n').map((line, index) => {
                      if (line.startsWith('## ')) {
                        return <h3 key={index} className="text-lg font-semibold text-white mt-4 mb-2">{line.replace('## ', '')}</h3>
                      }
                      if (line.startsWith('### ')) {
                        return <h4 key={index} className="text-base font-medium text-zinc-200 mt-3 mb-1">{line.replace('### ', '')}</h4>
                      }
                      if (line.startsWith('- ')) {
                        return <li key={index} className="ml-4 text-zinc-400 text-sm">{line.replace('- ', '')}</li>
                      }
                      if (line.trim()) {
                        return <p key={index} className="text-zinc-400 text-sm">{line}</p>
                      }
                      return null
                    })}
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button variant="outline" onClick={resetForm} className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800">
                    Fermer
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}


      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {reportStats.map((stat) => (
          <div key={stat.name} className="relative rounded-xl border border-zinc-800 p-1">
            <GlowingEffect blur={0} borderWidth={2} spread={60} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
            <div className="relative bg-zinc-950 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-zinc-900">
                  <stat.icon className="w-4 h-4 text-[#5100fd]" />
                </div>
                <div>
                  <p className="text-xl font-semibold">{stat.value}</p>
                  <p className="text-xs text-zinc-400">{stat.name}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reports List */}
      <div className="relative rounded-xl border border-zinc-800 p-1">
        <GlowingEffect blur={0} borderWidth={2} spread={80} glow={true} disabled={false} proximity={64} inactiveZone={0.01} />
        <div className="relative bg-zinc-950 rounded-lg">
          {/* Table Header */}
          <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-4 border-b border-zinc-800 text-sm font-medium text-zinc-400">
            <div className="col-span-5">Rapport</div>
            <div className="col-span-2">Type</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-1">Pages</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Reports */}
          <div className="divide-y divide-zinc-800">
            {reports.map((report) => {
              const TypeIcon = getTypeIcon(report.type)
              return (
                <div 
                  key={report.id} 
                  onClick={() => router.push(`/dashboard/reports/${report.id}`)}
                  className="px-6 py-4 hover:bg-zinc-900/50 transition-colors cursor-pointer group/row"
                >
                  <div className="lg:grid lg:grid-cols-12 lg:gap-4 lg:items-center space-y-3 lg:space-y-0">
                    {/* Name */}
                    <div className="col-span-5 flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-zinc-900 group-hover/row:bg-[#5100fd]/10 transition-colors">
                        <FileText className="w-5 h-5 text-[#5100fd]" />
                      </div>
                      <div>
                        <p className="font-medium group-hover/row:text-[#5100fd] transition-colors">{report.name}</p>
                        {report.score && <p className="text-sm text-zinc-500">Score: {report.score}%</p>}
                      </div>
                    </div>

                    {/* Type */}
                    <div className="col-span-2">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs ${getTypeColor(report.type)}`}>
                        <TypeIcon className="w-3 h-3" />
                        {report.type}
                      </span>
                    </div>

                    {/* Date */}
                    <div className="col-span-2 flex items-center gap-1.5 text-sm text-zinc-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {report.date}
                    </div>

                    {/* Pages */}
                    <div className="col-span-1 text-sm text-zinc-400">{report.pages} pages</div>

                    {/* Actions */}
                    <div className="col-span-2 flex items-center justify-end gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/dashboard/reports/${report.id}`)
                        }}
                        className="bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800 hover:text-white"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Voir
                      </Button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDelete(report.id)
                        }}
                        className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

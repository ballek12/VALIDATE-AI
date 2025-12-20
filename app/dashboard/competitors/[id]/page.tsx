"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft, 
  Globe, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Target, 
  Users, 
  DollarSign, 
  Calendar,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Search
} from "lucide-react"
import Link from "next/link"
import { generateCompetitorPDF } from "@/lib/pdf-service"

interface Competitor {
  id: number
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
}

export default function CompetitorDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [competitor, setCompetitor] = useState<Competitor | null>(null)

  const cleanText = (text: string) => {
    if (!text) return ""
    return text
      .replace(/\*\*/g, "")
      .replace(/\[\d+\]/g, "")
      .trim()
  }

  useEffect(() => {
    const saved = localStorage.getItem("competitors")
    if (saved) {
      const competitors = JSON.parse(saved)
      const found = competitors.find((c: Competitor) => c.id.toString() === params.id)
      if (found) {
        setCompetitor(found)
      }
    }
  }, [params.id])

  if (!competitor) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <Search className="w-12 h-12 text-zinc-800 mb-4" />
        <h2 className="text-xl font-medium text-white mb-2">Concurrent non trouvé</h2>
        <p className="text-zinc-500 mb-6">Les données de ce concurrent ne sont pas disponibles.</p>
        <Link href="/dashboard/competitors">
          <Button variant="outline" className="border-zinc-800 bg-zinc-900">
            Retour à la liste
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500">
      {/* Header & Back Navigation */}
      <div className="flex flex-col gap-4">
        <Link 
          href="/dashboard/competitors" 
          className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors w-fit text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux concurrents
        </Link>

        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5100fd] to-[#7c3aed] flex items-center justify-center text-2xl font-bold shadow-lg shadow-[#5100fd]/20">
            {competitor.logo}
          </div>
          <div>
            <div className="flex flex-col items-center gap-2 mb-2">
              <h1 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">{competitor.name}</h1>
              <div className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1.5 ${
                competitor.trend === "up" ? "bg-emerald-500/10 text-emerald-500" :
                competitor.trend === "down" ? "bg-red-500/10 text-red-500" :
                "bg-zinc-500/10 text-zinc-500"
              }`}>
                {competitor.trend === "up" ? <TrendingUp className="w-3 h-3" /> : 
                 competitor.trend === "down" ? <TrendingDown className="w-3 h-3" /> : null}
                {competitor.trend.toUpperCase()}
              </div>
            </div>
            <a 
              href={competitor.website.startsWith('http') ? competitor.website : `https://${competitor.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 text-zinc-400 hover:text-[#5100fd] transition-colors text-sm"
            >
              <Globe className="w-4 h-4" />
              {competitor.website}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Content - Centralized */}
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Score & Market Position - Centralized */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 flex flex-col items-center text-center gap-6">
          <div className="flex items-center gap-8">
            <div className="pr-8 border-r border-zinc-800">
              <div className="text-6xl font-black text-[#5100fd] mb-1">{competitor.score}</div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Score Global</div>
            </div>
            <div className="space-y-3">
              <div className="text-sm text-zinc-400">Position sur le marché</div>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div 
                    key={i} 
                    className={`h-2 w-10 rounded-full ${
                      i <= Math.round(competitor.score / 20) 
                        ? "bg-[#5100fd]" 
                        : "bg-zinc-800"
                    }`} 
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Identity Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-zinc-800">
              <DollarSign className="w-4 h-4 text-[#5100fd]" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Financement</div>
              <div className="font-semibold text-white">{cleanText(competitor.funding)}</div>
            </div>
          </div>
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-zinc-800">
              <Users className="w-4 h-4 text-[#5100fd]" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Employés</div>
              <div className="font-semibold text-white">{cleanText(competitor.employees)}</div>
            </div>
          </div>
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-zinc-800">
              <Calendar className="w-4 h-4 text-[#5100fd]" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Fondé en</div>
              <div className="font-semibold text-white">{cleanText(competitor.founded)}</div>
            </div>
          </div>
        </div>

        {/* Value Proposition */}
        <section className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-8 text-center">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center justify-center gap-3">
            <Sparkles className="w-5 h-5 text-[#5100fd]" />
            Proposition de Valeur
          </h3>
          <p className="text-zinc-300 text-xl leading-relaxed italic max-w-2xl mx-auto">
            "{cleanText(competitor.description)}"
          </p>
        </section>

        {/* Performance Strategy */}
        <section className="bg-gradient-to-b from-[#5100fd]/10 to-transparent border border-[#5100fd]/20 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Target className="w-48 h-48 text-[#5100fd]" />
          </div>
          <div className="relative z-10 text-center">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center justify-center gap-3">
              <Target className="w-5 h-5 text-[#5100fd]" />
              Stratégie de Surperformance
            </h3>
            <p className="text-2xl text-zinc-100 font-medium leading-relaxed max-w-3xl mx-auto">
              {cleanText(competitor.strategy)}
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <div className="px-4 py-1.5 rounded-full bg-[#5100fd]/10 text-[#5100fd] text-xs font-bold border border-[#5100fd]/20">
                ACTION RECOMMANDÉE
              </div>
              <div className="px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold border border-emerald-500/20">
                OPPORTUNITÉ DÉTECTÉE
              </div>
            </div>
          </div>
        </section>

        {/* SWOT - Centralized */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-8">
            <h3 className="text-sm font-bold text-emerald-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              Forces Clés
            </h3>
            <ul className="space-y-4">
              {competitor.strengths.map((s, i) => (
                <li key={i} className="flex gap-3 text-zinc-300 group">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="leading-relaxed">{cleanText(s)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-8">
            <h3 className="text-sm font-bold text-red-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Faiblesses à Exploiter
            </h3>
            <ul className="space-y-4">
              {competitor.weaknesses.map((w, i) => (
                <li key={i} className="flex gap-3 text-zinc-300 group">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-red-500 shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="leading-relaxed">{cleanText(w)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Button 
            className="w-full sm:w-auto bg-[#5100fd] hover:bg-[#6610ff] text-white px-12 py-6 rounded-2xl gap-3 text-lg transition-all hover:scale-105 active:scale-95"
            onClick={() => window.open(competitor.website.startsWith('http') ? competitor.website : `https://${competitor.website}`, '_blank')}
          >
            Visiter le site web
            <ExternalLink className="w-5 h-5" />
          </Button>
          <Button 
            variant="outline"
            className="w-full sm:w-auto border-zinc-800 bg-zinc-900 px-12 py-6 rounded-2xl text-zinc-400 hover:text-white transition-all"
            onClick={() => generateCompetitorPDF(competitor)}
          >
            Générer un rapport PDF
          </Button>
        </div>
      </div>
    </div>
  )
}

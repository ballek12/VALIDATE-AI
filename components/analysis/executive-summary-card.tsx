"use client"

import { TrendingUp, TrendingDown, Minus, LucideIcon, ShieldCheck } from "lucide-react"
import { motion } from "framer-motion"

interface KPI {
  label: string
  value: string
  change?: string
  trend?: "up" | "down" | "neutral"
  icon: LucideIcon
  color: string
}

interface ExecutiveSummaryCardProps {
  verdict: "GO" | "NO-GO" | "GO CONDITIONNEL"
  score: number
  kpis: KPI[]
  summary: string
}

export function ExecutiveSummaryCard({ verdict, score, kpis, summary }: ExecutiveSummaryCardProps) {
  const verdictConfig = {
    "GO": { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-500" },
    "NO-GO": { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-500" },
    "GO CONDITIONNEL": { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-500" }
  }

  const config = verdictConfig[verdict]
  const scoreColor = score >= 80 ? "text-emerald-500" : score >= 60 ? "text-amber-500" : "text-red-500"

  return (
    <div className="space-y-8">
      {/* Verdict & Score */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`relative overflow-hidden p-8 rounded-3xl ${config.bg} border ${config.border} shadow-2xl`}
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <ShieldCheck className="w-24 h-24" />
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Recommandation Stratégique</p>
          <p className={`text-4xl md:text-5xl font-black tracking-tight ${config.text}`}>{verdict}</p>
          <p className="mt-4 text-sm text-zinc-400 max-w-[200px]">Basé sur l'analyse multi-critères de viabilité commerciale.</p>
        </motion.div>

        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">Score de Viabilité Global</p>
          <div className="flex items-baseline gap-2 mb-6">
            <span className={`text-5xl md:text-6xl font-black ${scoreColor}`}>{score}</span>
            <span className="text-2xl text-zinc-500 font-medium">/100</span>
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-zinc-800/50 rounded-full overflow-hidden p-0.5 border border-zinc-700/30">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${score}%` }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#5100fd] via-[#7c3aed] to-[#a855f7] shadow-[0_0_15px_rgba(81,0,253,0.4)]"
              />
            </div>
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-zinc-500 font-bold px-1">
              <span>Risque élevé</span>
              <span>Potentiel maximum</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* KPIs Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <motion.div
            key={kpi.label}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="group relative p-6 rounded-2xl bg-zinc-950 border border-zinc-900 hover:border-[#5100fd]/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl ${kpi.color} group-hover:scale-110 transition-transform duration-300`}>
                <kpi.icon className="w-5 h-5" />
              </div>
              {kpi.trend && (
                <div className={`flex items-center px-2 py-1 rounded-full text-[10px] font-bold ${
                  kpi.trend === "up" ? "bg-emerald-500/10 text-emerald-500" : 
                  kpi.trend === "down" ? "bg-red-500/10 text-red-500" : "bg-zinc-800 text-zinc-400"
                }`}>
                  {kpi.trend === "up" ? <TrendingUp className="w-3 h-3 mr-1" /> :
                   kpi.trend === "down" ? <TrendingDown className="w-3 h-3 mr-1" /> :
                   <Minus className="w-3 h-3 mr-1" />}
                  {kpi.change}
                </div>
              )}
            </div>
            <p className="text-2xl font-bold text-white mb-1">{kpi.value}</p>
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Summary Text */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="relative p-8 rounded-3xl bg-zinc-950 border border-zinc-900 overflow-hidden group"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-[#5100fd] opacity-50" />
        <div className="relative">
          <h4 className="text-sm font-bold text-[#5100fd] uppercase tracking-[0.2em] mb-4">Perspective Stratégique</h4>
          <p className="text-lg text-zinc-300 leading-relaxed font-light">
            {summary}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

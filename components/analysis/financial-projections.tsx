"use client"

import { motion } from "framer-motion"
import { TrendingUp, DollarSign, Users, BarChart3 } from "lucide-react"

interface FinancialMetric {
  label: string
  value: string
  description?: string
  icon: any
}

interface FinancialProjectionsProps {
  metrics: FinancialMetric[]
  summary?: string
}

export function FinancialProjections({ metrics, summary }: FinancialProjectionsProps) {
  return (
    <div className="p-8 rounded-2xl bg-zinc-950 border border-zinc-800">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">Unit Economics & Projections</h3>
          <p className="text-sm text-zinc-500">Indicateurs de performance financière cibles</p>
        </div>
        <BarChart3 className="w-6 h-6 text-[#5100fd]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 hover:border-[#5100fd]/30 transition-colors group"
          >
            <div className="p-2.5 w-fit rounded-xl bg-zinc-950 border border-zinc-800 mb-4 group-hover:border-[#5100fd]/50 transition-colors">
              <metric.icon className="w-5 h-5 text-[#5100fd]" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-1">{metric.label}</p>
            <p className="text-2xl font-bold text-white mb-2">{metric.value}</p>
            {metric.description && (
              <p className="text-xs text-zinc-500 leading-relaxed">{metric.description}</p>
            )}
          </motion.div>
        ))}
      </div>

      {summary && (
        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#5100fd]/10 to-transparent border border-[#5100fd]/20">
          <div className="flex gap-4">
            <div className="p-2 h-fit rounded-lg bg-[#5100fd]/20">
              <TrendingUp className="w-4 h-4 text-[#5100fd]" />
            </div>
            <div>
              <p className="text-sm font-bold text-white mb-1">Analyse de Rentabilité</p>
              <p className="text-sm text-zinc-400 leading-relaxed">{summary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

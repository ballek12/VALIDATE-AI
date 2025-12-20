"use client"

import { motion } from "framer-motion"
import { AlertCircle, AlertTriangle, ShieldAlert } from "lucide-react"

interface Risk {
  id: string
  label: string
  probability: "Haute" | "Moyenne" | "Basse" | "H" | "M" | "B"
  impact: "Critique" | "Significatif" | "Modéré" | "C" | "S" | "M"
  mitigation: string
}

interface RiskHeatmapProps {
  risks: Risk[]
}

const probMap = {
  "Haute": 2, "H": 2,
  "Moyenne": 1, "M": 1,
  "Basse": 0, "B": 0
}

const impactMap = {
  "Critique": 2, "C": 2,
  "Significatif": 1, "S": 1,
  "Modéré": 0, "M": 0
}

export function RiskHeatmap({ risks }: RiskHeatmapProps) {
  const getRiskLevel = (p: string, i: string) => {
    const score = probMap[p as keyof typeof probMap] + impactMap[i as keyof typeof impactMap]
    if (score >= 3) return "high"
    if (score >= 2) return "medium"
    return "low"
  }

  const riskStyles = {
    high: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-500", icon: ShieldAlert },
    medium: { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-500", icon: AlertTriangle },
    low: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-500", icon: AlertCircle },
  }

  return (
    <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-medium text-white">Matrice des Risques</h3>
          <p className="text-sm text-zinc-500">Probabilité vs Impact stratégique</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {risks.map((risk, index) => {
          const level = getRiskLevel(risk.probability, risk.impact)
          const style = riskStyles[level]
          const Icon = style.icon

          return (
            <motion.div
              key={risk.id || index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-xl border ${style.bg} ${style.border} flex flex-col gap-3`}
            >
              <div className="flex items-start justify-between">
                <div className={`p-2 rounded-lg bg-black/20 ${style.text}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] uppercase tracking-wider text-zinc-500">Impact</span>
                  <span className={`text-xs font-bold ${style.text}`}>{risk.impact}</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white mb-1 line-clamp-1">{risk.label}</h4>
                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{risk.mitigation}</p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-zinc-500">Probabilité</span>
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className={`w-3 h-1 rounded-full ${
                        i <= probMap[risk.probability as keyof typeof probMap]
                          ? style.text.replace('text-', 'bg-')
                          : "bg-zinc-800"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

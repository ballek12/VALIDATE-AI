"use client"

import { motion } from "framer-motion"
import { Building2, AlertCircle, Star, ArrowUpRight } from "lucide-react"
import { useState } from "react"

interface Competitor {
  name: string
  position: "leader" | "challenger" | "niche" | "emerging"
  marketShare?: string
  threat: "high" | "medium" | "low"
  strengths: string[]
  weaknesses: string[]
}

interface CompetitorMatrixProps {
  competitors: Competitor[]
  yourPosition?: string
}

const positionStyles = {
  leader: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", label: "Leader" },
  challenger: { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-400", label: "Challenger" },
  niche: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400", label: "Niche" },
  emerging: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400", label: "Émergent" },
}

const threatColors = {
  high: "text-red-500",
  medium: "text-amber-500",
  low: "text-emerald-500",
}

export function CompetitorMatrix({ competitors, yourPosition }: CompetitorMatrixProps) {
  const [selectedCompetitor, setSelectedCompetitor] = useState<Competitor | null>(null)

  return (
    <div className="p-8 rounded-2xl bg-zinc-950 border border-zinc-800">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">Cartographie Concurrentielle</h3>
          <p className="text-sm text-zinc-500">Analyse des acteurs clés et positionnement stratégique</p>
        </div>
        <div className="hidden md:flex gap-2">
          {Object.entries(positionStyles).map(([key, style]) => (
            <div key={key} className={`px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${style.bg} ${style.border} ${style.text}`}>
              {style.label}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Competitors List */}
        <div className="lg:col-span-2 space-y-4">
          {competitors.map((competitor, index) => {
            const style = positionStyles[competitor.position] || positionStyles.niche
            const isSelected = selectedCompetitor?.name === competitor.name

            return (
              <motion.div
                key={competitor.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedCompetitor(isSelected ? null : competitor)}
                className={`p-5 rounded-xl border cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? `${style.bg} ${style.border} ring-1 ring-white/10`
                    : "bg-zinc-900/30 border-zinc-800/50 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${style.bg} border ${style.border}`}>
                      <Building2 className={`w-5 h-5 ${style.text}`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">{competitor.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${style.text}`}>{style.label}</span>
                        {competitor.marketShare && (
                          <>
                            <span className="text-zinc-700 text-xs">•</span>
                            <span className="text-xs text-zinc-400">PdM: {competitor.marketShare}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/40 border border-white/5 ${threatColors[competitor.threat]}`}>
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Menace {competitor.threat}</span>
                    </div>
                    <ArrowUpRight className={`w-5 h-5 transition-transform duration-300 ${isSelected ? 'rotate-45 text-white' : 'text-zinc-600'}`} />
                  </div>
                </div>

                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/5 mt-5"
                  >
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 mb-3">Forces Stratégiques</p>
                      <ul className="space-y-2">
                        {competitor.strengths.map((s, i) => (
                          <li key={i} className="text-sm text-zinc-300 flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500 mb-3">Faiblesses Exploitables</p>
                      <ul className="space-y-2">
                        {competitor.weaknesses.map((w, i) => (
                          <li key={i} className="text-sm text-zinc-300 flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                            {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Insights & Your Position */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-[#5100fd]/5 border border-[#5100fd]/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Star className="w-24 h-24 text-[#5100fd]" />
            </div>
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-[#5100fd]/10 border border-[#5100fd]/20">
                  <Star className="w-5 h-5 text-[#5100fd]" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Votre Opportunité</h4>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                {yourPosition || "L'analyse montre un espace stratégique significatif entre les leaders établis et les nouveaux entrants. Votre proposition de valeur unique permet d'adresser les faiblesses identifiées du marché."}
              </p>
              <div className="flex items-center gap-2 text-[#5100fd] text-xs font-bold uppercase tracking-widest cursor-pointer hover:gap-3 transition-all">
                Voir l'analyse détaillée <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
            <h4 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em] mb-4">Analyse de Concentration</h4>
            <div className="space-y-4">
              <div className="flex items-end justify-between">
                <span className="text-xs text-zinc-400">Intensité Concurrentielle</span>
                <span className="text-lg font-bold text-white">Élevée</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  className="h-full bg-gradient-to-r from-[#5100fd] to-blue-500"
                />
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                Le marché présente une forte concentration sur les segments Premium, laissant des opportunités sur le Mid-market.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

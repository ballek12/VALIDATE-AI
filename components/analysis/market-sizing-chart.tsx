"use client"

import { motion } from "framer-motion"

interface MarketData {
  tam: { value: string; description: string }
  sam: { value: string; description: string }
  som: { value: string; description: string }
  cagr: string
}

export function MarketSizingChart({ data }: { data: MarketData }) {
  const circles = [
    { key: "tam", label: "TAM", size: 280, color: "#5100fd", opacity: 0.15, ...data.tam },
    { key: "sam", label: "SAM", size: 200, color: "#5100fd", opacity: 0.3, ...data.sam },
    { key: "som", label: "SOM", size: 120, color: "#5100fd", opacity: 0.6, ...data.som },
  ]

  return (
    <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-medium text-white">Dimensionnement du Marché</h3>
          <p className="text-sm text-zinc-500">TAM / SAM / SOM Analysis</p>
        </div>
        <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-sm font-medium text-emerald-500">CAGR {data.cagr}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Circles Visualization */}
        <div className="relative w-[300px] h-[300px] flex items-center justify-center">
          {circles.map((circle, index) => (
            <motion.div
              key={circle.key}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="absolute rounded-full flex items-center justify-center"
              style={{
                width: circle.size,
                height: circle.size,
                backgroundColor: circle.color,
                opacity: circle.opacity,
              }}
            >
              {index === circles.length - 1 && (
                <span className="text-white font-bold text-sm">{circle.label}</span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-4">
          {circles.map((circle, index) => (
            <motion.div
              key={circle.key}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-start gap-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/50"
            >
              <div 
                className="w-4 h-4 rounded-full mt-1 shrink-0"
                style={{ backgroundColor: circle.color, opacity: circle.opacity + 0.3 }}
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-zinc-400">{circle.label}</span>
                  <span className="text-lg font-semibold text-white">{circle.value}</span>
                </div>
                <p className="text-xs text-zinc-500 mt-1">{circle.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

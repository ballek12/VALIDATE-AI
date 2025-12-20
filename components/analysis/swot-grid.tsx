"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Shield, AlertTriangle } from "lucide-react"

interface SWOTData {
  strengths: string[]
  weaknesses: string[]
  opportunities: string[]
  threats: string[]
}

export function SWOTGrid({ data }: { data: SWOTData }) {
  const quadrants = [
    {
      key: "strengths",
      title: "Forces",
      icon: Shield,
      items: data.strengths,
      bgColor: "bg-emerald-500/5",
      borderColor: "border-emerald-500/20",
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-500",
      dotColor: "bg-emerald-500"
    },
    {
      key: "weaknesses",
      title: "Faiblesses",
      icon: TrendingDown,
      items: data.weaknesses,
      bgColor: "bg-red-500/5",
      borderColor: "border-red-500/20",
      iconBg: "bg-red-500/10",
      iconColor: "text-red-500",
      dotColor: "bg-red-500"
    },
    {
      key: "opportunities",
      title: "Opportunités",
      icon: TrendingUp,
      items: data.opportunities,
      bgColor: "bg-blue-500/5",
      borderColor: "border-blue-500/20",
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-500",
      dotColor: "bg-blue-500"
    },
    {
      key: "threats",
      title: "Menaces",
      icon: AlertTriangle,
      items: data.threats,
      bgColor: "bg-amber-500/5",
      borderColor: "border-amber-500/20",
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-500",
      dotColor: "bg-amber-500"
    }
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-white">Analyse SWOT</h3>
        <span className="text-xs text-zinc-500">Strategic Assessment</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quadrants.map((quadrant, qIndex) => (
          <motion.div
            key={quadrant.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: qIndex * 0.1 }}
            className={`p-5 rounded-xl ${quadrant.bgColor} border ${quadrant.borderColor}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg ${quadrant.iconBg}`}>
                <quadrant.icon className={`w-4 h-4 ${quadrant.iconColor}`} />
              </div>
              <h4 className="font-medium text-white">{quadrant.title}</h4>
            </div>
            <ul className="space-y-2">
              {quadrant.items.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: qIndex * 0.1 + index * 0.05 }}
                  className="flex items-start gap-2 text-sm text-zinc-300"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${quadrant.dotColor} mt-2 shrink-0`} />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

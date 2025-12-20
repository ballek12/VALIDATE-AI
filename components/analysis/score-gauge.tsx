"use client"

import { motion } from "framer-motion"

interface ScoreGaugeProps {
  score: number
  label?: string
  size?: "sm" | "md" | "lg"
}

export function ScoreGauge({ score, label = "Score de Viabilité", size = "md" }: ScoreGaugeProps) {
  const radius = size === "lg" ? 80 : size === "md" ? 60 : 40
  const strokeWidth = size === "lg" ? 12 : size === "md" ? 10 : 8
  const normalizedRadius = radius - strokeWidth * 2
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset = circumference - (score / 100) * circumference

  const getColor = (s: number) => {
    if (s >= 80) return "#10b981" // emerald-500
    if (s >= 60) return "#f59e0b" // amber-500
    return "#ef4444" // red-500
  }

  const color = getColor(score)

  const dimensions = {
    lg: "w-64 h-64",
    md: "w-48 h-48",
    sm: "w-32 h-32"
  }

  return (
    <div className="flex flex-col items-center justify-center">
      <div className={`relative flex items-center justify-center ${dimensions[size]}`}>
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          {/* Background Circle */}
          <circle
            stroke="currentColor"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + " " + circumference}
            style={{ strokeDashoffset: 0 }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="text-zinc-800"
          />
          {/* Progress Circle */}
          <motion.circle
            stroke={color}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + " " + circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]"
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className={`font-black text-white ${
              size === "lg" ? "text-5xl" : size === "md" ? "text-4xl" : "text-2xl"
            }`}
          >
            {score}
          </motion.span>
          <span className={`font-bold uppercase tracking-widest text-zinc-500 ${
            size === "lg" ? "text-[10px]" : "text-[8px]"
          }`}>
            sur 100
          </span>
        </div>
      </div>
      
      {label && (
        <p className="mt-4 text-sm font-bold text-white uppercase tracking-[0.2em]">
          {label}
        </p>
      )}
    </div>
  )
}

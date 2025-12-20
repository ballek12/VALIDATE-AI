"use client"

import { Sparkles, Loader2, Search, Brain, BarChart2, Globe } from "lucide-react"
import { motion } from "framer-motion"

export function LoadingAnalysis() {
  const steps = [
    { icon: Search, text: "Recherche de donnees de marche..." },
    { icon: Brain, text: "Analyse des tendances par l'IA..." },
    { icon: BarChart2, text: "Calcul des metriques de viabilite..." },
    { icon: Globe, text: "Identification des opportunites globales..." },
  ]

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-[#5100fd]/20 blur-3xl rounded-full" />
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
          }}
          className="relative"
        >
          <Sparkles className="w-16 h-16 text-[#5100fd]" />
        </motion.div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Loader2 className="w-8 h-8 text-white animate-spin" />
        </div>
      </div>

      <h2 className="text-2xl font-light mb-2">Analyse en cours</h2>
      <p className="text-zinc-500 mb-12 max-w-md">
        Notre IA parcourt le web et analyse des millions de donnees pour vous fournir un rapport detaille.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.5 }}
            className="flex items-center gap-3 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800"
          >
            <div className="p-2 rounded-lg bg-zinc-800 text-[#5100fd]">
              <step.icon className="w-5 h-5" />
            </div>
            <span className="text-sm text-zinc-300 text-left">{step.text}</span>
            <motion.div
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.5 }}
              className="ml-auto w-2 h-2 rounded-full bg-[#5100fd]"
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

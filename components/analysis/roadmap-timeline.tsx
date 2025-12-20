"use client"

import { motion } from "framer-motion"
import { Calendar, CheckCircle2, Circle, Clock } from "lucide-react"

interface Milestone {
  label: string
  date: string
  description: string
  status: "completed" | "current" | "pending"
}

interface RoadmapTimelineProps {
  milestones: Milestone[]
}

export function RoadmapTimeline({ milestones }: RoadmapTimelineProps) {
  return (
    <div className="relative p-8 md:p-12 rounded-3xl bg-zinc-950 border border-zinc-900 overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#5100fd]/5 blur-[100px] -mr-32 -mt-32" />
      
      <div className="relative mb-12">
        <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Plan d'Exécution Stratégique</h3>
        <p className="text-zinc-500 max-w-xl">Trajectoire détaillée étape par étape pour transformer votre concept en une réalité commerciale viable.</p>
      </div>

      <div className="relative">
        {/* Main Timeline Line */}
        <div className="absolute left-[17px] top-2 bottom-0 w-[2px] bg-zinc-900" />
        <div className="absolute left-[17px] top-2 h-[40%] w-[2px] bg-gradient-to-b from-[#5100fd] to-[#7c3aed]" />

        <div className="space-y-16">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-12 group"
            >
              {/* Dot */}
              <div className={`absolute left-0 top-1 w-9 h-9 rounded-full border-[6px] border-zinc-950 flex items-center justify-center z-10 transition-transform duration-500 group-hover:scale-110 ${
                milestone.status === "completed" ? "bg-emerald-500" :
                milestone.status === "current" ? "bg-[#5100fd] shadow-[0_0_20px_rgba(81,0,253,0.6)]" :
                "bg-zinc-800"
              }`}>
                {milestone.status === "completed" ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                ) : milestone.status === "current" ? (
                  <Clock className="w-3.5 h-3.5 text-white animate-pulse" />
                ) : (
                  <Circle className="w-2.5 h-2.5 text-zinc-600" />
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-9 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] ${
                      milestone.status === "completed" ? "bg-emerald-500/10 text-emerald-500" :
                      milestone.status === "current" ? "bg-[#5100fd]/10 text-[#5100fd]" :
                      "bg-zinc-900 text-zinc-500"
                    }`}>
                      Jalon {index + 1}
                    </span>
                    <div className="flex items-center gap-1.5 text-zinc-500 bg-zinc-900/50 px-3 py-1 rounded-full border border-zinc-800/50">
                      <Calendar className="w-3 h-3" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">{milestone.date}</span>
                    </div>
                  </div>
                  
                  <h4 className="text-xl font-bold text-white group-hover:text-[#5100fd] transition-colors duration-300">
                    {milestone.label}
                  </h4>
                  
                  <div className="text-zinc-400 leading-relaxed text-sm md:text-base space-y-2">
                    {milestone.description.split('\n').map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3 lg:text-right">
                  <div className={`inline-flex px-4 py-2 rounded-xl border transition-all duration-300 ${
                    milestone.status === "current" 
                      ? "bg-[#5100fd]/10 border-[#5100fd]/20 text-[#5100fd] shadow-[0_0_15px_rgba(81,0,253,0.1)]" 
                      : milestone.status === "completed"
                      ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-500"
                      : "bg-zinc-900/30 border-zinc-800/50 text-zinc-600"
                  }`}>
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      {milestone.status === "completed" ? "Objectif Atteint" :
                       milestone.status === "current" ? "Phase Active" :
                       "En Attente"}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

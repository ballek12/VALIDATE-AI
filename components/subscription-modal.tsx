"use client"

import { Check, Zap, Shield, Star, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useUser } from "@/context/user-context"
import { motion } from "framer-motion"

const plans = [
  {
    name: "Gratuit",
    price: "0€",
    description: "Pour découvrir ValidateAI",
    icon: Star,
    features: [
      "3 analyses par mois",
      "Recherche concurrents basique",
      "Export PDF avec filigrane",
      "Support email",
    ],
    buttonText: "Plan actuel",
  },
  {
    name: "Pro",
    price: "79€",
    period: "/mois",
    description: "Pour les entrepreneurs ambitieux",
    icon: Zap,
    features: [
      "Analyses illimitées",
      "Analyse marché approfondie",
      "Export PDF marque blanche",
      "Accès anticipé nouveautés",
      "Support prioritaire 24/7",
    ],
    buttonText: "Passer à Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "199€",
    period: "/mois",
    description: "Pour les équipes",
    icon: Shield,
    features: [
      "Tout ce qu'offre Pro",
      "Jusqu'à 5 utilisateurs",
      "Accès API complet",
      "Account manager dédié",
      "Formations sur mesure",
    ],
    buttonText: "Contacter",
  },
]

interface SubscriptionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SubscriptionModal({ open, onOpenChange }: SubscriptionModalProps) {
  const { currentPlan, setCurrentPlan } = useUser()

  const handlePlanSelect = (planName: string) => {
    if (planName === "Enterprise") {
      window.location.href = "mailto:sales@validateai.com"
      return
    }
    
    setCurrentPlan(planName as "Gratuit" | "Pro" | "Enterprise")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="w-[calc(100vw-32px)] max-w-3xl max-h-[calc(100vh-32px)] p-0 bg-zinc-950 border-zinc-800/60 text-white overflow-hidden rounded-2xl shadow-2xl flex flex-col"
        showCloseButton={false}
      >
        {/* Close button */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute top-3 right-3 z-50 p-2 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all border border-zinc-800/60"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 p-5 md:p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#5100fd] to-[#7e42ff] mb-3 shadow-lg shadow-[#5100fd]/25">
              <Zap className="w-4 h-4 text-white fill-current" />
            </div>
            <DialogTitle className="text-xl md:text-2xl font-bold mb-1">
              Passez au niveau supérieur
            </DialogTitle>
            <DialogDescription className="text-zinc-400 text-sm max-w-md mx-auto">
              Débloquez tout le potentiel de ValidateAI
            </DialogDescription>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {plans.map((plan, index) => {
              const isCurrent = currentPlan === plan.name
              const Icon = plan.icon
              
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className={`relative flex flex-col p-4 rounded-xl border transition-all duration-300 ${
                    plan.popular
                      ? "border-[#5100fd]/60 bg-gradient-to-b from-[#5100fd]/10 to-transparent"
                      : "border-zinc-800/60 bg-zinc-900/30 hover:border-zinc-700/60"
                  }`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#5100fd] to-[#7e42ff] text-white px-2.5 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border-none shadow-lg">
                      Populaire
                    </Badge>
                  )}

                  {/* Plan Header */}
                  <div className="mb-4">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${
                      plan.popular 
                        ? "bg-[#5100fd] text-white shadow-lg shadow-[#5100fd]/30" 
                        : "bg-zinc-800/80 text-zinc-400"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-semibold">{plan.name}</h3>
                    <div className="flex items-baseline gap-0.5 mt-1">
                      <span className="text-2xl font-bold">{plan.price}</span>
                      {plan.period && <span className="text-zinc-500 text-xs">{plan.period}</span>}
                    </div>
                    <p className="text-zinc-500 mt-1.5 text-[11px] leading-relaxed">{plan.description}</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-4 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-[11px]">
                        <div className={`mt-0.5 rounded-full p-0.5 shrink-0 ${
                          plan.popular ? "text-[#5100fd]" : "text-zinc-500"
                        }`}>
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className="text-zinc-400 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    variant={isCurrent ? "outline" : "default"}
                    onClick={() => handlePlanSelect(plan.name)}
                    disabled={isCurrent}
                    size="sm"
                    className={`w-full h-9 rounded-lg font-medium text-xs transition-all ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#5100fd] to-[#7e42ff] hover:opacity-90 text-white shadow-lg shadow-[#5100fd]/20"
                        : isCurrent
                        ? "border-zinc-800 text-zinc-500 bg-transparent cursor-not-allowed"
                        : "bg-white text-zinc-900 hover:bg-zinc-100"
                    }`}
                  >
                    {isCurrent ? "Plan actuel" : plan.buttonText}
                  </Button>
                </motion.div>
              )
            })}
          </div>

          {/* Footer */}
          <div className="mt-5 pt-4 border-t border-zinc-800/40 text-center">
            <p className="text-zinc-600 text-[10px]">
              Paiement sécurisé • Annulation à tout moment
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

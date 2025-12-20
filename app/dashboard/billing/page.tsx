"use client"

import { useState, useEffect } from "react"
import { 
  Zap, 
  Check, 
  CreditCard, 
  History, 
  BarChart3, 
  Clock, 
  ArrowUpRight,
  Download,
  Star,
  Shield,
  Info
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { SubscriptionModal } from "@/components/subscription-modal"
import { PaymentMethodModal } from "@/components/payment-method-modal"
import { useUser } from "@/context/user-context"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { BillingSkeleton } from "@/components/skeletons"

const invoices = [
  { id: "INV-001", date: "15 Dec 2025", amount: "29.00€", status: "Payé" },
  { id: "INV-002", date: "15 Nov 2025", amount: "29.00€", status: "Payé" },
  { id: "INV-003", date: "15 Oct 2025", amount: "29.00€", status: "Payé" },
]

const planDetails = {
  Gratuit: {
    price: "0€",
    icon: Star,
    color: "text-amber-500",
    bgColor: "bg-amber-500",
    description: "Vous utilisez actuellement le plan gratuit. Idéal pour tester nos services.",
    features: ["3 analyses/mois", "Support email", "Export PDF basique"],
    limits: { analyses: 3, exports: 5 }
  },
  Pro: {
    price: "79€",
    icon: Zap,
    color: "text-[#5100fd]",
    bgColor: "bg-[#5100fd]",
    description: "Vous profitez de toutes les fonctionnalités Pro. Votre abonnement sera renouvelé le 15 Janvier 2026.",
    features: ["Analyses illimitées", "Support prioritaire", "Export marque blanche"],
    limits: { analyses: "∞", exports: 50 }
  },
  Enterprise: {
    price: "199€",
    icon: Shield,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500",
    description: "Solution sur mesure pour votre entreprise et vos équipes. Idéal pour les grandes équipes et besoins avancés.",
    features: ["API Access", "Manager dédié", "Multi-comptes"],
    limits: { analyses: "∞", exports: "∞" }
  }
}

export default function BillingPage() {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { currentPlan, usage } = useUser()
  const details = planDetails[currentPlan]

  // Calculate percentage of usage
  const analysisLimit = typeof details.limits.analyses === 'number' ? details.limits.analyses : 100
  const analysisUsage = (usage.ideas_count / analysisLimit) * 100

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <BillingSkeleton />
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-medium text-white mb-2">Facturation</h1>
        <p className="text-zinc-400">Gérez votre abonnement, votre usage et vos factures.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Current Plan Card - 3D Style */}
        <div className="lg:col-span-2">
          <div className="group relative h-full">
            <div className={`absolute inset-0 ${details.bgColor} rounded-[2.5rem] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
            <div className="relative h-full bg-zinc-950 border border-zinc-800/50 rounded-[2.5rem] p-8 lg:p-10 overflow-hidden shadow-2xl">
              {/* Animated background element */}
              <div className={`absolute top-[-20%] right-[-10%] w-[50%] h-[150%] ${details.bgColor}/10 blur-[100px] rounded-full rotate-12`} />
              
              <div className="relative flex flex-col md:flex-row gap-8 justify-between h-full">
                <div className="space-y-6 flex-1">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl ${details.bgColor} flex items-center justify-center shadow-lg shadow-[#5100fd]/20`}>
                      <details.icon className="w-6 h-6 text-white fill-current" />
                    </div>
                    <div>
                      <span className={`text-sm font-medium ${details.color} uppercase tracking-wider`}>Plan Actuel</span>
                      <h2 className="text-3xl font-bold text-white">ValidateAI {currentPlan}</h2>
                    </div>
                  </div>

                  <p className="text-zinc-400 max-w-md leading-relaxed">
                    {details.description}
                  </p>

                  <div className="flex flex-wrap gap-4 pt-2">
                    {details.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900/50 border border-zinc-800 text-sm text-zinc-300">
                        <Check className="w-4 h-4 text-emerald-500" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between items-end gap-6 min-w-[200px]">
                  <div className="text-right">
                    <span className="text-4xl font-bold text-white">{details.price}</span>
                    <span className="text-zinc-500">/mois</span>
                  </div>
                  
                  <div className="space-y-3 w-full">
                    <Button 
                      onClick={() => setShowUpgradeModal(true)}
                      className="w-full bg-white hover:bg-zinc-200 text-black rounded-2xl h-12 font-semibold transition-all active:scale-[0.98]"
                    >
                      Changer de plan
                    </Button>
                    <Button variant="ghost" className="w-full text-zinc-500 hover:text-red-400 hover:bg-red-400/5 rounded-2xl h-12">
                      Annuler l'abonnement
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Usage Card */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-950 border border-zinc-800 rounded-[2.5rem] p-8 h-full shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <BarChart3 className="w-24 h-24 text-white" />
            </div>
            
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-medium text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-zinc-400" />
                Usage ce mois
              </h3>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-4 h-4 text-zinc-600 cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent className="bg-zinc-900 border-zinc-800 text-zinc-300">
                    L'usage est réinitialisé le 1er de chaque mois.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <span className="text-sm text-zinc-400 block">Analyses d'idées</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-white">{usage.ideas_count}</span>
                      <span className="text-zinc-600 text-sm">/ {details.limits.analyses}</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-zinc-500 bg-zinc-900/50 px-2 py-1 rounded-md border border-zinc-800">
                    Usage stable
                  </div>
                </div>
                <div className="relative">
                  <Progress 
                    value={analysisUsage} 
                    className="h-2 bg-zinc-900 overflow-hidden"
                    indicatorClassName={details.bgColor}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
                  </Progress>
                </div>
                <p className="text-[10px] text-zinc-500">
                  {currentPlan === "Pro" || currentPlan === "Enterprise" 
                    ? "Inclus dans votre plan illimité" 
                    : "Passez à Pro pour l'illimité"}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <span className="text-sm text-zinc-400 block">Analyses de marché</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-white">{usage.market_analyses_count}</span>
                      <span className="text-zinc-600 text-sm">/ {details.limits.exports}</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-zinc-500 bg-zinc-900/50 px-2 py-1 rounded-md border border-zinc-800">
                    {Math.round((usage.market_analyses_count / (typeof details.limits.exports === 'number' ? details.limits.exports : 100)) * 100)}% utilisé
                  </div>
                </div>
                <div className="relative">
                  <Progress 
                    value={(usage.market_analyses_count / (typeof details.limits.exports === 'number' ? details.limits.exports : 100)) * 100} 
                    className="h-2 bg-zinc-900 overflow-hidden" 
                    indicatorClassName={details.bgColor}
                  />
                </div>
                <p className="text-[10px] text-zinc-500">
                  Réinitialisation dans 12 jours
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-900/50">
                <button className="w-full group/btn flex items-center justify-between py-2 px-4 rounded-xl hover:bg-zinc-900 transition-all border border-transparent hover:border-zinc-800">
                  <span className="text-sm text-zinc-400 group-hover/btn:text-white transition-colors">Détails de consommation</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover/btn:text-[#5100fd] transition-all" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-[2.5rem] overflow-hidden shadow-xl">
        <div className="p-8 border-b border-zinc-900 flex justify-between items-center">
          <h3 className="text-xl font-medium text-white flex items-center gap-2">
            <History className="w-5 h-5 text-zinc-400" />
            Historique des factures
          </h3>
          <Button 
            variant="outline" 
            onClick={() => setShowPaymentModal(true)}
            className="rounded-xl border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 gap-2"
          >
            <CreditCard className="w-4 h-4" />
            Méthode de paiement
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-zinc-500 text-sm border-b border-zinc-900/50">
                <th className="px-8 py-5 font-medium">Facture</th>
                <th className="px-8 py-5 font-medium">Date</th>
                <th className="px-8 py-5 font-medium">Montant</th>
                <th className="px-8 py-5 font-medium">Statut</th>
                <th className="px-8 py-5 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/50">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="group hover:bg-zinc-900/30 transition-colors">
                  <td className="px-8 py-5 text-sm text-white font-medium">{invoice.id}</td>
                  <td className="px-8 py-5 text-sm text-zinc-400">{invoice.date}</td>
                  <td className="px-8 py-5 text-sm text-white">{invoice.amount}</td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg">
                      <Download className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SubscriptionModal open={showUpgradeModal} onOpenChange={setShowUpgradeModal} />
      <PaymentMethodModal open={showPaymentModal} onOpenChange={setShowPaymentModal} />
    </div>
  )
}

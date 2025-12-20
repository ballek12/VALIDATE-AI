"use client"

import { useState } from "react"
import { Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SubscriptionModal } from "./subscription-modal"

interface UpgradeBlockProps {
  collapsed?: boolean
}

export function UpgradeBlock({ collapsed = false }: UpgradeBlockProps) {
  const [showModal, setShowModal] = useState(false)

  if (collapsed) {
    return (
      <div className="px-3 py-4">
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center w-full h-10 rounded-lg bg-gradient-to-br from-[#5100fd] to-[#7c3aed] text-white hover:opacity-90 transition-opacity"
          title="Upgrade"
        >
          <Zap className="w-5 h-5 fill-current" />
        </button>
        <SubscriptionModal open={showModal} onOpenChange={setShowModal} />
      </div>
    )
  }

  return (
    <div className="px-3 py-4">
      <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#5100fd]/10 rounded-full blur-2xl group-hover:bg-[#5100fd]/20 transition-colors" />
        
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-lg bg-[#5100fd]/20 text-[#5100fd]">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <span className="text-sm font-medium text-white">Upgrade</span>
          </div>
          
          <p className="text-xs text-zinc-400 mb-4">
            Passez au niveau superieur avec ValidateAI Pro.
          </p>
          
          <Button 
            onClick={() => setShowModal(true)}
            size="sm" 
            className="w-full bg-[#5100fd] hover:bg-[#6610ff] text-white text-xs rounded-lg h-9 font-medium shadow-lg shadow-[#5100fd]/10 transition-all active:scale-95"
          >
            Upgrade maintenant
          </Button>
        </div>
      </div>
      <SubscriptionModal open={showModal} onOpenChange={setShowModal} />
    </div>
  )
}

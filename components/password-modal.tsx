"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { KeyRound } from "lucide-react"

interface PasswordModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PasswordModal({ open, onOpenChange }: PasswordModalProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            <div className="w-10 h-10 rounded-xl bg-[#5100fd] flex items-center justify-center">
              <KeyRound className="w-5 h-5 text-white" />
            </div>
            Modifier le mot de passe
          </DialogTitle>
          <DialogDescription className="text-zinc-400">
            Changez votre mot de passe ici. Vous serez déconnecté après la sauvegarde.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSavePassword} className="mt-4 space-y-6">
          <div className="space-y-3">
            <Label htmlFor="current-password" className="text-zinc-300">
              Mot de passe actuel
            </Label>
            <Input
              id="current-password"
              type="password"
              required
              className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="new-password" className="text-zinc-300">
              Nouveau mot de passe
            </Label>
            <Input
              id="new-password"
              type="password"
              required
              className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="confirm-password" className="text-zinc-300">
              Confirmer le mot de passe
            </Label>
            <Input
              id="confirm-password"
              type="password"
              required
              className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-[#5100fd] hover:bg-[#6610ff] text-white"
            >
              {isLoading ? "Enregistrement..." : "Enregistrer"}
            </Button>
            <Button
              variant="outline"
              type="button"
              onClick={() => onOpenChange(false)}
              className="border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900"
            >
              Annuler
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

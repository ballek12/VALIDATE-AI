"use client"

import { useState } from "react"
import { Send, Star, MessageSquare, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

interface FeedbackModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function FeedbackModal({ open, onOpenChange }: FeedbackModalProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulation d'envoi
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setTimeout(() => {
        onOpenChange(false)
        setSubmitted(false)
        setRating(0)
      }, 2000)
    }, 1000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] bg-zinc-950 border-zinc-800 text-white p-0 overflow-hidden rounded-2xl">
        <div className="bg-[#5100fd]/10 p-5 border-b border-zinc-800/50">
          <div className="w-10 h-10 rounded-xl bg-[#5100fd] flex items-center justify-center mb-3">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <DialogHeader className="text-left p-0">
            <DialogTitle className="text-lg font-medium text-white">
              Votre avis compte
            </DialogTitle>
            <DialogDescription className="text-zinc-400 text-sm">
              Aidez-nous a ameliorer ValidateAI en partageant votre experience.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-5">
          {submitted ? (
            <div className="py-6 text-center animate-in fade-in zoom-in duration-300">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                <Star className="w-7 h-7 text-emerald-500 fill-emerald-500" />
              </div>
              <h3 className="text-lg font-medium text-white mb-1">Merci pour votre retour !</h3>
              <p className="text-zinc-400 text-sm">Votre message a bien ete envoye a notre equipe.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2.5">
                <label className="text-sm font-medium text-zinc-300">Notez votre experience</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="p-0.5 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          (hoveredRating || rating) >= star
                            ? "text-[#5100fd] fill-[#5100fd]"
                            : "text-zinc-800"
                        } transition-colors`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Sujet</label>
                <Input
                  placeholder="Ex: Suggestion d'amelioration"
                  className="bg-zinc-900/50 border-zinc-800 text-white focus:border-[#5100fd] transition-colors h-10"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Message</label>
                <Textarea
                  placeholder="Dites-nous ce que vous en pensez..."
                  className="bg-zinc-900/50 border-zinc-800 text-white focus:border-[#5100fd] transition-colors min-h-[100px] resize-none text-sm"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || rating === 0}
                className="w-full bg-[#5100fd] hover:bg-[#6610ff] text-white h-10 rounded-lg font-medium transition-all active:scale-[0.98] shadow-lg shadow-[#5100fd]/20"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Envoyer le feedback
                    <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

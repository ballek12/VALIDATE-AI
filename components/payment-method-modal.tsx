"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CreditCard } from "lucide-react"

interface PaymentMethodModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PaymentMethodModal({ open, onOpenChange }: PaymentMethodModalProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-zinc-950 border-zinc-800 text-white max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            <div className="w-10 h-10 rounded-xl bg-[#5100fd] flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            Moyen de paiement
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4">
          <FieldGroup>
            <FieldSet>
              <FieldLegend className="text-white">Informations de carte</FieldLegend>
              <FieldDescription className="text-zinc-400">
                Toutes les transactions sont sécurisées et chiffrées
              </FieldDescription>

              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="card-name" className="text-zinc-300">
                    Nom sur la carte
                  </FieldLabel>
                  <Input
                    id="card-name"
                    placeholder="Jean Dupont"
                    required
                    className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]"
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="card-number" className="text-zinc-300">
                    Numéro de carte
                  </FieldLabel>
                  <Input
                    id="card-number"
                    placeholder="1234 5678 9012 3456"
                    required
                    className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]"
                  />
                  <FieldDescription className="text-zinc-500">
                    Entrez votre numéro de carte à 16 chiffres
                  </FieldDescription>
                </Field>

                <div className="grid grid-cols-3 gap-4">
                  <Field>
                    <FieldLabel htmlFor="exp-month" className="text-zinc-300">
                      Mois
                    </FieldLabel>
                    <Select defaultValue="">
                      <SelectTrigger
                        id="exp-month"
                        className="bg-zinc-900 border-zinc-800 text-white focus:border-[#5100fd]"
                      >
                        <SelectValue placeholder="MM" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-800">
                        {Array.from({ length: 12 }, (_, i) => {
                          const month = String(i + 1).padStart(2, "0")
                          return (
                            <SelectItem key={month} value={month} className="text-white hover:bg-zinc-800">
                              {month}
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="exp-year" className="text-zinc-300">
                      Année
                    </FieldLabel>
                    <Select defaultValue="">
                      <SelectTrigger
                        id="exp-year"
                        className="bg-zinc-900 border-zinc-800 text-white focus:border-[#5100fd]"
                      >
                        <SelectValue placeholder="AAAA" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-800">
                        {Array.from({ length: 6 }, (_, i) => {
                          const year = String(2024 + i)
                          return (
                            <SelectItem key={year} value={year} className="text-white hover:bg-zinc-800">
                              {year}
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="cvv" className="text-zinc-300">
                      CVV
                    </FieldLabel>
                    <Input
                      id="cvv"
                      placeholder="123"
                      required
                      maxLength={4}
                      className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]"
                    />
                  </Field>
                </div>
              </FieldGroup>
            </FieldSet>

            <FieldSeparator />

            <FieldSet>
              <FieldLegend className="text-white">Adresse de facturation</FieldLegend>
              <FieldDescription className="text-zinc-400">
                L'adresse associée à votre moyen de paiement
              </FieldDescription>

              <FieldGroup>
                <Field orientation="horizontal">
                  <Checkbox
                    id="same-as-shipping"
                    defaultChecked
                    className="border-zinc-700 data-[state=checked]:bg-[#5100fd] data-[state=checked]:border-[#5100fd]"
                  />
                  <FieldLabel htmlFor="same-as-shipping" className="font-normal text-zinc-300">
                    Identique à l'adresse de livraison
                  </FieldLabel>
                </Field>
              </FieldGroup>
            </FieldSet>

            <FieldSet>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="comments" className="text-zinc-300">
                    Commentaires (optionnel)
                  </FieldLabel>
                  <Textarea
                    id="comments"
                    placeholder="Ajoutez des commentaires supplémentaires"
                    className="resize-none bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]"
                  />
                </Field>
              </FieldGroup>
            </FieldSet>

            <Field orientation="horizontal" className="pt-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="bg-[#5100fd] hover:bg-[#6610ff] text-white"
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
            </Field>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  )
}

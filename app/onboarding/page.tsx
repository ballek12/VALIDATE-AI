"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { ArrowRight, ArrowLeft, Check, Building2, User, Lightbulb, Target, Rocket } from "lucide-react"
import { useRouter } from "next/navigation"
import Script from "next/script"
import { getSupabaseClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

interface OnboardingData {
  fullName: string
  companyName: string
  role: string
  teamSize: string
  ideaStage: string
  goals: string[]
}

const roles = [
  { id: "founder", label: "Fondateur / CEO", icon: Rocket },
  { id: "product", label: "Product Manager", icon: Target },
  { id: "developer", label: "Developpeur", icon: Lightbulb },
  { id: "marketing", label: "Marketing", icon: Building2 },
  { id: "other", label: "Autre", icon: User },
]

const teamSizes = [
  { id: "solo", label: "Solo" },
  { id: "2-5", label: "2-5 personnes" },
  { id: "6-20", label: "6-20 personnes" },
  { id: "21-50", label: "21-50 personnes" },
  { id: "50+", label: "50+ personnes" },
]

const ideaStages = [
  { id: "idea", label: "Juste une idee", description: "Je n'ai pas encore commence" },
  { id: "research", label: "Recherche", description: "J'analyse le marche" },
  { id: "mvp", label: "MVP en cours", description: "Je developpe un prototype" },
  { id: "launched", label: "Lance", description: "Mon produit est sur le marche" },
  { id: "scaling", label: "Croissance", description: "Je cherche a scaler" },
]

const goals = [
  { id: "validate", label: "Valider mon idee" },
  { id: "market", label: "Analyser le marche" },
  { id: "competitors", label: "Etudier la concurrence" },
  { id: "business-model", label: "Definir mon business model" },
  { id: "pitch", label: "Preparer mon pitch" },
  { id: "funding", label: "Lever des fonds" },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<OnboardingData>({
    fullName: "",
    companyName: "",
    role: "",
    teamSize: "",
    ideaStage: "",
    goals: [],
  })

  const totalSteps = 5

  const handleNext = async () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      setIsLoading(true)
      const supabase = getSupabaseClient()
      
      try {
        const { data: { user } } = await supabase.auth.getUser()
        
        if (!user) {
          toast.error("Utilisateur non trouvé")
          router.push("/login")
          return
        }

        const { error } = await supabase
          .from("profiles")
          .update({
            full_name: data.fullName,
            company_name: data.companyName,
            role: data.role,
            team_size: data.teamSize,
            idea_stage: data.ideaStage,
            goals: data.goals,
            onboarding_completed: true,
          })
          .eq("id", user.id)

        if (error) {
          toast.error(error.message)
          return
        }

        toast.success("Onboarding terminé !")
        router.push("/dashboard")
      } catch (error) {
        console.error("Onboarding error:", error)
        toast.error("Une erreur est survenue")
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const toggleGoal = (goalId: string) => {
    setData((prev) => ({
      ...prev,
      goals: prev.goals.includes(goalId) ? prev.goals.filter((g) => g !== goalId) : [...prev.goals, goalId],
    }))
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return data.fullName.trim().length > 0
      case 1:
        return data.role.length > 0
      case 2:
        return data.teamSize.length > 0
      case 3:
        return data.ideaStage.length > 0
      case 4:
        return data.goals.length > 0
      default:
        return true
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-light">Bienvenue sur ValidateAI</h2>
              <p className="text-zinc-400">Commenccons par faire connaissance</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-zinc-300">
                  Comment vous appelez-vous ?
                </Label>
                <Input
                  id="fullName"
                  placeholder="Votre nom complet"
                  value={data.fullName}
                  onChange={(e) => setData({ ...data, fullName: e.target.value })}
                  className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] focus:ring-[#5100fd] py-6"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyName" className="text-zinc-300">
                  Nom de votre entreprise / projet (optionnel)
                </Label>
                <Input
                  id="companyName"
                  placeholder="Mon Super Projet"
                  value={data.companyName}
                  onChange={(e) => setData({ ...data, companyName: e.target.value })}
                  className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] focus:ring-[#5100fd] py-6"
                />
              </div>
            </div>
          </div>
        )

      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-light">Quel est votre role ?</h2>
              <p className="text-zinc-400">Cela nous aide a personnaliser votre experience</p>
            </div>
            <div className="grid gap-3">
              {roles.map((role) => {
                const Icon = role.icon
                return (
                  <button
                    key={role.id}
                    onClick={() => setData({ ...data, role: role.id })}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left ${
                      data.role === role.id
                        ? "border-[#5100fd] bg-[#5100fd]/10"
                        : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${data.role === role.id ? "bg-[#5100fd]" : "bg-zinc-800"}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-white">{role.label}</span>
                    {data.role === role.id && <Check className="w-5 h-5 text-[#5100fd] ml-auto" />}
                  </button>
                )
              })}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-light">Taille de votre equipe ?</h2>
              <p className="text-zinc-400">Pour adapter nos recommandations</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {teamSizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setData({ ...data, teamSize: size.id })}
                  className={`p-4 rounded-xl border transition-all duration-200 text-center ${
                    data.teamSize === size.id
                      ? "border-[#5100fd] bg-[#5100fd]/10"
                      : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                  }`}
                >
                  <span className="text-white text-sm">{size.label}</span>
                </button>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-light">Ou en etes-vous ?</h2>
              <p className="text-zinc-400">Le stade de developpement de votre idee</p>
            </div>
            <div className="grid gap-3">
              {ideaStages.map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => setData({ ...data, ideaStage: stage.id })}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200 text-left ${
                    data.ideaStage === stage.id
                      ? "border-[#5100fd] bg-[#5100fd]/10"
                      : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                  }`}
                >
                  <div>
                    <p className="text-white font-medium">{stage.label}</p>
                    <p className="text-zinc-500 text-sm">{stage.description}</p>
                  </div>
                  {data.ideaStage === stage.id && <Check className="w-5 h-5 text-[#5100fd]" />}
                </button>
              ))}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-light">Vos objectifs ?</h2>
              <p className="text-zinc-400">Selectionnez tout ce qui s'applique</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {goals.map((goal) => (
                <button
                  key={goal.id}
                  onClick={() => toggleGoal(goal.id)}
                  className={`p-4 rounded-xl border transition-all duration-200 text-left ${
                    data.goals.includes(goal.id)
                      ? "border-[#5100fd] bg-[#5100fd]/10"
                      : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm">{goal.label}</span>
                    {data.goals.includes(goal.id) && <Check className="w-4 h-4 text-[#5100fd]" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      <Script
        src="https://unpkg.com/@splinetool/viewer@1.0.17/build/spline-viewer.js"
        type="module"
        strategy="afterInteractive"
      />

      {/* Background lines */}
      <div className="fixed inset-0 z-0 w-screen h-screen pointer-events-none">
        <div className="bg-lines-container">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="2269"
            height="2108"
            viewBox="0 0 2269 2108"
            fill="none"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M510.086 0.543457L507.556 840.047C506.058 1337.18 318.091 1803.4 1.875 2094.29"
              stroke="#00A3FF"
              strokeWidth="2"
              strokeMiterlimit="10"
              strokeDasharray="100px 99999px"
              className="animate-line-race-1"
              style={{ filter: "drop-shadow(0 0 8px #00A3FF)" }}
            />
            <path
              d="M929.828 0.543457L927.328 829.877C925.809 1334 737.028 1807.4 418.435 2106"
              stroke="#00A3FF"
              strokeWidth="2"
              strokeMiterlimit="10"
              strokeDasharray="100px 99999px"
              className="animate-line-race-2"
              style={{ filter: "drop-shadow(0 0 8px #00A3FF)" }}
            />
            <path
              d="M1341.9 0.543457L1344.4 829.876C1345.92 1334 1534.7 1807.4 1853.29 2106"
              stroke="#00A3FF"
              strokeWidth="2"
              strokeMiterlimit="10"
              strokeDasharray="100px 99999px"
              className="animate-line-race-3"
              style={{ filter: "drop-shadow(0 0 8px #00A3FF)" }}
            />
            <path
              d="M1758.96 0.543457L1761.49 840.047C1762.99 1337.18 1950.96 1803.4 2267.17 2094.29"
              stroke="#00A3FF"
              strokeWidth="2"
              strokeMiterlimit="10"
              strokeDasharray="100px 99999px"
              className="animate-line-race-4"
              style={{ filter: "drop-shadow(0 0 8px #00A3FF)" }}
            />
            <path
              opacity="0.2"
              d="M929.828 0.543457L927.328 829.877C925.809 1334 737.028 1807.4 418.435 2106"
              stroke="white"
              strokeWidth="1"
              strokeMiterlimit="10"
            />
            <path
              opacity="0.2"
              d="M510.086 0.543457L507.556 840.047C506.058 1337.18 318.091 1803.4 1.875 2094.29"
              stroke="white"
              strokeWidth="1"
              strokeMiterlimit="10"
            />
            <path
              opacity="0.2"
              d="M1758.96 0.543457L1761.49 840.047C1762.99 1337.18 1950.96 1803.4 2267.17 2094.29"
              stroke="white"
              strokeWidth="1"
              strokeMiterlimit="10"
            />
            <path
              opacity="0.2"
              d="M1341.9 0.543457L1344.4 829.876C1345.92 1334 1534.7 1807.4 1853.29 2106"
              stroke="white"
              strokeWidth="1"
              strokeMiterlimit="10"
            />
          </svg>
        </div>
      </div>

      {/* 3D Spline Viewer */}
      <div className="fixed right-0 top-0 w-1/2 h-screen pointer-events-none z-10 hidden lg:block">
        <div className="track">
          <div
            dangerouslySetInnerHTML={{
              __html: `
                <spline-viewer
                  url="https://prod.spline.design/ZxKIijKh056svcM5/scene.splinecode"
                  class="w-full h-full"
                  style="position: sticky; top: 0px; height: 100vh;"
                />
              `,
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 min-h-screen flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg">
          {/* Logo */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-2xl font-light">ValidateAI</h1>
          </div>

          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-zinc-500 mb-2">
              <span>
                Etape {currentStep + 1} sur {totalSteps}
              </span>
              <span>{Math.round(((currentStep + 1) / totalSteps) * 100)}%</span>
            </div>
            <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#5100fd] to-[#7c3aed] transition-all duration-500 ease-out"
                style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Form Card */}
          <div className="relative rounded-2xl border border-zinc-800 p-3 animate-fade-in-up">
            <GlowingEffect
              blur={0}
              borderWidth={2}
              spread={80}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
            />
            <div className="relative bg-zinc-950 rounded-xl p-8">
              {renderStep()}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-zinc-800">
                <button
                  onClick={handleBack}
                  disabled={currentStep === 0}
                  className={`flex items-center gap-2 text-zinc-400 hover:text-white transition-colors ${
                    currentStep === 0 ? "opacity-0 pointer-events-none" : ""
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  Retour
                </button>

                <Button
                  onClick={handleNext}
                  disabled={!isStepValid() || isLoading}
                  className="bg-[#5100fd] hover:bg-[#6610ff] text-white px-8 py-6 rounded-full transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : currentStep === totalSteps - 1 ? (
                    <>
                      Commencer
                      <Rocket className="w-4 h-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Continuer
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Skip link */}
          <div className="text-center mt-6">
            <button
              onClick={() => router.push("/dashboard")}
              className="text-zinc-500 hover:text-zinc-400 text-sm transition-colors"
            >
              Passer cette etape
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

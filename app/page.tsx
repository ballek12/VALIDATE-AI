"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { StatsCounter } from "@/components/stats-counter"
import {
  CircleArrowRight,
  ArrowRight,
  Check,
  TrendingUp,
  Users,
  Zap,
  Target,
  BarChart3,
  Shield,
  Star,
} from "lucide-react"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import Script from "next/script"
import Link from "next/link"

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isAnnual, setIsAnnual] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const progress = Math.min(scrollY / viewportHeight, 1)
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const linesOpacity = 1 - scrollProgress
  const linesScale = 1 - scrollProgress * 0.3

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      <Script
        src="https://unpkg.com/@splinetool/viewer@1.0.17/build/spline-viewer.js"
        type="module"
        strategy="afterInteractive"
      />

      <Navbar />

      <div
        className="fixed inset-0 z-0 w-screen h-screen pointer-events-none transition-all duration-100"
        style={{
          opacity: linesOpacity,
          transform: `scale(${linesScale})`,
        }}
      >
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
      <div
        className="fixed right-0 top-0 w-1/2 h-screen pointer-events-none z-10"
        style={{
          opacity: linesOpacity,
          transform: `scale(${linesScale})`,
        }}
      >
        <div className="track">
          <spline-viewer
            url="https://prod.spline.design/ZxKIijKh056svcM5/scene.splinecode"
            className="w-full h-full"
            style={{ position: "sticky", top: "0px", height: "100vh" }}
          />
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 container mx-auto px-6 lg:px-12 pt-24 pb-32 min-h-screen flex flex-col justify-center">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-12 animate-fade-in">
            <div className="relative w-14 h-7 bg-gradient-to-r from-green-400 to-green-500 rounded-full">
              <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-300" />
            </div>
            <span className="text-sm text-zinc-300">+2,500 idees validees ce mois-ci</span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-light mb-8 leading-[1] animate-fade-in-up text-balance">
            Validez votre idee avant d'investir
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 mb-12 animate-fade-in-up animation-delay-200">
            Analysez le potentiel de votre projet business en quelques minutes grace a l'IA et aux donnees de marche en
            temps reel.
          </p>

          <div className="animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              onClick={() => scrollToSection("capabilities")}
              className="group bg-[#5100fd] hover:bg-[#6610ff] text-white px-8 py-6 text-base rounded-full transition-all duration-[650ms] hover:scale-[1.02]"
            >
              Decouvrir les fonctionnalites
              <CircleArrowRight className="ml-2 h-5 w-5 transition-transform duration-[650ms] group-hover:rotate-90" />
            </Button>
          </div>
        </div>
      </div>

      <section id="statistics" className="relative z-20 py-24 bg-black">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-light text-white mb-2 flex justify-center">
                <StatsCounter end={50} suffix="K+" />
              </div>
              <p className="text-zinc-400">Idees analysees</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-light text-white mb-2 flex justify-center">
                <StatsCounter end={89} suffix="%" />
              </div>
              <p className="text-zinc-400">Taux de precision</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-light text-white mb-2 flex justify-center">
                <StatsCounter end={12} suffix="K+" />
              </div>
              <p className="text-zinc-400">Entrepreneurs actifs</p>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-light text-white mb-2 flex justify-center">
                <StatsCounter end={3} suffix="min" />
              </div>
              <p className="text-zinc-400">Temps d'analyse moyen</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities section with tabs */}
      <section id="capabilities" className="relative z-20 py-24 bg-black">
        <div className="container p-12 rounded-2xl z-50 bg-zinc-950 border border-zinc-800 mx-auto px-6 lg:px-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-balance">Fonctionnalites</h2>

          <p className="text-lg md:text-xl text-zinc-400 mb-12">
            Tout ce dont vous avez besoin pour valider votre idee business.
          </p>

          <Tabs defaultValue="analysis" className="w-full">
            <TabsList className="bg-zinc-950 border border-zinc-800 p-1 mb-8 rounded-full">
              <TabsTrigger
                value="analysis"
                className="text-zinc-500 data-[state=active]:bg-[#5100fd] data-[state=active]:text-white px-8 py-3 rounded-full transition-all"
              >
                Analyse
              </TabsTrigger>
              <TabsTrigger
                value="validation"
                className="text-zinc-500 data-[state=active]:bg-[#5100fd] data-[state=active]:text-white px-8 py-3 rounded-full transition-all"
              >
                Validation
              </TabsTrigger>
            </TabsList>

            <TabsContent value="analysis" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="relative rounded-2xl border border-zinc-800 p-3">
                  <GlowingEffect
                    blur={0}
                    borderWidth={2}
                    spread={80}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                  />
                  <div className="relative bg-zinc-900 rounded-xl p-8">
                    <h3 className="text-2xl font-light mb-4">Analyse de marche</h3>
                    <p className="text-zinc-400 leading-relaxed mb-6">
                      Obtenez une vue complete de votre marche cible : taille, croissance, tendances et opportunites
                      identifiees par notre IA.
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center text-white hover:text-zinc-300 transition-colors duration-300 group"
                    >
                      <span className="underline">En savoir plus</span>
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
                <div className="relative rounded-2xl border border-zinc-800 p-3">
                  <GlowingEffect
                    blur={0}
                    borderWidth={2}
                    spread={80}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                  />
                  <div className="relative bg-zinc-900 rounded-xl p-8">
                    <h3 className="text-2xl font-light mb-4">Etude concurrentielle</h3>
                    <p className="text-zinc-400 leading-relaxed mb-6">
                      Identifiez vos concurrents directs et indirects, analysez leurs forces et faiblesses, et trouvez
                      votre avantage competitif.
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center text-white hover:text-zinc-300 transition-colors duration-300 group"
                    >
                      <span className="underline">En savoir plus</span>
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="validation" className="mt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="relative rounded-2xl border border-zinc-800 p-3">
                  <GlowingEffect
                    blur={0}
                    borderWidth={2}
                    spread={80}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                  />
                  <div className="relative bg-zinc-900 rounded-xl p-8">
                    <h3 className="text-2xl font-light mb-4">Score de viabilite</h3>
                    <p className="text-zinc-400 leading-relaxed mb-6">
                      Recevez un score detaille base sur 50+ criteres : potentiel de revenus, faisabilite technique,
                      risques et recommandations.
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center text-white hover:text-zinc-300 transition-colors duration-300 group"
                    >
                      <span className="underline">En savoir plus</span>
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
                <div className="relative rounded-2xl border border-zinc-800 p-3">
                  <GlowingEffect
                    blur={0}
                    borderWidth={2}
                    spread={80}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                  />
                  <div className="relative bg-zinc-900 rounded-xl p-8">
                    <h3 className="text-2xl font-light mb-4">Plan d'action</h3>
                    <p className="text-zinc-400 leading-relaxed mb-6">
                      Obtenez une roadmap personnalisee avec les prochaines etapes concretes pour transformer votre idee
                      en business rentable.
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center text-white hover:text-zinc-300 transition-colors duration-300 group"
                    >
                      <span className="underline">En savoir plus</span>
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section id="features" className="relative z-20 py-24 bg-black">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-balance">
              Pourquoi choisir ValidateAI ?
            </h2>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto">
              Une plateforme complete pour transformer vos idees en projets viables.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Donnees en temps reel",
                description:
                  "Accedez aux dernieres tendances du marche et aux donnees actualisees pour des analyses precises.",
              },
              {
                icon: Zap,
                title: "Analyse instantanee",
                description: "Obtenez des resultats en moins de 3 minutes grace a notre moteur d'IA avance.",
              },
              {
                icon: Target,
                title: "Recommandations ciblees",
                description: "Recevez des conseils personnalises adaptes a votre secteur et votre marche cible.",
              },
              {
                icon: BarChart3,
                title: "Rapports detailles",
                description: "Exportez des rapports professionnels pour convaincre investisseurs et partenaires.",
              },
              {
                icon: Shield,
                title: "Donnees securisees",
                description: "Vos idees sont protegees par un chiffrement de bout en bout et restent confidentielles.",
              },
              {
                icon: Users,
                title: "Support expert",
                description: "Notre equipe d'experts est disponible pour vous accompagner dans votre validation.",
              },
            ].map((feature, index) => (
              <div key={index} className="relative rounded-2xl border border-zinc-800 p-3">
                <GlowingEffect
                  blur={0}
                  borderWidth={2}
                  spread={80}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                />
                <div className="relative bg-zinc-950 rounded-xl p-8 h-full">
                  <div className="w-12 h-12 rounded-full bg-[#5100fd]/20 flex items-center justify-center mb-6">
                    <feature.icon className="w-6 h-6 text-[#5100fd]" />
                  </div>
                  <h3 className="text-xl font-light mb-3">{feature.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="relative z-20 py-24 bg-black">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-balance">
              Ce que disent nos utilisateurs
            </h2>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto">
              Des milliers d'entrepreneurs font confiance a ValidateAI pour valider leurs idees.
            </p>
          </div>

          <div className="overflow-hidden w-full relative pause-on-hover">
            <div className="flex gap-8 animate-marquee w-max">
              {[
                {
                  name: "Marie Dupont",
                  role: "Fondatrice, TechStart",
                  content:
                    "Grace a ValidateAI, j'ai evite d'investir dans un projet qui n'avait pas de marche. L'analyse m'a permis de pivoter vers une idee bien plus rentable.",
                  rating: 5,
                },
                {
                  name: "Thomas Martin",
                  role: "CEO, InnovateLab",
                  content:
                    "Le score de viabilite m'a donne la confiance necessaire pour presenter mon projet aux investisseurs. Resultat : 500K€ leves en 3 mois.",
                  rating: 5,
                },
                {
                  name: "Sophie Bernard",
                  role: "Entrepreneure",
                  content:
                    "L'etude concurrentielle est incroyablement detaillee. J'ai decouvert des opportunites que je n'aurais jamais identifiees seule.",
                  rating: 5,
                },
                {
                  name: "Lucas Petit",
                  role: "Freelance",
                  content: "Un outil indispensable pour tout entrepreneur qui veut gagner du temps et de l'argent.",
                  rating: 5,
                },
                {
                  name: "Emma Richard",
                  role: "Consultante",
                  content: "La qualite des rapports est impressionnante. Mes clients sont ravis.",
                  rating: 5,
                },
              ].concat([
                {
                  name: "Marie Dupont",
                  role: "Fondatrice, TechStart",
                  content:
                    "Grace a ValidateAI, j'ai evite d'investir dans un projet qui n'avait pas de marche. L'analyse m'a permis de pivoter vers une idee bien plus rentable.",
                  rating: 5,
                },
                {
                  name: "Thomas Martin",
                  role: "CEO, InnovateLab",
                  content:
                    "Le score de viabilite m'a donne la confiance necessaire pour presenter mon projet aux investisseurs. Resultat : 500K€ leves en 3 mois.",
                  rating: 5,
                },
                {
                  name: "Sophie Bernard",
                  role: "Entrepreneure",
                  content:
                    "L'etude concurrentielle est incroyablement detaillee. J'ai decouvert des opportunites que je n'aurais jamais identifiees seule.",
                  rating: 5,
                },
                {
                  name: "Lucas Petit",
                  role: "Freelance",
                  content: "Un outil indispensable pour tout entrepreneur qui veut gagner du temps et de l'argent.",
                  rating: 5,
                },
                {
                  name: "Emma Richard",
                  role: "Consultante",
                  content: "La qualite des rapports est impressionnante. Mes clients sont ravis.",
                  rating: 5,
                },
              ]).map((testimonial, index) => (
                <div key={index} className="relative rounded-2xl border border-zinc-800 p-3 w-[400px] flex-shrink-0">
                  <GlowingEffect
                    blur={0}
                    borderWidth={2}
                    spread={80}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                  />
                  <div className="relative bg-zinc-950 rounded-xl p-8 h-full flex flex-col">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#5100fd] text-[#5100fd]" />
                      ))}
                    </div>
                    <p className="text-zinc-300 leading-relaxed mb-6 flex-1">"{testimonial.content}"</p>
                    <div>
                      <p className="font-medium text-white">{testimonial.name}</p>
                      <p className="text-zinc-500 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="relative z-20 py-24 bg-black">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-balance">
              Tarifs simples et transparents
            </h2>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto">
              Choisissez le plan qui correspond a vos besoins. Annulez a tout moment.
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 mb-12">
            <Label htmlFor="annual-pricing" className={`cursor-pointer ${!isAnnual ? "text-white" : "text-zinc-400"}`}>
              Mensuel
            </Label>
            <Switch id="annual-pricing" checked={isAnnual} onCheckedChange={setIsAnnual} />
            <Label htmlFor="annual-pricing" className={`cursor-pointer ${isAnnual ? "text-white" : "text-zinc-400"}`}>
              Annuel <span className="text-[#5100fd] text-xs ml-1 font-bold">-20%</span>
            </Label>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: isAnnual ? "24" : "29",
                description: "Ideal pour tester une premiere idee",
                features: ["3 analyses par mois", "Score de viabilite", "Rapport PDF basique", "Support par email"],
                popular: false,
              },
              {
                name: "Pro",
                price: isAnnual ? "65" : "79",
                description: "Pour les entrepreneurs serieux",
                features: [
                  "Analyses illimitees",
                  "Etude concurrentielle complete",
                  "Plan d'action personnalise",
                  "Rapports PDF avances",
                  "Support prioritaire",
                  "API access",
                ],
                popular: true,
              },
              {
                name: "Enterprise",
                price: isAnnual ? "165" : "199",
                description: "Pour les equipes et agences",
                features: [
                  "Tout du plan Pro",
                  "5 membres d'equipe",
                  "Dashboard analytique",
                  "White-label reports",
                  "Account manager dedie",
                  "SLA garanti",
                ],
                popular: false,
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl border ${plan.popular ? "border-[#5100fd]" : "border-zinc-800"} p-3`}
              >
                <GlowingEffect
                  blur={0}
                  borderWidth={2}
                  spread={80}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                />
                <div className="relative bg-zinc-950 rounded-xl p-8 h-full flex flex-col">
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#5100fd] text-white text-sm px-4 py-1 rounded-full">
                      Populaire
                    </div>
                  )}
                  <h3 className="text-2xl font-light mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-5xl font-light">{plan.price}€</span>
                    <span className="text-zinc-500">/mois</span>
                  </div>
                  <p className="text-zinc-400 mb-6">{plan.description}</p>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-zinc-300">
                        <Check className="w-5 h-5 text-[#5100fd]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/signup" className="w-full">
                    <Button
                      className={`w-full rounded-full py-6 ${
                        plan.popular
                          ? "bg-[#5100fd] hover:bg-[#6610ff] text-white"
                          : "bg-zinc-800 hover:bg-zinc-700 text-white"
                      } transition-all duration-300`}
                    >
                      Commencer
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="relative z-20 py-24 bg-black">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-balance">
              Questions Fréquentes
            </h2>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto">
              Tout ce que vous devez savoir sur la <strong>validation idée business</strong> et comment <strong>valider une idée de business</strong> avec l'intelligence artificielle.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              <AccordionItem value="item-1" className="border-zinc-800 bg-zinc-950/50 rounded-2xl px-6 border transition-all duration-300 hover:border-zinc-700">
                <AccordionTrigger className="text-lg font-light py-6 hover:no-underline text-white text-left">
                  Comment valider une idée de business avec l’IA ?
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base leading-relaxed pb-6">
                  Utiliser l'IA permet d'analyser des millions de points de données en quelques secondes. ValidateAI utilise des algorithmes avancés pour évaluer la <strong>validation idée business</strong> en analysant la demande du marché, la concurrence et les tendances actuelles pour <strong>valider son idée de business avec l’IA</strong> de manière objective et ultra-rapide.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border-zinc-800 bg-zinc-950/50 rounded-2xl px-6 border transition-all duration-300 hover:border-zinc-700">
                <AccordionTrigger className="text-lg font-light py-6 hover:no-underline text-white text-left">
                  Quelle est la meilleure façon de valider une idée de business ?
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base leading-relaxed pb-6">
                  La meilleure approche consiste à combiner l'analyse de données réelles et le feedback utilisateur. Notre <strong>outil pour valider une idée de business</strong> vous permet de savoir <strong>comment valider une idée de business rapidement</strong> sans dépenser des milliers d'euros en études de marché traditionnelles. C'est la solution idéale pour <strong>valider une idée de startup</strong> ou <strong>valider une idée de SaaS</strong> avant de coder.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border-zinc-800 bg-zinc-950/50 rounded-2xl px-6 border transition-all duration-300 hover:border-zinc-700">
                <AccordionTrigger className="text-lg font-light py-6 hover:no-underline text-white text-left">
                  Quels outils pour valider son idée de business ?
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base leading-relaxed pb-6">
                  Au-delà des questionnaires classiques, ValidateAI s'impose comme l'un des meilleurs <strong>outils pour valider son idée de business</strong>. Il offre une <strong>analyse de marché avec l’IA</strong> et une <strong>étude de marché IA</strong> complète, vous permettant de <strong>valider une idée de business en ligne</strong> en quelques minutes seulement, tout en identifiant les opportunités de niche.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border-zinc-800 bg-zinc-950/50 rounded-2xl px-6 border transition-all duration-300 hover:border-zinc-700">
                <AccordionTrigger className="text-lg font-light py-6 hover:no-underline text-white text-left">
                  Comment savoir si mon idée de business est rentable ?
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base leading-relaxed pb-6">
                  Pour savoir si votre projet est viable, vous devez savoir <strong>comment tester la demande pour mon idée de business</strong> concrètement. Notre plateforme calcule un score de rentabilité basé sur les données réelles du secteur. C'est l'outil parfait pour <strong>valider une idée de business sans budget</strong> initial ou <strong>sans coder</strong>, en minimisant vos risques financiers dès le départ.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border-zinc-800 bg-zinc-950/50 rounded-2xl px-6 border transition-all duration-300 hover:border-zinc-700">
                <AccordionTrigger className="text-lg font-light py-6 hover:no-underline text-white text-left">
                  Mes idées sont-elles en sécurité et confidentielles sur ValidateAI ?
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base leading-relaxed pb-6">
                  La <strong>confidentialité de votre idée business</strong> est notre priorité absolue. Toutes vos données sont chiffrées et ne sont jamais partagées avec des tiers. Contrairement aux outils publics, ValidateAI garantit une <strong>protection des données</strong> stricte, vous permettant de <strong>valider une idée de business en ligne</strong> en toute sérénité sans risque de fuite de votre concept original.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border-zinc-800 bg-zinc-950/50 rounded-2xl px-6 border transition-all duration-300 hover:border-zinc-700">
                <AccordionTrigger className="text-lg font-light py-6 hover:no-underline text-white text-left">
                  Peut-on valider une idée de business local ou de e-commerce ?
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base leading-relaxed pb-6">
                  Absolument. Que vous souhaitiez <strong>valider une idée de SaaS</strong>, lancer un <strong>e-commerce</strong> ou ouvrir un commerce de proximité, notre <strong>étude de marché IA</strong> s'adapte à tous les secteurs. Nous analysons les tendances locales et globales pour vous aider à <strong>valider une idée de business</strong> quel que soit votre modèle économique.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="border-zinc-800 bg-zinc-950/50 rounded-2xl px-6 border transition-all duration-300 hover:border-zinc-700">
                <AccordionTrigger className="text-lg font-light py-6 hover:no-underline text-white text-left">
                  Pourquoi utiliser l'IA plutôt qu'une étude de marché classique ?
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base leading-relaxed pb-6">
                  L'IA offre une <strong>analyse de marché</strong> bien plus rapide et précise qu'une approche manuelle. Là où une étude classique prend des semaines, ValidateAI vous permet de <strong>valider une idée de business rapidement</strong> en croisant des milliers de sources en temps réel. C'est la solution de <strong>validation idée business</strong> la plus efficace pour les entrepreneurs modernes.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <section id="cta" className="relative z-20 py-24 bg-black">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="relative rounded-2xl border border-zinc-800 p-3 overflow-hidden">
            <GlowingEffect
              blur={0}
              borderWidth={2}
              spread={80}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
            />
            <div className="relative bg-gradient-to-br from-zinc-950 to-zinc-900 rounded-xl p-12 md:p-16 text-center">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-balance">
                Pret a valider votre prochaine grande idee ?
              </h2>
              <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
                Rejoignez plus de 12,000 entrepreneurs qui ont deja transforme leurs idees en projets viables grace a
                ValidateAI.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/signup">
                  <Button
                    size="lg"
                    className="group bg-[#5100fd] hover:bg-[#6610ff] text-white px-8 py-6 text-base rounded-full transition-all duration-[650ms] hover:scale-[1.02]"
                  >
                    Commencer gratuitement
                    <CircleArrowRight className="ml-2 h-5 w-5 transition-transform duration-[650ms] group-hover:rotate-90" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 py-6 text-base rounded-full border-zinc-700 text-white hover:bg-zinc-800 transition-all duration-300 bg-transparent"
                >
                  Voir une demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-20 py-16 bg-black border-t border-zinc-800">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <span className="text-2xl font-semibold text-white mb-4 block">ValidateAI</span>
              <p className="text-zinc-400 leading-relaxed">
                La plateforme de reference pour valider vos idees business avec l'intelligence artificielle.
              </p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Produit</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#capabilities" className="text-zinc-400 hover:text-white transition-colors">
                    Fonctionnalites
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-zinc-400 hover:text-white transition-colors">
                    Tarifs
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-zinc-400 hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Ressources</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    Guides
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    Etudes de cas
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    Centre d'aide
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">Entreprise</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    A propos
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    Carrieres
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    Mentions legales
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-500 text-sm">© 2025 ValidateAI. Tous droits reserves.</p>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
                Confidentialite
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
                CGU
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

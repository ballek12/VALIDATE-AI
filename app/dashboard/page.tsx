"use client"

import { useState, useEffect } from "react"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import {
  Lightbulb,
  TrendingUp,
  Target,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Users,
  FileText,
  Plus,
  Loader2,
} from "lucide-react"
import { getSupabaseClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DashboardSkeleton } from "@/components/skeletons"

const quickActions = [
  {
    name: "Nouvelle analyse",
    description: "Validez une nouvelle idee",
    icon: Lightbulb,
    href: "/dashboard/ideas/new",
    color: "from-[#5100fd] to-[#7c3aed]",
  },
  {
    name: "Voir les rapports",
    description: "Consultez vos analyses",
    icon: FileText,
    href: "/dashboard/reports",
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Etude concurrentielle",
    description: "Analysez vos concurrents",
    icon: Users,
    href: "/dashboard/competitors",
    color: "from-orange-500 to-amber-500",
  },
  {
    name: "Statistiques",
    description: "Suivez vos performances",
    icon: BarChart3,
    href: "/dashboard/analyses",
    color: "from-pink-500 to-rose-500",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "validated":
      return "bg-emerald-500/10 text-emerald-500"
    case "analyzing":
      return "bg-amber-500/10 text-amber-500"
    case "needs-work":
      return "bg-red-500/10 text-red-500"
    default:
      return "bg-zinc-500/10 text-zinc-500"
  }
}

const getStatusLabel = (status: string) => {
  switch (status) {
    case "validated":
      return "Valide"
    case "analyzing":
      return "En cours"
    case "needs-work":
      return "A retravailler"
    default:
      return status || "N/A"
  }
}

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [userName, setUserName] = useState("Utilisateur")
  const [stats, setStats] = useState([
    { name: "Idees analysees", value: "0", change: "+0", changeType: "positive", icon: Lightbulb },
    { name: "Score moyen", value: "0%", change: "+0%", changeType: "positive", icon: TrendingUp },
    { name: "Marches explores", value: "0", change: "+0", changeType: "positive", icon: Target },
    { name: "Temps economise", value: "0h", change: "+0h", changeType: "positive", icon: Clock },
  ])
  const [recentIdeas, setRecentIdeas] = useState<any[]>([])

  useEffect(() => {
    const fetchDashboardData = async () => {
      const supabase = getSupabaseClient()
      
      try {
        // Récupérer le profil utilisateur
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('full_name')
            .eq('id', user.id)
            .single()
          
          if (profile?.full_name) {
            setUserName(profile.full_name.split(' ')[0])
          }
        }

        // Fetch ideas count and average score
        const { data: ideasData, error: ideasError } = await supabase
          .from('ideas')
          .select('score, created_at')
        
        // Fetch market analyses count
        const { count: marketsCount, error: marketsError } = await supabase
          .from('market_analyses')
          .select('*', { count: 'exact', head: true })

        // Fetch recent ideas
        const { data: recent, error: recentError } = await supabase
          .from('ideas')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(4)

        if (ideasError || marketsError || recentError) {
          console.error("Dashboard fetch error:", { ideasError, marketsError, recentError })
        }

        if (ideasData) {
          const totalIdeas = ideasData.length
          const avgScore = totalIdeas > 0 
            ? Math.round(ideasData.reduce((acc, curr) => acc + (curr.score || 0), 0) / totalIdeas)
            : 0
          
          const markets = marketsCount || 0
          const timeSaved = totalIdeas * 4 // Assuming 4h saved per idea

          setStats([
            { name: "Idees analysees", value: totalIdeas.toString(), change: totalIdeas > 0 ? `+${totalIdeas}` : "-", changeType: totalIdeas > 0 ? "positive" : "neutral", icon: Lightbulb },
            { name: "Score moyen", value: `${avgScore}%`, change: avgScore > 70 ? "+5%" : "-", changeType: avgScore > 70 ? "positive" : "neutral", icon: TrendingUp },
            { name: "Marches explores", value: markets.toString(), change: markets > 0 ? `+${markets}` : "-", changeType: markets > 0 ? "positive" : "neutral", icon: Target },
            { name: "Temps economise", value: `${timeSaved}h`, change: timeSaved > 0 ? `+${Math.round(timeSaved/4)}h` : "-", changeType: timeSaved > 0 ? "positive" : "neutral", icon: Clock },
          ])
        }

        if (recent) {
          setRecentIdeas(recent.map(idea => ({
            ...idea,
            date: idea.created_at ? new Date(idea.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : 'N/A'
          })))
        }

      } catch (error) {
        console.error("Dashboard error:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (isLoading) {
    return <DashboardSkeleton />
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-light">Bonjour, {userName}</h1>
          <p className="text-zinc-400 mt-1">Voici un apercu de vos activites</p>
        </div>
        <Link href="/dashboard/ideas/new">
          <Button className="bg-[#5100fd] hover:bg-[#6610ff] text-white rounded-lg gap-2">
            <Plus className="w-4 h-4" />
            Nouvelle Idee
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="relative rounded-xl border border-zinc-800 p-1">
            <GlowingEffect
              blur={0}
              borderWidth={2}
              spread={60}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
            />
            <div className="relative bg-zinc-950 rounded-lg p-5">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-lg bg-zinc-900">
                  <stat.icon className="w-5 h-5 text-[#5100fd]" />
                </div>
                <div
                  className={`flex items-center text-sm ${
                    stat.changeType === "positive" ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  {stat.changeType === "positive" ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-sm text-zinc-400 mt-1">{stat.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-medium mb-4">Actions rapides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link key={action.name} href={action.href}>
              <div className="relative rounded-xl border border-zinc-800 p-1 group cursor-pointer">
                <GlowingEffect
                  blur={0}
                  borderWidth={2}
                  spread={60}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                />
                <div className="relative bg-zinc-950 rounded-lg p-5 transition-all duration-300 group-hover:bg-zinc-900">
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center mb-4`}
                  >
                    <action.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-medium">{action.name}</h3>
                  <p className="text-sm text-zinc-400 mt-1">{action.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Ideas */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium">Idees recentes</h2>
          <Link href="/dashboard/ideas" className="text-sm text-[#5100fd] hover:underline">
            Voir tout
          </Link>
        </div>
        <div className="relative rounded-xl border border-zinc-800 p-1">
          <GlowingEffect
            blur={0}
            borderWidth={2}
            spread={80}
            glow={true}
            disabled={false}
            proximity={64}
            inactiveZone={0.01}
          />
          <div className="relative bg-zinc-950 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-800">
                    <th className="text-left text-sm font-medium text-zinc-400 px-6 py-4">Idee</th>
                    <th className="text-left text-sm font-medium text-zinc-400 px-6 py-4">Score</th>
                    <th className="text-left text-sm font-medium text-zinc-400 px-6 py-4">Statut</th>
                    <th className="text-left text-sm font-medium text-zinc-400 px-6 py-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentIdeas.map((idea) => (
                    <tr
                      key={idea.id}
                      className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-900/50 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <p className="font-medium">{idea.name}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-zinc-800 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                idea.score >= 80 ? "bg-emerald-500" : idea.score >= 60 ? "bg-amber-500" : "bg-red-500"
                              }`}
                              style={{ width: `${idea.score}%` }}
                            />
                          </div>
                          <span className="text-sm text-zinc-400">{idea.score}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(idea.status)}`}>
                          {getStatusLabel(idea.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-400">{idea.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

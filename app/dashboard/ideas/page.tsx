"use client"

import { useState, useEffect } from "react"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Lightbulb, Clock, Eye, Trash2, Edit, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { getSupabaseClient } from "@/lib/supabase/client"
import { Loader2 } from "lucide-react"

interface Idea {
  id: string | number
  name: string
  description: string
  score: number
  status: string
  market: string
  potential: string
  date: string
  views: number
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "validated":
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
    case "analyzing":
      return "bg-amber-500/10 text-amber-500 border-amber-500/20"
    case "needs-work":
      return "bg-red-500/10 text-red-500 border-red-500/20"
    default:
      return "bg-zinc-500/10 text-zinc-500 border-zinc-500/20"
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
      return status
  }
}

const getScoreColor = (score: number) => {
  if (score >= 80) return "text-emerald-500"
  if (score >= 60) return "text-amber-500"
  return "text-red-500"
}

export default function IdeasPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [allIdeas, setAllIdeas] = useState<Idea[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchIdeas = async () => {
      const supabase = getSupabaseClient()
      const { data, error } = await supabase
        .from('ideas')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error("Error fetching ideas:", error)
        toast.error("Erreur lors du chargement des idées")
      } else if (data) {
        setAllIdeas(data.map((i: any) => ({
          ...i,
          date: i.created_at ? new Date(i.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A',
          views: i.views || 0,
          market: i.market || 'Non défini',
          potential: i.potential || 'Non évalué'
        })))
      }
      setIsLoading(false)
    }

    fetchIdeas()
  }, [])

  const handleDelete = async (id: string | number) => {
    const supabase = getSupabaseClient()
    const { error } = await supabase
      .from('ideas')
      .delete()
      .eq('id', String(id))

    if (error) {
      toast.error("Erreur lors de la suppression")
    } else {
      setAllIdeas(prev => prev.filter(idea => idea.id !== id))
      toast.success("Idée supprimée")
    }
  }
 
   const filteredIdeas = allIdeas.filter((idea) => {
    const matchesSearch =
      idea.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = selectedFilter === "all" || idea.status === selectedFilter
    return matchesSearch && matchesFilter
  })

   if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-[#5100fd]" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-light">Mes Idees</h1>
          <p className="text-zinc-400 mt-1">Gerez et suivez toutes vos idees de business</p>
        </div>
        <Link href="/dashboard/ideas/new">
          <Button className="bg-[#5100fd] hover:bg-[#6610ff] text-white rounded-lg gap-2">
            <Plus className="w-4 h-4" />
            Nouvelle Idee
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input
            placeholder="Rechercher une idee..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd] focus:ring-[#5100fd]"
          />
        </div>
        <div className="flex gap-2">
          {["all", "validated", "analyzing", "needs-work"].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                selectedFilter === filter
                  ? "bg-[#5100fd] text-white"
                  : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800"
              }`}
            >
              {filter === "all"
                ? "Toutes"
                : filter === "validated"
                  ? "Validees"
                  : filter === "analyzing"
                    ? "En cours"
                    : "A retravailler"}
            </button>
          ))}
        </div>
      </div>

      {/* Ideas Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredIdeas.map((idea) => (
          <div key={idea.id} className="relative rounded-xl border border-zinc-800 p-1 group">
            <GlowingEffect
              blur={0}
              borderWidth={2}
              spread={60}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
            />
            <div className="relative bg-zinc-950 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#5100fd]/10 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-[#5100fd]" />
                  </div>
                  <div>
                    <h3 className="font-medium">{idea.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs border ${getStatusColor(idea.status)}`}>
                      {getStatusLabel(idea.status)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link href={`/dashboard/ideas/${idea.id}`}>
                    <button className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors" title="Consulter">
                      <Eye className="w-4 h-4 text-zinc-400" />
                    </button>
                  </Link>
                  <button className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors" title="Modifier">
                    <Edit className="w-4 h-4 text-zinc-400" />
                  </button>
                  <button 
                    onClick={() => handleDelete(idea.id)}
                    className="p-1.5 hover:bg-red-500/10 rounded-lg transition-colors group/delete"
                    title="Supprimer"
                  >
                    <Trash2 className="w-4 h-4 text-zinc-400 group-hover/delete:text-red-500" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-zinc-400 mb-4 line-clamp-2">{idea.description}</p>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-xs text-zinc-500">Score</p>
                  <p className={`text-lg font-semibold ${getScoreColor(idea.score)}`}>{idea.score}%</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Marche</p>
                  <p className="text-sm font-medium">{idea.market}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Potentiel</p>
                  <p className="text-sm font-medium">{idea.potential}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {idea.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {idea.views} vues
                  </span>
                </div>
                <Link
                  href={`/dashboard/ideas/${idea.id}`}
                >
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="h-8 bg-[#5100fd]/5 border-[#5100fd]/20 text-[#5100fd] hover:bg-[#5100fd] hover:text-white transition-all gap-1.5"
                  >
                    Consulter
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredIdeas.length === 0 && (
        <div className="text-center py-12">
          <Lightbulb className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Aucune idee trouvee</h3>
          <p className="text-zinc-400 mb-6">Commencez par creer votre premiere idee de business</p>
          <Link href="/dashboard/ideas/new">
            <Button className="bg-[#5100fd] hover:bg-[#6610ff] text-white rounded-lg gap-2">
              <Plus className="w-4 h-4" />
              Nouvelle Idee
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}

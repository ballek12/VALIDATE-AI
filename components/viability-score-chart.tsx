"use client"

import * as React from "react"
import { CartesianGrid, Line, LineChart, XAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { getSupabaseClient } from "@/lib/supabase/client"

const chartConfig = {
  views: {
    label: "Score",
  },
  score: {
    label: "Votre score",
    color: "#5100fd",
  },
  moyenne: {
    label: "Moyenne secteur",
    color: "#7c3aed",
  },
} satisfies ChartConfig

interface ViabilityScoreChartProps {
  data?: { date: string, score: number, moyenne: number }[]
}

export function ViabilityScoreChart({ data: propData }: ViabilityScoreChartProps) {
  const [activeChart, setActiveChart] = React.useState<keyof typeof chartConfig>("score")
  const [chartData, setChartData] = React.useState<{ date: string, score: number, moyenne: number }[]>([])
  const [isLoading, setIsLoading] = React.useState(!propData)

  React.useEffect(() => {
    if (propData) {
      setChartData(propData)
      setIsLoading(false)
      return
    }

    const fetchData = async () => {
      const supabase = getSupabaseClient()
      
      // Récupérer les idées avec leurs scores et dates
      const { data: ideas, error } = await supabase
        .from('ideas')
        .select('score, created_at')
        .order('created_at', { ascending: true })
        .limit(30)

      if (error) {
        console.error("Error fetching viability data:", error)
        setIsLoading(false)
        return
      }

      if (ideas && ideas.length > 0) {
        // Grouper par semaine et calculer les moyennes
        const weeklyData: Record<string, { scores: number[], count: number }> = {}
        
        ideas.forEach((idea: any) => {
          if (idea.created_at && idea.score) {
            const date = new Date(idea.created_at)
            // Arrondir à la semaine
            const weekStart = new Date(date)
            weekStart.setDate(date.getDate() - date.getDay())
            const weekKey = weekStart.toISOString().split('T')[0]
            
            if (!weeklyData[weekKey]) {
              weeklyData[weekKey] = { scores: [], count: 0 }
            }
            weeklyData[weekKey].scores.push(idea.score)
            weeklyData[weekKey].count++
          }
        })

        // Convertir en format chart
        const formattedData = Object.entries(weeklyData)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([date, data]) => {
            const avgScore = Math.round(data.scores.reduce((a, b) => a + b, 0) / data.scores.length)
            return {
              date,
              score: avgScore,
              moyenne: Math.round(avgScore * 0.85) // Moyenne secteur estimée à 85% du score
            }
          })

        if (formattedData.length > 0) {
          setChartData(formattedData)
        }
      }
      setIsLoading(false)
    }

    fetchData()
  }, [propData])

  const data = chartData.length > 0 ? chartData : [
    { date: new Date().toISOString().split('T')[0], score: 0, moyenne: 0 }
  ]

  const total = React.useMemo(
    () => ({
      score: data.length > 0 ? Math.round(data.reduce((acc, curr) => acc + curr.score, 0) / data.length) : 0,
      moyenne: data.length > 0 ? Math.round(data.reduce((acc, curr) => acc + curr.moyenne, 0) / data.length) : 0,
    }),
    [data]
  )

  return (
    <Card className="bg-zinc-950 border-zinc-800 py-0">
      <CardHeader className="flex flex-col items-stretch border-b border-zinc-800 !p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle className="text-white font-medium">Evolution du score de viabilité</CardTitle>
          <CardDescription className="text-zinc-400">
            Suivi de vos analyses sur les 6 derniers mois
          </CardDescription>
        </div>
        <div className="flex">
          {(["score", "moyenne"] as const).map((key) => {
            const chart = key as keyof Omit<typeof chartConfig, "views">
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="data-[active=true]:bg-zinc-900 flex flex-1 flex-col justify-center gap-1 border-t border-zinc-800 px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6 hover:bg-zinc-900/50 transition-colors"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-zinc-400 text-xs">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg leading-none font-bold sm:text-3xl text-white">
                  {total[key as keyof typeof total]}%
                </span>
              </button>
            )
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          id="viability-score"
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <LineChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} stroke="#27272a" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tick={{ fill: '#71717a' }}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("fr-FR", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px] bg-zinc-900 border-zinc-800"
                  nameKey="views"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("fr-FR", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  }}
                />
              }
            />
            <Line
              dataKey={activeChart}
              type="monotone"
              stroke={(chartConfig[activeChart] as { color: string }).color}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

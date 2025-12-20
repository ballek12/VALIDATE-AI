"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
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
    label: "Activité",
  },
  analyses: {
    label: "Analyses",
    color: "#5100fd",
  },
  idees: {
    label: "Idées validées",
    color: "#7c3aed",
  },
} satisfies ChartConfig

interface MarketDataChartProps {
  data?: { date: string, analyses: number, idees: number }[]
}

export function MarketDataChart({ data: propData }: MarketDataChartProps) {
  const [activeChart, setActiveChart] = React.useState<keyof typeof chartConfig>("analyses")
  const [chartData, setChartData] = React.useState<{ date: string, analyses: number, idees: number }[]>([])
  const [isLoading, setIsLoading] = React.useState(!propData)

  React.useEffect(() => {
    if (propData) {
      setChartData(propData)
      setIsLoading(false)
      return
    }

    const fetchData = async () => {
      const supabase = getSupabaseClient()
      
      // Récupérer les analyses de marché
      const { data: analyses, error: analysesError } = await supabase
        .from('market_analyses')
        .select('created_at')
        .order('created_at', { ascending: true })

      // Récupérer les idées
      const { data: ideas, error: ideasError } = await supabase
        .from('ideas')
        .select('created_at, score')
        .order('created_at', { ascending: true })

      if (analysesError || ideasError) {
        console.error("Error fetching chart data:", { analysesError, ideasError })
        setIsLoading(false)
        return
      }

      // Grouper par semaine
      const weeklyData: Record<string, { analyses: number, idees: number }> = {}
      
      // Compter les analyses par semaine
      analyses?.forEach((analysis: any) => {
        if (analysis.created_at) {
          const date = new Date(analysis.created_at)
          const weekStart = new Date(date)
          weekStart.setDate(date.getDate() - date.getDay())
          const weekKey = weekStart.toISOString().split('T')[0]
          
          if (!weeklyData[weekKey]) {
            weeklyData[weekKey] = { analyses: 0, idees: 0 }
          }
          weeklyData[weekKey].analyses++
        }
      })

      // Compter les idées validées (score >= 60) par semaine
      ideas?.forEach((idea: any) => {
        if (idea.created_at) {
          const date = new Date(idea.created_at)
          const weekStart = new Date(date)
          weekStart.setDate(date.getDate() - date.getDay())
          const weekKey = weekStart.toISOString().split('T')[0]
          
          if (!weeklyData[weekKey]) {
            weeklyData[weekKey] = { analyses: 0, idees: 0 }
          }
          if (idea.score && idea.score >= 60) {
            weeklyData[weekKey].idees++
          }
        }
      })

      // Convertir en format chart
      const formattedData = Object.entries(weeklyData)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([date, data]) => ({
          date,
          analyses: data.analyses,
          idees: data.idees
        }))

      if (formattedData.length > 0) {
        setChartData(formattedData)
      }
      setIsLoading(false)
    }

    fetchData()
  }, [propData])

  const data = chartData.length > 0 ? chartData : [
    { date: new Date().toISOString().split('T')[0], analyses: 0, idees: 0 }
  ]

  const total = React.useMemo(
    () => ({
      analyses: data.reduce((acc, curr) => acc + curr.analyses, 0),
      idees: data.reduce((acc, curr) => acc + curr.idees, 0),
    }),
    [data]
  )

  return (
    <Card className="bg-zinc-950 border-zinc-800 py-0">
      <CardHeader className="flex flex-col items-stretch border-b border-zinc-800 !p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle className="text-white font-medium">Activité d'analyse</CardTitle>
          <CardDescription className="text-zinc-400">
            Nombre d'analyses et idées validées
          </CardDescription>
        </div>
        <div className="flex">
          {(["analyses", "idees"] as const).map((key) => {
            const chart = key as keyof Omit<typeof chartConfig, "views">
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="data-[active=true]:bg-zinc-900 relative z-30 flex flex-1 flex-col justify-center gap-1 border-t border-zinc-800 px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6 hover:bg-zinc-900/50 transition-colors"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-zinc-400 text-xs">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg leading-none font-bold sm:text-3xl text-white">
                  {total[key as keyof typeof total].toLocaleString()}
                </span>
              </button>
            )
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          id="market-data"
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#27272a" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("fr-FR", {
                  month: "short",
                  day: "numeric",
                })
              }}
              stroke="#71717a"
              fontSize={12}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="bg-zinc-950 border-zinc-800"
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
            <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

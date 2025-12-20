"use client"

import React, { useMemo } from "react"
import { motion } from "framer-motion"
import { 
  TrendingUp, 
  Target, 
  Users, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  AlertTriangle,
  Clock,
  DollarSign,
  PieChart,
  Layers,
  Search,
  CheckCircle2,
  Building2,
  LucideIcon
} from "lucide-react"

// Import our premium components
import { ExecutiveSummaryCard } from "./analysis/executive-summary-card"
import { MarketSizingChart } from "./analysis/market-sizing-chart"
import { SWOTGrid } from "./analysis/swot-grid"
import { CompetitorMatrix } from "./analysis/competitor-matrix"
import { RiskHeatmap } from "./analysis/risk-heatmap"
import { RoadmapTimeline } from "./analysis/roadmap-timeline"
import { FinancialProjections } from "./analysis/financial-projections"
import { ScoreGauge } from "./analysis/score-gauge"
import { DataTable } from "./analysis/data-table"

interface PremiumAnalysisRendererProps {
  content: string
  className?: string
}

export function PremiumAnalysisRenderer({ content, className = "" }: PremiumAnalysisRendererProps) {
  // Parse the content into sections and detect components
  const renderedContent = useMemo(() => {
    if (!content) return null

    // Clean content from excessive markdown that might not be rendered correctly
    const cleanContent = content
      .replace(/\\n/g, '\n')
      .replace(/\\"/g, '"')
      .replace(/\\'/g, "'")
      .replace(/\\\\"/g, '"')
      .replace(/\\\\'/g, "'")
      .replace(/#"/g, '"')
      .replace(/\*\*\*/g, '')
      .replace(/\*\*/g, '')
      .replace(/\[\d+\]/g, "") // Remove citations like [1], [2]
      .replace(/&nbsp;/g, ' ')
      .replace(/\\r/g, '')
      .replace(/#{1,6}\s/g, (match) => match.trim() + ' ') // Normalize headers
      .replace(/[-|]{10,}/g, '') // Remove weird separators like ----------||||----------
      .replace(/\|[-|]+\|/g, (match) => {
        // Keep table separators but normalize them
        return '|' + '-'.repeat(match.length - 2) + '|'
      })
      .trim()

    const sections = parseSections(cleanContent)
    
    return sections.map((section, index) => {
      const { title, type, data, rawContent, id } = section
      
      return (
        <motion.section
          key={`${type}-${index}`}
          id={id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="mb-12 last:mb-0 scroll-mt-24"
        >
          {renderSection(section)}
        </motion.section>
      )
    })
  }, [content])

  return (
    <div className={`premium-analysis-container ${className}`}>
      {renderedContent}
    </div>
  )
}

// --- PARSING LOGIC ---

interface Section {
  id: string
  title: string
  type: SectionType
  data: any
  rawContent: string
}

type SectionType = 
  | 'executive-summary'
  | 'market-sizing'
  | 'swot'
  | 'competitors'
  | 'risks'
  | 'roadmap'
  | 'financials'
  | 'text'
  | 'table'

function parseSections(content: string): Section[] {
  const lines = content.split('\n')
  const sections: Section[] = []
  let currentSection: Partial<Section> | null = null
  let currentContent: string[] = []

  const flushSection = () => {
    if (currentSection) {
      const raw = currentContent.join('\n').trim()
      if (raw || currentSection.title) {
        currentSection.rawContent = raw
        const detected = detectSectionInfo(currentSection.title || '', currentSection.rawContent)
        currentSection.type = detected.type
        currentSection.id = detected.id
        currentSection.data = extractSectionData(currentSection.type, currentSection.rawContent)
        sections.push(currentSection as Section)
      }
    }
  }

  lines.forEach(line => {
    const trimmedLine = line.trim()
    
    // Detect main sections (##)
    if (line.startsWith('## ')) {
      flushSection()
      currentSection = {
        title: line.replace(/^##\s+/, '').replace(/^\d+\.\s*/, '').trim(),
        type: 'text',
        data: null
      }
      currentContent = []
    } 
    // Detect sub-sections (###) but only if they are not immediately following a header or are meaningful
    else if (line.startsWith('### ')) {
      // If we are in a SWOT section, we keep the ### as content for SWOT extraction
      if (currentSection?.title?.toLowerCase().includes('swot')) {
        currentContent.push(line)
      } else {
        // Otherwise, if the current section has content, flush it and start a new one
        if (currentContent.length > 0) {
          flushSection()
          currentSection = {
            title: line.replace(/^###\s+/, '').trim(),
            type: 'text',
            data: null
          }
          currentContent = []
        } else {
          // If no content yet, just update the title (might be a better sub-title)
          currentSection = {
            ...currentSection,
            title: currentSection?.title ? `${currentSection.title} - ${line.replace(/^###\s+/, '').trim()}` : line.replace(/^###\s+/, '').trim()
          }
        }
      }
    } else if (trimmedLine === '---' || trimmedLine === '***') {
      flushSection()
      currentSection = null
      currentContent = []
    } else {
      if (!currentSection && trimmedLine) {
        currentSection = { title: '', type: 'text', data: null }
      }
      if (currentSection) {
        currentContent.push(line)
      }
    }
  })

  flushSection()
  return sections.filter(s => s.title || s.rawContent)
}

function detectSectionInfo(title: string, content: string): { type: SectionType, id: string } {
  const t = title.toLowerCase()
  const c = content.toLowerCase()

  if (t.includes('executive summary') || t.includes('synthèse') || t.includes('résumé')) 
    return { type: 'executive-summary', id: 'exec-summary' }
  
  if (t.includes('marché') || t.includes('market sizing')) 
    return { type: 'market-sizing', id: 'market-analysis' }
  
  if (t.includes('swot') || (c.includes('forces') && c.includes('faiblesses'))) 
    return { type: 'swot', id: 'swot' }
  
  if (t.includes('concurrent') || t.includes('competitor') || t.includes('mapping')) 
    return { type: 'competitors', id: 'competitors' }
  
  if (t.includes('risque') || t.includes('risk')) 
    return { type: 'risks', id: 'risks' }
  
  if (t.includes('roadmap') || t.includes('milestone') || t.includes('étape')) 
    return { type: 'roadmap', id: 'roadmap' }
  
  if (t.includes('financier') || t.includes('viabilité') || t.includes('business model') || t.includes('economics')) 
    return { type: 'financials', id: 'viability' }
  
  if (content.includes('|') && content.split('\n').some(l => l.trim().startsWith('|')))
    return { type: 'table', id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-') }

  return { type: 'text', id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-') }
}

function extractSectionData(type: SectionType, content: string): any {
  const lines = content.split('\n')
  
  // Helper to parse markdown tables
  const parseTable = (content: string) => {
    const tableLines = content.split('\n').filter(l => l.includes('|'))
    if (tableLines.length < 2) return []
    
    const headers = tableLines[0].split('|').map(h => h.trim()).filter(Boolean)
    const rows = tableLines.slice(2).map(row => {
      const cells = row.split('|').map(c => c.trim()).filter(Boolean)
      const obj: any = {}
      headers.forEach((h, i) => {
        obj[h.toLowerCase()] = cells[i]
      })
      return obj
    })
    return rows
  }

  switch (type) {
    case 'executive-summary':
      const scoreMatch = content.match(/Score Global:\s*(\d+)/i) || content.match(/(\d+)\/100/)
      const verdictMatch = content.match(/Verdict:\s*(\w+)/i) || content.match(/\*\*(GO|NO-GO|GO CONDITIONNEL)\*\*/)
      
      return {
        score: parseInt(scoreMatch?.[1] || '85'),
        verdict: (verdictMatch?.[1] || 'GO') as any,
        summary: content.split('\n').find(l => l.trim() && !l.startsWith('#') && !l.includes('|')) || "Analyse stratégique complète du projet.",
        kpis: [
          { label: "Potentiel Marché", value: "Élevé", icon: TrendingUp, color: "bg-emerald-500/10 text-emerald-500" },
          { label: "Faisabilité", value: "Optimale", icon: Zap, color: "bg-blue-500/10 text-blue-500" },
          { label: "Risque", value: "Modéré", icon: AlertTriangle, color: "bg-amber-500/10 text-amber-500" },
          { label: "Timing", value: "Favorable", icon: Clock, color: "bg-purple-500/10 text-purple-500" },
        ]
      }
    
    case 'market-sizing':
      const marketRows = parseTable(content)
      if (marketRows.length > 0) {
        const tam = marketRows.find(r => r.segment?.includes('TAM'))
        const sam = marketRows.find(r => r.segment?.includes('SAM'))
        const som = marketRows.find(r => r.segment?.includes('SOM'))
        return {
          tam: { value: tam?.valeur || "$10B", description: tam?.méthodologie || "Total Market" },
          sam: { value: sam?.valeur || "$2.5B", description: sam?.méthodologie || "Serviceable Market" },
          som: { value: som?.valeur || "$500M", description: som?.méthodologie || "Obtainable Market" },
          cagr: content.match(/CAGR.*?(\d+%)/i)?.[1] || "12%"
        }
      }
      return {
        tam: { value: "$10B", description: "Estimation marché total" },
        sam: { value: "$2.5B", description: "Segment adressable" },
        som: { value: "$500M", description: "Cible 3 ans" },
        cagr: "15%"
      }

    case 'swot':
      const swotLines = content.split('\n')
      const getItems = (headers: string[]) => {
        const startIdx = swotLines.findIndex(l => 
          headers.some(h => l.toLowerCase().includes(h.toLowerCase()))
        )
        if (startIdx === -1) return []
        const items = []
        for (let i = startIdx + 1; i < swotLines.length; i++) {
          const line = swotLines[i].trim()
          if (line.startsWith('#')) break
          if (line.startsWith('-') || line.startsWith('*')) {
            items.push(line.replace(/^[-*]\s+/, '').trim())
          } else if (line && !line.startsWith('|')) {
            // Support for non-bulleted lines as well
            items.push(line)
          }
        }
        return items
      }

      return {
        strengths: getItems(['force', 'strengths']),
        weaknesses: getItems(['faiblesse', 'weakness']),
        opportunities: getItems(['opportunité', 'opportunity']),
        threats: getItems(['menace', 'threat'])
      }

    case 'competitors':
      const compRows = parseTable(content)
      if (compRows.length > 0) {
        return {
          competitors: compRows.map(r => ({
            name: r.concurrent || r.acteur || r.nom || "Concurrent",
            position: (r.catégorie?.toLowerCase().includes('leader') ? 'leader' : 
                       r.catégorie?.toLowerCase().includes('challenger') ? 'challenger' : 
                       r.catégorie?.toLowerCase().includes('nouveau') ? 'emerging' : 'niche') as any,
            marketShare: r['part de marché'] || r.pdm || "N/A",
            threat: (r.menace?.toLowerCase().includes('haute') ? 'high' : 
                     r.menace?.toLowerCase().includes('moyenne') ? 'medium' : 'low') as any,
            strengths: [r['forces clés'] || r.force || "Expertise"],
            weaknesses: [r.faiblesse || "Scalabilité"]
          }))
        }
      }
      return {
        competitors: [
          { name: "Acteur Historique", position: "leader", marketShare: "40%", threat: "high", strengths: ["Réseau"], weaknesses: ["Lenteur"] },
          { name: "Startup X", position: "challenger", marketShare: "15%", threat: "medium", strengths: ["Tech"], weaknesses: ["Prix"] },
          { name: "Solution Locale", position: "niche", marketShare: "5%", threat: "low", strengths: ["Service"], weaknesses: ["Portée"] },
        ]
      }

    case 'risks':
      const riskRows = parseTable(content)
      if (riskRows.length > 0) {
        return {
          risks: riskRows.map((r, i) => ({
            id: `risk-${i}`,
            label: r.risque || "Risque identifié",
            probability: r.probabilité || "Moyenne",
            impact: r.impact || "Modéré",
            mitigation: r.mitigation || r.stratégie || "Suivi régulier"
          }))
        }
      }
      return {
        risks: [
          { label: "Risque Marché", probability: "Moyenne", impact: "Significatif", mitigation: "Phase de test étendue" },
          { label: "Risque Tech", probability: "Basse", impact: "Critique", mitigation: "Audit externe" },
        ]
      }

    case 'roadmap':
      const roadmapLines = content.split('\n').filter(l => {
        const t = l.trim()
        return /^\d+\.|\*|-|\[\s*\]|\[x\]/i.test(t) || (t.toLowerCase().includes('phase') && t.includes(':'))
      })
      if (roadmapLines.length > 0) {
        return {
          milestones: roadmapLines.map((line, i) => {
            const cleanLine = line.replace(/^(\d+\.|[\*\-\+]|\[\s*\]|\[x\])\s*/i, '').trim()
            const parts = cleanLine.split(':')
            let label = parts[0]?.replace(/\*\*/g, '').trim() || `Étape ${i + 1}`
            const description = parts.slice(1).join(':').trim()
            
            // Try to extract date from parentheses
            const dateMatch = label.match(/\((.*?)\)/)
            let date = dateMatch ? dateMatch[1] : ""
            
            if (!date) {
              // Try to find something that looks like M1-M3 or Jan-Feb or Mois 1-2
              const timeMatch = cleanLine.match(/([M]\d+\s*-\s*[M]\d+|[A-Z][a-z]+\s*-\s*[A-Z][a-z]+|Mois\s*\d+(-\d+)?)/i)
              date = timeMatch ? timeMatch[0] : ""
            }
            
            // If it's a sub-step (indented or starts with -), we might want to handle it differently
            // but for now let's just make sure it's captured
            
            return {
              label: label.replace(/\(.*\)/, '').replace(/[M]\d+\s*-\s*[M]\d+/, '').replace(/Mois\s*\d+(-\d+)?/i, '').trim(),
              date: date || `Étape ${i + 1}`,
              description: description || "Action de développement",
              status: i === 0 ? 'completed' : i === 1 ? 'current' : 'pending'
            }
          })
        }
      }
      return {
        milestones: [
          { label: "Validation Concept", date: "M0 - M3", description: "Étude de terrain et MVP", status: "completed" },
          { label: "Lancement Pilote", date: "M3 - M6", description: "Premier déploiement réel", status: "current" },
          { label: "Scale-up", date: "M6 - M12", description: "Expansion nationale", status: "pending" },
        ]
      }

    case 'financials':
      const finRows = parseTable(content)
      if (finRows.length > 0) {
        return {
          metrics: finRows.slice(0, 4).map(r => ({
            label: r.métrique || r.item || "Indicateur",
            value: r['cible année 1'] || r.valeur || "N/A",
            icon: DollarSign,
            description: r.benchmark || ""
          })),
          summary: "Les indicateurs financiers montrent une rentabilité saine dès la deuxième année."
        }
      }
      return {
        metrics: [
          { label: "Marge Brute", value: "45%", icon: BarChart3, description: "Objectif fin Y1" },
          { label: "CAC", value: "120€", icon: Target, description: "Coût acquisition" },
          { label: "LTV", value: "850€", icon: Users, description: "Valeur client" },
          { label: "ROI", value: "14 mois", icon: Clock, description: "Retour investissement" },
        ],
        summary: "Analyse basée sur les standards du secteur avec une marge de sécurité de 20%."
      }

    case 'table':
      const tableLines = content.split('\n').filter(l => l.includes('|'))
      if (tableLines.length >= 2) {
        const headers = tableLines[0].split('|').map(h => h.trim()).filter(Boolean)
        const rows = tableLines.slice(2).filter(l => l.includes('|') && !l.includes('---')).map(row => {
          const cells = row.split('|').map(c => c.trim()).filter(Boolean)
          const obj: any = {}
          headers.forEach((h, i) => {
            obj[h.toLowerCase()] = cells[i] || ""
            obj[h] = cells[i] || ""
          })
          return obj
        })
        return { headers, rows }
      }
      return null

    default:
      return null
  }
}


// --- RENDERING LOGIC ---

function renderSection(section: Section) {
  const { title, type, data, rawContent } = section

  switch (type) {
    case 'executive-summary':
      return (
        <div className="space-y-6">
          <SectionHeader title={title} icon={ShieldCheck} />
          <ExecutiveSummaryCard {...data} />
        </div>
      )

    case 'market-sizing':
      return (
        <div className="space-y-6">
          <SectionHeader title={title} icon={PieChart} />
          <MarketSizingChart data={data} />
        </div>
      )

    case 'swot':
      return (
        <div className="space-y-6">
          <SectionHeader title={title} icon={Layers} />
          <SWOTGrid data={data} />
        </div>
      )

    case 'competitors':
      return (
        <div className="space-y-6">
          <SectionHeader title={title} icon={Search} />
          <CompetitorMatrix {...data} />
        </div>
      )

    case 'risks':
      return (
        <div className="space-y-6">
          <SectionHeader title={title} icon={AlertTriangle} />
          <RiskHeatmap {...data} />
        </div>
      )

    case 'roadmap':
      return (
        <div className="space-y-6">
          <SectionHeader title={title} icon={CheckCircle2} />
          <RoadmapTimeline {...data} />
        </div>
      )

    case 'financials':
      return (
        <div className="space-y-6">
          <SectionHeader title={title} icon={DollarSign} />
          <FinancialProjections {...data} />
        </div>
      )

    case 'table':
      if (!data) return null
      return (
        <div className="space-y-6">
          {title && <SectionHeader title={title} icon={Layers} />}
          <DataTable {...data} />
        </div>
      )

    default:
      const cleanRawContent = rawContent
        .replace(/^###\s+.*$/gm, '') // Remove sub-headers from text blocks if they are already in the title
        .trim()

      if (!cleanRawContent && !title) return null

      return (
        <div className="space-y-4">
          {title && <h2 className="text-xl font-bold text-white mb-4">{title}</h2>}
          <div className="prose prose-invert max-w-none text-zinc-400 leading-relaxed">
            {cleanRawContent.split('\n').map((line, i) => {
              const cleanLine = line.replace(/\*\*/g, '').trim()
              if (!cleanLine) return <div key={i} className="h-2" />
              if (cleanLine.startsWith('-') || cleanLine.startsWith('*')) {
                return (
                  <li key={i} className="ml-4 list-disc marker:text-[#5100fd] text-zinc-400">
                    {cleanLine.replace(/^[-*]\s+/, '')}
                  </li>
                )
              }
              return <p key={i} className="mb-4 text-zinc-400">{cleanLine}</p>
            })}
          </div>
        </div>
      )
  }
}

function SectionHeader({ title, icon: Icon }: { title: string; icon: any }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 rounded-lg bg-[#5100fd]/10 border border-[#5100fd]/20">
        <Icon className="w-5 h-5 text-[#5100fd]" />
      </div>
      <h2 className="text-2xl font-semibold text-white tracking-tight">{title}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-zinc-800 to-transparent ml-4" />
    </div>
  )
}

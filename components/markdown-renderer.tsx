"use client"

import React from "react"

interface MarkdownRendererProps {
  content: string
  className?: string
}

export function MarkdownRenderer({ content, className = "" }: MarkdownRendererProps) {
  // Nettoyer le contenu des caractères bizarres
  const cleanContent = content
    .replace(/\\n/g, '\n')
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\*\*\*/g, '')
    .replace(/#{4,}/g, '###')
    .replace(/`{3,}/g, '')

  const lines = cleanContent.split('\n')
  const elements: React.ReactNode[] = []
  let listItems: string[] = []
  let inList = false

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${elements.length}`} className="space-y-2 my-4 ml-4">
          {listItems.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-zinc-300">
              <span className="text-[#5100fd] mt-1.5">•</span>
              <span>{formatInlineText(item)}</span>
            </li>
          ))}
        </ul>
      )
      listItems = []
    }
    inList = false
  }

  const formatInlineText = (text: string): React.ReactNode => {
    // Gras **text**
    const parts = text.split(/(\*\*[^*]+\*\*)/g)
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>
      }
      return part
    })
  }

  lines.forEach((line, index) => {
    const trimmedLine = line.trim()
    
    if (!trimmedLine) {
      flushList()
      return
    }

    // Titre H2
    if (trimmedLine.startsWith('## ')) {
      flushList()
      const title = trimmedLine.replace('## ', '').replace(/^\d+\.\s*/, '')
      elements.push(
        <div key={`h2-${index}`} className="mt-8 mb-4 first:mt-0">
          <h2 className="text-xl font-semibold text-white pb-2 border-b border-zinc-800 flex items-center gap-3">
            <span className="w-1 h-6 bg-[#5100fd] rounded-full"></span>
            {title}
          </h2>
        </div>
      )
      return
    }

    // Titre H3
    if (trimmedLine.startsWith('### ')) {
      flushList()
      const title = trimmedLine.replace('### ', '')
      elements.push(
        <h3 key={`h3-${index}`} className="text-lg font-medium text-zinc-200 mt-6 mb-3">
          {title}
        </h3>
      )
      return
    }

    // Liste à puces
    if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ') || trimmedLine.match(/^\d+\.\s/)) {
      inList = true
      const itemText = trimmedLine.replace(/^[-*]\s/, '').replace(/^\d+\.\s/, '')
      listItems.push(itemText)
      return
    }

    // Paragraphe normal
    flushList()
    if (trimmedLine) {
      elements.push(
        <p key={`p-${index}`} className="text-zinc-400 leading-relaxed my-3">
          {formatInlineText(trimmedLine)}
        </p>
      )
    }
  })

  flushList()

  return (
    <div className={`prose-custom ${className}`}>
      {elements}
    </div>
  )
}

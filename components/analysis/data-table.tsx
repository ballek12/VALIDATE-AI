"use client"

import React from "react"
import { motion } from "framer-motion"

interface DataTableProps {
  headers: string[]
  rows: any[]
  title?: string
}

export function DataTable({ headers, rows, title }: DataTableProps) {
  if (!rows || rows.length === 0) return null

  return (
    <div className="space-y-4">
      {title && <h4 className="text-sm font-bold text-[#5100fd] uppercase tracking-[0.2em] mb-4">{title}</h4>}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/50 backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/50">
                {headers.map((header, i) => (
                  <th 
                    key={i} 
                    className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {rows.map((row, rowIndex) => (
                <motion.tr 
                  key={rowIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: rowIndex * 0.05 }}
                  className="hover:bg-zinc-900/30 transition-colors"
                >
                  {headers.map((header, colIndex) => {
                    const value = row[header.toLowerCase()] || row[header] || Object.values(row)[colIndex]
                    return (
                      <td key={colIndex} className="px-6 py-4 text-sm text-zinc-300">
                        {typeof value === 'string' && value.startsWith('**') && value.endsWith('**') ? (
                          <span className="font-bold text-white">{value.replace(/\*\*/g, '')}</span>
                        ) : (
                          value
                        )}
                      </td>
                    )
                  })}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

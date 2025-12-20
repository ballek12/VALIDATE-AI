"use client"

import { useCountUp } from "@/hooks/use-count-up"

interface StatsCounterProps {
  end: number
  suffix?: string
  duration?: number
  className?: string
}

export function StatsCounter({ end, suffix = "", duration = 2000, className = "" }: StatsCounterProps) {
  const { ref, displayValue } = useCountUp({
    end,
    suffix,
    duration,
  })

  return (
    <div ref={ref} className={className}>
      {displayValue}
    </div>
  )
}

"use client"

import { cn } from "@/lib/utils"

export function BarChart({
  data,
  className,
}: {
  data: { label: string; value: number }[]
  className?: string
}) {
  const max = Math.max(...data.map((item) => item.value), 1)
  return (
    <div className={cn("flex h-64 items-end gap-3", className)}>
      {data.map((item) => (
        <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
          <div className="flex h-52 w-full items-end rounded-md bg-muted/60 px-1">
            <div
              className="w-full rounded-sm bg-primary transition-all"
              style={{ height: `${Math.max((item.value / max) * 100, 8)}%` }}
            />
          </div>
          <span className="w-full truncate text-center text-xs text-muted-foreground">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export function LineChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((item) => item.value), 1)
  const points = data.map((item, index) => {
    const x = (index / Math.max(data.length - 1, 1)) * 100
    const y = 100 - (item.value / max) * 88 - 6
    return `${x},${y}`
  })

  return (
    <div className="h-64 rounded-md bg-muted/40 p-4">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <polyline points={points.join(" ")} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary" />
        {points.map((point, index) => {
          const [x, y] = point.split(",")
          return <circle key={data[index].label} cx={x} cy={y} r="1.5" className="fill-primary" />
        })}
      </svg>
    </div>
  )
}

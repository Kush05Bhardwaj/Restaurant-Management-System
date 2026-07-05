"use client"

import { cn } from "@/lib/utils"

export function Timeline({
  items,
  className,
}: {
  items: { title: string; description: string; time: string }[]
  className?: string
}) {
  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item, index) => (
        <div key={`${item.title}-${index}`} className="grid grid-cols-[16px_1fr] gap-3">
          <div className="relative flex justify-center">
            <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
            {index < items.length - 1 && <span className="absolute top-5 h-full w-px bg-border" />}
          </div>
          <div className="min-w-0 pb-2">
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-sm font-medium">{item.title}</p>
              <span className="shrink-0 text-xs text-muted-foreground">{item.time}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

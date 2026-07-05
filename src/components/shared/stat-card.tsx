"use client"

import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  tone = "neutral",
}: {
  title: string
  value: string
  change: string
  icon: LucideIcon
  tone?: "neutral" | "green" | "blue" | "amber"
}) {
  const tones = {
    neutral: "bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200",
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    blue: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  }
  const positive = !change.startsWith("-")

  return (
    <Card className="overflow-hidden shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-semibold tracking-tight">{value}</p>
          </div>
          <div className={cn("rounded-md p-2", tones[tone])}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <div className={cn("mt-4 flex items-center gap-1 text-sm", positive ? "text-emerald-600" : "text-rose-600")}>
          {positive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
          <span>{change} from yesterday</span>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { cn } from "@/lib/utils"

export function MiniCalendar({ className }: { className?: string }) {
  const days = Array.from({ length: 35 }, (_, index) => index + 1)
  const today = 5
  return (
    <div className={cn("rounded-lg border p-4", className)}>
      <div className="mb-3 flex items-center justify-between">
        <p className="font-medium">July 2026</p>
        <p className="text-sm text-muted-foreground">18 bookings</p>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">
        {["M", "T", "W", "T", "F", "S", "S"].map((day) => (
          <span key={day} className="py-1">{day}</span>
        ))}
        {days.map((day) => (
          <span
            key={day}
            className={cn(
              "rounded-md py-2 text-foreground",
              day === today && "bg-primary text-primary-foreground",
              [8, 12, 18, 24].includes(day) && day !== today && "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
            )}
          >
            {day <= 31 ? day : ""}
          </span>
        ))}
      </div>
    </div>
  )
}

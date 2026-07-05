"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ChefHat, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1fr_1.05fr]">
      <section className="flex items-center justify-center px-4 py-10 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <Link href="/dashboard" className="mb-8 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <ChefHat className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold">Eozka DineOS</span>
          </Link>
          <div className="mb-6 space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
          <Card className="shadow-sm">
            <CardContent className="p-6">{children}</CardContent>
          </Card>
        </motion.div>
      </section>
      <section className="hidden overflow-hidden border-l bg-muted/40 lg:block">
        <div className="flex h-full items-center justify-center p-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="relative aspect-[4/5] w-full max-w-lg rounded-lg border bg-background p-8 shadow-xl"
          >
            <div className="absolute right-8 top-8 rounded-full bg-amber-100 p-3 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="mt-16 space-y-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tonight&apos;s floor</p>
                <p className="mt-2 text-4xl font-semibold tracking-tight">82% occupied</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["T04", "T09", "T12", "Bar", "Patio", "Chef"].map((label, index) => (
                  <div key={label} className="rounded-md border bg-card p-4">
                    <div className="mb-6 h-2 w-10 rounded-full bg-primary/20" />
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-xs text-muted-foreground">{index % 2 ? "Firing" : "Seated"}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-md border bg-card p-5">
                <p className="text-sm text-muted-foreground">Live service command center for teams that care about every cover.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

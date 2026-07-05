"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, BellRing, ChefHat, ClipboardList, CreditCard, Home, Menu, Search, ShoppingBag, UserRoundCheck } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { useAuth } from "@/components/providers/AuthProvider"
import { menuCatalog } from "@/lib/mock/data"
import { DemoRole, roleHome, roleLabels } from "@/lib/roles"
import { formatCurrency } from "@/lib/utils"

const switchableRoles: DemoRole[] = ["owner", "manager", "waiter", "kitchen", "cashier", "super-admin"]

export default function QrMenuPage() {
  const router = useRouter()
  const { setActiveRole } = useAuth()
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [dark, setDark] = useState(false)
  const categories = ["All", ...Array.from(new Set(menuCatalog.map((item) => item.category)))]
  const items = useMemo(() => menuCatalog.filter((item) => {
    const q = [item.name, item.description, item.category, item.tags.join(" ")].join(" ").toLowerCase()
    return item.active && q.includes(query.toLowerCase()) && (category === "All" || item.category === category)
  }), [query, category])

  function switchRole(role: DemoRole) {
    setActiveRole(role)
    router.push(roleHome[role])
  }

  return (
    <main className={dark ? "min-h-screen bg-zinc-950 text-zinc-50" : "min-h-screen bg-background text-foreground"}>
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="fixed left-4 top-4 z-50">
        <Button variant={dark ? "secondary" : "outline"} className="h-9 rounded-full shadow-lg backdrop-blur" onClick={() => router.push("/login")}>
          <ArrowLeft className="h-4 w-4" />
          Exit Customer Demo
        </Button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="fixed right-4 top-4 z-50 flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant={dark ? "secondary" : "outline"} className="h-9 rounded-full border-emerald-500/30 bg-emerald-500/10 text-emerald-700 shadow-lg backdrop-blur hover:bg-emerald-500/15 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Customer Demo
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-2 py-2">
              <p className="text-sm font-medium">Switch Role</p>
              <p className="text-xs text-muted-foreground">Jump back into the RMS demo.</p>
            </div>
            <DropdownMenuSeparator />
            {switchableRoles.map((role) => (
              <DropdownMenuItem key={role} onClick={() => switchRole(role)}>
                {roleLabels[role]}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant={dark ? "secondary" : "outline"} size="icon" className="h-9 w-9 rounded-full shadow-lg backdrop-blur" aria-label="Customer menu">
              <Menu className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><Home className="h-4 w-4" /> Home</DropdownMenuItem>
            <DropdownMenuItem><ClipboardList className="h-4 w-4" /> My Orders</DropdownMenuItem>
            <DropdownMenuItem><ShoppingBag className="h-4 w-4" /> Track Order</DropdownMenuItem>
            <DropdownMenuItem><BellRing className="h-4 w-4" /> Call Waiter</DropdownMenuItem>
            <DropdownMenuItem><CreditCard className="h-4 w-4" /> Request Bill</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => switchRole("owner")}><UserRoundCheck className="h-4 w-4" /> Switch Role</DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/login")}><ArrowLeft className="h-4 w-4" /> Exit Demo</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>

      <div className="mx-auto max-w-5xl px-4 py-6">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 font-semibold"><span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground"><ChefHat className="h-5 w-5" /></span>Eozka Atelier</Link>
          <label className="flex items-center gap-2 text-sm"><span>Dark</span><Switch checked={dark} onCheckedChange={setDark} /></label>
        </header>
        <section className="py-10">
          <p className="text-sm font-medium text-primary">QR menu</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">Order-ready guest menu</h1>
          <p className={`mt-3 max-w-2xl ${dark ? "text-zinc-400" : "text-muted-foreground"}`}>Browse categories, search dishes, and preview item pricing from the customer role experience.</p>
        </section>
        <div className="mb-6 grid gap-3 md:grid-cols-[1fr_auto]">
          <div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search menu" /></div>
          <div className="flex gap-2 overflow-x-auto">{categories.map((item) => <Button key={item} variant={category === item ? "default" : "outline"} onClick={() => setCategory(item)}>{item}</Button>)}</div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <Card key={item.id} className={dark ? "border-zinc-800 bg-zinc-900 text-zinc-50" : ""}>
              <CardHeader>
                <div className="h-32 rounded-md" style={{ background: item.image }} />
                <CardTitle className="flex items-start justify-between gap-3 pt-3"><span>{item.name}</span><span>{formatCurrency(item.price)}</span></CardTitle>
                <CardDescription className={dark ? "text-zinc-400" : ""}>{item.description}</CardDescription>
              </CardHeader>
              <CardContent><Button className="w-full"><ShoppingBag className="h-4 w-4" /> Customize</Button></CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}

import Link from "next/link"
import { ArrowRight, BarChart3, ChefHat, CreditCard, LayoutDashboard, ShieldCheck, Sparkles } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const nav = [
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold"><span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground"><ChefHat className="h-4 w-4" /></span>Eozka DineOS</Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">{nav.map((item) => <Link key={item.href} href={item.href} className="hover:text-foreground">{item.label}</Link>)}</nav>
        <Link href="/dashboard" className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">Open demo</Link>
      </div>
    </header>
  )
}

export function LandingPage() {
  return (
    <main>
      <MarketingNav />
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm text-muted-foreground"><Sparkles className="h-4 w-4" /> Premium restaurant management showcase</p>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">Eozka DineOS</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">A complete SaaS operating system for modern restaurants: orders, kitchen, tables, reservations, menu, POS, inventory, CRM, staff, reports, and settings.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard" className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90">Launch live demo <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/pricing" className="inline-flex h-11 items-center justify-center rounded-md border bg-background px-8 text-sm font-medium hover:bg-accent hover:text-accent-foreground">View pricing</Link>
          </div>
        </div>
        <ProductPreview />
      </section>
      <section className="border-t bg-muted/30 py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3">
          <Feature icon={<LayoutDashboard />} title="Unified service cockpit" text="Floor, kitchen, POS, and analytics share consistent mock workflows." />
          <Feature icon={<CreditCard />} title="Operational depth" text="Payments, receipts, stock, staff schedules, and customer loyalty are represented." />
          <Feature icon={<ShieldCheck />} title="Production-ready shell" text="Next.js App Router, TypeScript, Tailwind, shadcn-style UI, and verified builds." />
        </div>
      </section>
    </main>
  )
}

function ProductPreview() {
  return (
    <div className="rounded-lg border bg-card p-3 shadow-2xl">
      <div className="rounded-md border bg-background p-4">
        <div className="mb-4 flex items-center justify-between"><div><p className="text-sm text-muted-foreground">Tonight</p><p className="text-2xl font-semibold">$18.4k revenue</p></div><BarChart3 className="h-6 w-6 text-primary" /></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {["Orders live", "Kitchen ready", "Tables 82%", "Inventory alerts"].map((item, index) => <div key={item} className="rounded-md border bg-muted/40 p-4"><p className="font-medium">{item}</p><div className="mt-4 h-2 rounded-full bg-primary/20"><div className="h-2 rounded-full bg-primary" style={{ width: `${58 + index * 10}%` }} /></div></div>)}
        </div>
        <div className="mt-4 grid gap-2">{["ORD-1048 · Preparing", "T12 · 4 guests", "Aged ribeye · Low stock"].map((item) => <div key={item} className="rounded-md border px-3 py-2 text-sm text-muted-foreground">{item}</div>)}</div>
      </div>
    </div>
  )
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <Card><CardHeader><div className="mb-2 text-primary">{icon}</div><CardTitle className="text-lg">{title}</CardTitle><CardDescription>{text}</CardDescription></CardHeader></Card>
}

export function SimpleMarketingPage({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children: React.ReactNode }) {
  return <main><MarketingNav /><section className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><p className="text-sm font-medium text-primary">{eyebrow}</p><h1 className="mt-3 text-4xl font-semibold tracking-tight">{title}</h1><p className="mt-4 max-w-2xl text-muted-foreground">{text}</p><div className="mt-10">{children}</div></section></main>
}

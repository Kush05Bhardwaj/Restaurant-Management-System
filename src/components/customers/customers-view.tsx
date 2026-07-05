"use client"

import { useState } from "react"
import { Gift, Search, Star, TicketPercent, UserRound } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { customers, orders } from "@/lib/mock/data"
import { formatCurrency } from "@/lib/utils"
import { StatusChip } from "@/components/shared/status-chip"
import { Timeline } from "@/components/shared/timeline"

const customerProfiles = customers.map((customer, index) => ({
  ...customer,
  tier: ["Gold", "Silver", "Platinum"][index],
  points: [1840, 720, 2480][index],
  coupons: ["VIP15", "DESSERT", "LOYAL10"].slice(0, index + 1),
  notes: customer.preference,
}))

export function CustomersView() {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState(customerProfiles[0])
  const filtered = customerProfiles.filter((customer) => customer.name.toLowerCase().includes(query.toLowerCase()))
  const visitHistory = orders.filter((order) => order.guest === selected.name).map((order) => ({
    title: `${order.id} · ${formatCurrency(Number(order.total))}`,
    description: `${order.table} · ${order.channel} · ${order.payment}`,
    time: String(order.createdAt),
  }))

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">CRM</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Customers</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Manage customer profiles, visit history, loyalty, preferences, and coupons.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
        <Card>
          <CardHeader><CardTitle className="text-lg">Profiles</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search guests" /></div>
            {filtered.map((customer) => (
              <button key={customer.id} onClick={() => setSelected(customer)} className={`flex w-full items-center gap-3 rounded-md border p-3 text-left transition hover:border-primary ${selected.id === customer.id ? "border-primary" : ""}`}>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10"><UserRound className="h-5 w-5" /></div>
                <div><p className="font-medium">{customer.name}</p><p className="text-sm text-muted-foreground">{customer.visits} visits · {formatCurrency(customer.spend)}</p></div>
              </button>
            ))}
          </CardContent>
        </Card>
        <Tabs defaultValue="profile" className="space-y-4">
          <TabsList><TabsTrigger value="profile">Profile</TabsTrigger><TabsTrigger value="history">Visit history</TabsTrigger><TabsTrigger value="loyalty">Loyalty</TabsTrigger></TabsList>
          <TabsContent value="profile">
            <Card><CardHeader><CardTitle>{selected.name}</CardTitle><CardDescription>{selected.notes}</CardDescription></CardHeader><CardContent className="grid gap-4 md:grid-cols-3"><Info icon={<Star />} label="Tier" value={selected.tier} /><Info icon={<Gift />} label="Spend" value={formatCurrency(selected.spend)} /><Info icon={<TicketPercent />} label="Coupons" value={String(selected.coupons.length)} /></CardContent></Card>
          </TabsContent>
          <TabsContent value="history">
            <Card><CardHeader><CardTitle className="text-lg">Visit history</CardTitle></CardHeader><CardContent>{visitHistory.length ? <Timeline items={visitHistory} /> : <p className="text-sm text-muted-foreground">No linked orders yet.</p>}</CardContent></Card>
          </TabsContent>
          <TabsContent value="loyalty">
            <Card>
              <CardHeader><CardTitle className="text-lg">Loyalty and coupons</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div><div className="mb-2 flex justify-between text-sm"><span>{selected.points} points</span><span>3000 next tier</span></div><Progress value={(selected.points / 3000) * 100} /></div>
                <div className="grid gap-3 md:grid-cols-3">{selected.coupons.map((coupon) => <div key={coupon} className="rounded-md border p-4"><StatusChip status={coupon} /><p className="mt-2 text-sm text-muted-foreground">Assignable coupon</p></div>)}</div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <div className="rounded-md border p-4">{icon}<p className="mt-3 text-sm text-muted-foreground">{label}</p><p className="font-semibold">{value}</p></div>
}

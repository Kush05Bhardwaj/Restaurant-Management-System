"use client"

import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { BellRing, ChefHat, Clock, Flame, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/providers/ToastProvider"
import { orders as seedOrders, OrderStatus } from "@/lib/mock/data"
import { BarChart, LineChart } from "@/components/shared/charts"
import { StatusChip } from "@/components/shared/status-chip"

type KitchenOrder = (typeof seedOrders)[number]

const workflow: OrderStatus[] = ["received", "accepted", "preparing", "ready", "served"]

export function KitchenView() {
  const [orders, setOrders] = useState<KitchenOrder[]>(seedOrders.filter((order) => order.status !== "paid"))
  const { toast } = useToast()

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOrders((current) => current.map((order) => ({ ...order, elapsedMinutes: Number(order.elapsedMinutes) + 1 })))
    }, 10000)
    return () => window.clearInterval(timer)
  }, [])

  const stationLoad = useMemo(() => {
    const counts = new Map<string, number>()
    orders.forEach((order) => {
      if (Array.isArray(order.items)) {
        order.items.forEach((item) => counts.set(item.station, (counts.get(item.station) || 0) + Number(item.qty)))
      }
    })
    return Array.from(counts.entries()).map(([label, value]) => ({ label, value }))
  }, [orders])

  function move(orderId: string, status: OrderStatus) {
    setOrders((current) => current.map((order) => (order.id === orderId ? { ...order, status } : order)))
    toast({ title: "Kitchen update", description: `${orderId} marked ${status}.`, variant: "success" })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Kitchen command</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Kitchen</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Manage station flow, timers, priority tickets, readiness, and kitchen performance from one live board.</p>
        </div>
        <Button variant="outline"><Volume2 className="h-4 w-4" /> Sound placeholder</Button>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="workflow">Workflow</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Metric title="Average prep" value="18m" icon={<Clock className="h-5 w-5" />} />
            <Metric title="High priority" value={String(orders.filter((order) => order.priority === "High").length)} icon={<Flame className="h-5 w-5" />} />
            <Metric title="Ready now" value={String(orders.filter((order) => order.status === "ready").length)} icon={<BellRing className="h-5 w-5" />} />
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            {orders.map((order) => <KitchenTicket key={order.id} order={order} onMove={move} />)}
          </div>
        </TabsContent>

        <TabsContent value="workflow">
          <div className="grid gap-3 xl:grid-cols-5">
            {workflow.map((status) => (
              <div key={status} className="min-h-[440px] rounded-lg border bg-muted/30 p-3">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="capitalize font-medium">{status}</h2>
                  <span className="text-xs text-muted-foreground">{orders.filter((order) => order.status === status).length}</span>
                </div>
                <div className="space-y-3">
                  {orders.filter((order) => order.status === status).map((order) => (
                    <motion.div layout key={order.id} className="rounded-md border bg-card p-3 shadow-sm">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium">{order.id}</p>
                        <StatusChip status={String(order.priority)} />
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{order.table} · {order.guest}</p>
                      <Progress value={ticketProgress(order)} className="mt-3" />
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <Button size="sm" variant="outline" onClick={() => move(order.id, "accepted")}>Accept</Button>
                        <Button size="sm" variant="outline" onClick={() => move(order.id, "preparing")}>Cooking</Button>
                        <Button size="sm" variant="outline" onClick={() => move(order.id, "ready")}>Ready</Button>
                        <Button size="sm" onClick={() => move(order.id, "served")}>Completed</Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="grid gap-4 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Average preparation</CardTitle>
              <CardDescription>Prep time trend by service hour</CardDescription>
            </CardHeader>
            <CardContent><LineChart data={[{ label: "5p", value: 14 }, { label: "6p", value: 17 }, { label: "7p", value: 22 }, { label: "8p", value: 19 }, { label: "9p", value: 16 }]} /></CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Chef workload</CardTitle>
              <CardDescription>Items currently assigned by station</CardDescription>
            </CardHeader>
            <CardContent><BarChart data={stationLoad.length ? stationLoad : [{ label: "Cold", value: 0 }]} /></CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Slow dishes</CardTitle>
              <CardDescription>Items trending above target prep time</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {["Aged ribeye", "Chef tasting menu", "Saffron risotto"].map((dish, index) => (
                <div key={dish} className="flex items-center justify-between rounded-md border p-3">
                  <div><p className="font-medium">{dish}</p><p className="text-sm text-muted-foreground">{22 - index * 3} min average</p></div>
                  <Progress value={86 - index * 14} className="w-28" />
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Realtime updates</CardTitle>
              <CardDescription>Auto-refreshing ticket health</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {orders.slice(0, 4).map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-md bg-muted/50 p-3">
                  <span className="font-medium">{order.id}</span>
                  <span className="text-sm text-muted-foreground">{order.elapsedMinutes} min elapsed</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Metric({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return <Card><CardContent className="flex items-center justify-between p-5"><div><p className="text-sm text-muted-foreground">{title}</p><p className="mt-2 text-2xl font-semibold">{value}</p></div><div className="rounded-md bg-primary/10 p-3 text-primary">{icon}</div></CardContent></Card>
}

function KitchenTicket({ order, onMove }: { order: KitchenOrder; onMove: (id: string, status: OrderStatus) => void }) {
  const urgent = Number(order.elapsedMinutes) > Number(order.targetMinutes) * 0.8
  return (
    <motion.div layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <Card className={urgent ? "border-amber-300 bg-amber-50/40 dark:border-amber-900 dark:bg-amber-950/20" : ""}>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2 text-xl"><ChefHat className="h-5 w-5" /> {order.id} · {order.table}</CardTitle>
              <CardDescription>{order.chef} · {order.elapsedMinutes} of {order.targetMinutes} min</CardDescription>
            </div>
            <StatusChip status={String(order.status)} />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={ticketProgress(order)} />
          <div className="grid gap-2 sm:grid-cols-2">
            {Array.isArray(order.items) && order.items.map((item) => (
              <div key={`${order.id}-${item.name}`} className="rounded-md border bg-background p-3">
                <p className="font-medium">{item.qty}x {item.name}</p>
                <p className="text-sm text-muted-foreground">{item.station}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="outline" onClick={() => onMove(order.id, "accepted")}>Accept</Button>
            <Button variant="outline" onClick={() => onMove(order.id, "preparing")}>Cooking</Button>
            <Button onClick={() => onMove(order.id, "ready")}>Ready</Button>
            <Button variant="secondary" onClick={() => onMove(order.id, "served")}>Completed</Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function ticketProgress(order: KitchenOrder) {
  return Math.min(Math.round((Number(order.elapsedMinutes) / Number(order.targetMinutes)) * 100), 100)
}

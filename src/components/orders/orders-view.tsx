"use client"

import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Bell, Clock, CreditCard, ReceiptText, Search, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader } from "@/components/ui/drawer"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/providers/ToastProvider"
import { orders as seedOrders, OrderStatus } from "@/lib/mock/data"
import { formatCurrency } from "@/lib/utils"
import { StatusChip } from "@/components/shared/status-chip"
import { Timeline } from "@/components/shared/timeline"

type Order = (typeof seedOrders)[number]

const columns: { id: OrderStatus; title: string }[] = [
  { id: "received", title: "Received" },
  { id: "accepted", title: "Accepted" },
  { id: "preparing", title: "Preparing" },
  { id: "ready", title: "Ready" },
  { id: "served", title: "Served" },
]

export function OrdersView() {
  const [orders, setOrders] = useState<Order[]>(seedOrders)
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Order | null>(null)
  const [draggingId, setDraggingId] = useState("")
  const { toast } = useToast()
  const pageSize = 4

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOrders((current) =>
        current.map((order) => {
          if (order.status === "paid" || order.status === "served") return order
          const elapsed = Number(order.elapsedMinutes) + 1
          const nextStatus = elapsed > Number(order.targetMinutes) * 0.8 && order.status === "preparing" ? "ready" : order.status
          return { ...order, elapsedMinutes: elapsed, status: nextStatus }
        })
      )
    }, 8000)
    return () => window.clearInterval(timer)
  }, [])

  const filtered = useMemo(() => {
    return orders.filter((order) => {
      const matchesQuery = [order.id, order.table, order.guest, order.channel].join(" ").toLowerCase().includes(query.toLowerCase())
      const matchesStatus = status === "all" || order.status === status
      return matchesQuery && matchesStatus
    })
  }, [orders, query, status])

  const pageCount = Math.max(Math.ceil(filtered.length / pageSize), 1)
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)

  function moveOrder(orderId: string, nextStatus: OrderStatus) {
    setOrders((current) => current.map((order) => (order.id === orderId ? { ...order, status: nextStatus } : order)))
    toast({ title: "Order updated", description: `${orderId} moved to ${nextStatus}.`, variant: "success" })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Orders management</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Orders</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Track live checks, update kitchen flow, and inspect each order without leaving service view.</p>
        </div>
        <Button><ReceiptText className="h-4 w-4" /> New order</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <SummaryCard title="Open orders" value={String(orders.filter((order) => order.status !== "paid").length)} />
        <SummaryCard title="Preparing" value={String(orders.filter((order) => order.status === "preparing").length)} />
        <SummaryCard title="Ready" value={String(orders.filter((order) => order.status === "ready").length)} />
        <SummaryCard title="Revenue" value={formatCurrency(orders.reduce((sum, order) => sum + Number(order.total), 0))} />
      </div>

      <Tabs defaultValue="list" className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <TabsList>
            <TabsTrigger value="list">Orders</TabsTrigger>
            <TabsTrigger value="kanban">Kanban</TabsTrigger>
            <TabsTrigger value="tracking">Live tracking</TabsTrigger>
          </TabsList>
          <div className="grid gap-3 sm:grid-cols-[1fr_180px] lg:w-[560px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder="Search order, guest, table..." className="pl-10" />
            </div>
            <Select value={status} onValueChange={(value) => { setStatus(value); setPage(1) }}>
              <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All status</SelectItem>
                {columns.map((column) => <SelectItem key={column.id} value={column.id}>{column.title}</SelectItem>)}
                <SelectItem value="paid">Paid</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <TabsContent value="list" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((order) => (
                <OrderCard key={order.id} order={order} onOpen={() => setSelected(order)} onAdvance={() => moveOrder(order.id, nextStatus(order.status as OrderStatus))} />
              ))}
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between rounded-lg border bg-card px-4 py-3">
            <p className="text-sm text-muted-foreground">Page {page} of {pageCount} · {filtered.length} orders</p>
            <div className="flex gap-2">
              <Button variant="outline" disabled={page === 1} onClick={() => setPage((current) => current - 1)}>Previous</Button>
              <Button variant="outline" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)}>Next</Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="kanban">
          <div className="grid gap-3 xl:grid-cols-5">
            {columns.map((column) => (
              <div
                key={column.id}
                className="min-h-[420px] rounded-lg border bg-muted/30 p-3"
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => draggingId && moveOrder(draggingId, column.id)}
              >
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-medium">{column.title}</h2>
                  <span className="text-xs text-muted-foreground">{orders.filter((order) => order.status === column.id).length}</span>
                </div>
                <div className="space-y-3">
                  {orders.filter((order) => order.status === column.id).map((order) => (
                    <motion.button
                      layout
                      key={order.id}
                      draggable
                      onDragStart={() => setDraggingId(order.id)}
                      onDragEnd={() => setDraggingId("")}
                      onClick={() => setSelected(order)}
                      className="w-full rounded-md border bg-card p-3 text-left shadow-sm transition hover:border-primary"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{order.id}</span>
                        <span className="text-xs text-muted-foreground">{order.table}</span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{order.guest}</p>
                      <Progress value={progressFor(order)} className="mt-3" />
                    </motion.button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tracking">
          <div className="grid gap-4 lg:grid-cols-2">
            {orders.filter((order) => order.status !== "paid").map((order) => (
              <Card key={order.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-lg">{order.id} · {order.table}</CardTitle>
                      <CardDescription>{order.guest} · elapsed {order.elapsedMinutes} min</CardDescription>
                    </div>
                    <StatusChip status={String(order.status)} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress value={progressFor(order)} />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Target {order.targetMinutes} min</span>
                    <span>{progressFor(order)}%</span>
                  </div>
                  {progressFor(order) >= 80 && (
                    <div className="flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
                      <Bell className="h-4 w-4" /> Expo notification placeholder
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <OrderDetailsDrawer order={selected} onClose={() => setSelected(null)} onMove={moveOrder} />
    </div>
  )
}

function SummaryCard({ title, value }: { title: string; value: string }) {
  return (
    <Card><CardContent className="p-5"><p className="text-sm text-muted-foreground">{title}</p><p className="mt-2 text-2xl font-semibold">{value}</p></CardContent></Card>
  )
}

function OrderCard({ order, onOpen, onAdvance }: { order: Order; onOpen: () => void; onAdvance: () => void }) {
  return (
    <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="transition hover:border-primary/50">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle className="text-lg">{order.id} · {order.table}</CardTitle>
              <CardDescription>{order.channel} · {order.createdAt}</CardDescription>
            </div>
            <StatusChip status={String(order.status)} />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 text-sm sm:grid-cols-3">
            <Info icon={<UserRound className="h-4 w-4" />} label={String(order.guest)} detail={String(order.phone)} />
            <Info icon={<Clock className="h-4 w-4" />} label={`${order.elapsedMinutes} min`} detail={`Target ${order.targetMinutes} min`} />
            <Info icon={<CreditCard className="h-4 w-4" />} label={formatCurrency(Number(order.total))} detail={String(order.payment)} />
          </div>
          <Progress value={progressFor(order)} />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onOpen}>Details</Button>
            <Button onClick={onAdvance} disabled={order.status === "served" || order.status === "paid"}>Advance</Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function Info({ icon, label, detail }: { icon: React.ReactNode; label: string; detail: string }) {
  return <div className="flex gap-2 rounded-md bg-muted/50 p-3">{icon}<div className="min-w-0"><p className="truncate font-medium">{label}</p><p className="truncate text-xs text-muted-foreground">{detail}</p></div></div>
}

function OrderDetailsDrawer({ order, onClose, onMove }: { order: Order | null; onClose: () => void; onMove: (id: string, status: OrderStatus) => void }) {
  return (
    <Drawer open={!!order} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent>
        {order && (
          <>
            <DrawerHeader>
              <div className="pr-8">
                <p className="text-sm text-muted-foreground">Order details</p>
                <h2 className="mt-1 text-2xl font-semibold">{order.id}</h2>
              </div>
            </DrawerHeader>
            <DrawerBody className="space-y-6">
              <section className="grid gap-3 sm:grid-cols-2">
                <Info icon={<UserRound className="h-4 w-4" />} label={String(order.guest)} detail={String(order.phone)} />
                <Info icon={<CreditCard className="h-4 w-4" />} label={String(order.payment)} detail={order.paid ? "Paid" : "Open balance"} />
              </section>
              <section className="space-y-3">
                <h3 className="font-medium">Items</h3>
                {Array.isArray(order.items) && order.items.map((item) => (
                  <div key={`${item.name}-${item.station}`} className="flex items-center justify-between rounded-md border p-3 text-sm">
                    <div><p className="font-medium">{item.qty}x {item.name}</p><p className="text-muted-foreground">{item.station}</p></div>
                    <StatusChip status={item.status} />
                  </div>
                ))}
              </section>
              <section className="rounded-md border p-4">
                <h3 className="font-medium">Notes</h3>
                <p className="mt-2 text-sm text-muted-foreground">{order.notes}</p>
              </section>
              <section className="space-y-2 text-sm">
                <Row label="Subtotal" value={formatCurrency(Number(order.subtotal))} />
                <Row label="Taxes" value={formatCurrency(Number(order.tax))} />
                <Row label="Tip" value={formatCurrency(Number(order.tip))} />
                <Separator />
                <Row label="Total" value={formatCurrency(Number(order.total))} strong />
              </section>
              <section>
                <h3 className="mb-3 font-medium">History</h3>
                <Timeline items={Array.isArray(order.history) ? order.history : []} />
              </section>
            </DrawerBody>
            <DrawerFooter className="flex-row justify-end gap-2">
              <Button variant="outline" onClick={onClose}>Close</Button>
              <Button onClick={() => onMove(order.id, nextStatus(order.status as OrderStatus))}>Move forward</Button>
            </DrawerFooter>
          </>
        )}
      </DrawerContent>
    </Drawer>
  )
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return <div className="flex justify-between"><span className="text-muted-foreground">{label}</span><span className={strong ? "font-semibold" : ""}>{value}</span></div>
}

function progressFor(order: Order) {
  return Math.min(Math.round((Number(order.elapsedMinutes) / Number(order.targetMinutes)) * 100), 100)
}

function nextStatus(status: OrderStatus): OrderStatus {
  const flow: OrderStatus[] = ["received", "accepted", "preparing", "ready", "served"]
  return flow[Math.min(flow.indexOf(status) + 1, flow.length - 1)]
}

"use client"

import { useEffect, useState } from "react"
import { BarChart3, CalendarClock, CheckCircle2, CreditCard, DollarSign, Package, ReceiptText, Sparkles, Store, Ticket, Timer, Users, UtensilsCrossed } from "lucide-react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { SkeletonDashboard } from "@/components/skeletons"
import { EmptyState } from "@/components/empty-states"
import { mockApi } from "@/lib/mock/services"
import { formatCurrency } from "@/lib/utils"
import { BarChart, LineChart } from "@/components/shared/charts"
import { DataTable } from "@/components/shared/data-table"
import { StatCard } from "@/components/shared/stat-card"
import { StatusChip } from "@/components/shared/status-chip"
import { Timeline } from "@/components/shared/timeline"
import { MiniCalendar } from "@/components/shared/calendar"
import { useAuth } from "@/components/providers/AuthProvider"
import { DemoRole, roleLabels } from "@/lib/roles"

type Reports = Awaited<ReturnType<typeof mockApi.getReports>>
type OrderRow = Awaited<ReturnType<typeof mockApi.getOrders>>[number]
type InventoryRow = Awaited<ReturnType<typeof mockApi.getInventory>>[number]
type ActivityItem = Awaited<ReturnType<typeof mockApi.getActivity>>[number]

export function DashboardView() {
  const router = useRouter()
  const { activeRole } = useAuth()
  const [loading, setLoading] = useState(true)
  const [reports, setReports] = useState<Reports | null>(null)
  const [orders, setOrders] = useState<OrderRow[]>([])
  const [inventory, setInventory] = useState<InventoryRow[]>([])
  const [activity, setActivity] = useState<ActivityItem[]>([])

  useEffect(() => {
    if (activeRole === "customer") {
      router.push("/qr-menu")
      return
    }
    let active = true
    async function load() {
      const [nextReports, nextOrders, nextInventory, nextActivity] = await Promise.all([
        mockApi.getReports(),
        mockApi.getOrders(),
        mockApi.getInventory(),
        mockApi.getActivity(),
      ])
      if (!active) return
      setReports(nextReports)
      setOrders(nextOrders)
      setInventory(nextInventory)
      setActivity(nextActivity)
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [activeRole, router])

  if (loading) return <SkeletonDashboard />
  if (!reports) return <EmptyState title="No dashboard data" description="Mock data could not be loaded." />

  if (activeRole !== "owner") {
    return <RoleDashboard role={activeRole} reports={reports} />
  }

  const lowInventory = inventory.filter((item) => item.status === "low")

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Live service overview</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Dashboard</h1>
        </div>
        <div className="rounded-md border bg-card px-4 py-3 text-sm text-muted-foreground">
          Dinner service · 82% occupancy · 14 open checks
        </div>
      </div>

      <Card className="border-primary/20 bg-primary/5 transition-colors hover:border-primary/40">
        <CardContent className="grid gap-4 p-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-primary"><Sparkles className="h-4 w-4" /> Guided onboarding tour</div>
            <p className="mt-2 text-sm text-muted-foreground">Start with orders, drag a table, accept a kitchen ticket, settle a check, and export reports. Every action uses high-quality demo data.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            {["Orders", "Tables", "Kitchen", "Billing", "Reports"].map((step) => (
              <span key={step} className="inline-flex items-center gap-1 rounded-full border bg-background px-3 py-1">
                <CheckCircle2 className="h-3.5 w-3.5" /> {step}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Revenue" value={formatCurrency(reports.revenueToday)} change="+12.4%" icon={DollarSign} tone="green" />
        <StatCard title="Orders" value={String(reports.ordersToday)} change="+8.2%" icon={ReceiptText} tone="blue" />
        <StatCard title="Customers" value={String(reports.customersToday)} change="+5.1%" icon={Users} />
        <StatCard title="Reservations" value={String(reports.reservationsToday)} change="-2.3%" icon={CalendarClock} tone="amber" />
      </div>

      <div className="grid gap-4 xl:grid-cols-7">
        <Card className="xl:col-span-4">
          <CardHeader>
            <CardTitle className="text-lg">Revenue trend</CardTitle>
            <CardDescription>Last seven service days</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChart data={reports.revenueChart} />
          </CardContent>
        </Card>
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg">Orders by channel</CardTitle>
            <CardDescription>Current day order mix</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart data={reports.ordersChart} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-7">
        <Card className="xl:col-span-4">
          <CardHeader>
            <CardTitle className="text-lg">Recent orders</CardTitle>
            <CardDescription>Live ticket movement across the floor</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={orders}
              columns={[
                { key: "id", header: "Order", cell: (row) => <span className="font-medium">{row.id}</span> },
                { key: "table", header: "Table" },
                { key: "guest", header: "Guest" },
                { key: "status", header: "Status", cell: (row) => <StatusChip status={String(row.status)} /> },
                { key: "total", header: "Total", cell: (row) => formatCurrency(Number(row.total)), className: "text-right" },
              ]}
            />
          </CardContent>
        </Card>

        <div className="space-y-4 xl:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg"><Package className="h-5 w-5" /> Inventory alerts</CardTitle>
              <CardDescription>Items below par level</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {lowInventory.map((item) => (
                <div key={item.id} className="space-y-2 rounded-md border p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{item.item}</p>
                    <StatusChip status={item.status} />
                  </div>
                  <Progress value={Number(item.stock) * 5} />
                  <p className="text-sm text-muted-foreground">{item.stock} {item.unit} remaining</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <MiniCalendar />
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-7">
        <Card className="xl:col-span-4">
          <CardHeader>
            <CardTitle className="text-lg">Peak hours</CardTitle>
            <CardDescription>Cover density by hour</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart data={reports.peakHours} />
          </CardContent>
        </Card>
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg">Activity feed</CardTitle>
            <CardDescription>Operational events from mock services</CardDescription>
          </CardHeader>
          <CardContent>
            <Timeline items={activity} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function RoleDashboard({ role, reports }: { role: DemoRole; reports: Reports }) {
  const dashboards: Record<Exclude<DemoRole, "owner" | "customer">, { title: string; subtitle: string; cards: { title: string; value: string; icon: React.ComponentType<{ className?: string }> }[] }> = {
    "super-admin": {
      title: "Platform Analytics",
      subtitle: "Multi-restaurant platform control for subscriptions, revenue, support, and users.",
      cards: [
        { title: "Restaurants", value: "42", icon: Store },
        { title: "Subscriptions", value: "38 active", icon: Ticket },
        { title: "Revenue", value: "$284k", icon: DollarSign },
        { title: "Support Tickets", value: "12 open", icon: Users },
        { title: "Users", value: "1,284", icon: Users },
      ],
    },
    manager: {
      title: "Manager Dashboard",
      subtitle: "Live operations across orders, reservations, inventory alerts, staff, and service health.",
      cards: [
        { title: "Live Orders", value: String(reports.ordersToday), icon: ReceiptText },
        { title: "Reservations", value: String(reports.reservationsToday), icon: CalendarClock },
        { title: "Inventory Alerts", value: "3", icon: Package },
        { title: "Staff", value: "9 on shift", icon: Users },
        { title: "Operations", value: "Stable", icon: BarChart3 },
      ],
    },
    waiter: {
      title: "Waiter Dashboard",
      subtitle: "Assigned tables, pending orders, customer requests, and today's tips.",
      cards: [
        { title: "Assigned Tables", value: "6", icon: UtensilsCrossed },
        { title: "Pending Orders", value: "8", icon: ReceiptText },
        { title: "Customer Requests", value: "4", icon: Users },
        { title: "Today's Tips", value: "$186", icon: DollarSign },
      ],
    },
    kitchen: {
      title: "Kitchen Dashboard",
      subtitle: "Orders queue, preparing tickets, ready plates, and cooking timers.",
      cards: [
        { title: "Orders Queue", value: "14", icon: ReceiptText },
        { title: "Preparing", value: "7", icon: UtensilsCrossed },
        { title: "Ready", value: "3", icon: CheckCircle2 },
        { title: "Cooking Timers", value: "5 active", icon: Timer },
      ],
    },
    cashier: {
      title: "Cashier Dashboard",
      subtitle: "Current bills, payments, refunds, invoices, and settlement status.",
      cards: [
        { title: "Current Bills", value: "18", icon: ReceiptText },
        { title: "Payments", value: "$9.8k", icon: CreditCard },
        { title: "Refunds", value: "2", icon: DollarSign },
        { title: "Invoices", value: "34", icon: BarChart3 },
      ],
    },
  }
  const config = dashboards[role as Exclude<DemoRole, "owner" | "customer">]

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{roleLabels[role]}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{config.title}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{config.subtitle}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {config.cards.map((card) => (
          <Card key={card.title} className="transition-all hover:-translate-y-0.5 hover:shadow-md">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">{card.title}</p>
                <p className="mt-2 text-2xl font-semibold">{card.value}</p>
              </div>
              <card.icon className="h-5 w-5 text-primary" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card><CardHeader><CardTitle className="text-lg">Role focus</CardTitle><CardDescription>Navigation and permissions are scoped to {roleLabels[role]}.</CardDescription></CardHeader><CardContent><BarChart data={reports.ordersChart} /></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-lg">Performance trend</CardTitle><CardDescription>Demo analytics for this role homepage</CardDescription></CardHeader><CardContent><LineChart data={reports.revenueChart} /></CardContent></Card>
      </div>
    </div>
  )
}

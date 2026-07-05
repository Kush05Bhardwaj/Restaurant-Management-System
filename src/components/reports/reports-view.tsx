"use client"

import { useMemo, useState } from "react"
import { Download, Filter, Package, ReceiptText, Users, UserCheck, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { customers, inventory, orders, reports, staff } from "@/lib/mock/data"
import { formatCurrency } from "@/lib/utils"
import { BarChart, LineChart } from "@/components/shared/charts"
import { StatCard } from "@/components/shared/stat-card"
import { DataTable } from "@/components/shared/data-table"
import { useToast } from "@/components/providers/ToastProvider"

export function ReportsView() {
  const [range, setRange] = useState("7d")
  const [channel, setChannel] = useState("all")
  const { toast } = useToast()
  const filteredOrders = useMemo(() => orders.filter((order) => channel === "all" || String(order.channel).toLowerCase() === channel), [channel])
  const revenue = filteredOrders.reduce((sum, order) => sum + Number(order.total), 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Reports dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Reports</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Revenue, orders, customers, inventory, and staff analytics with filters and export-ready summaries.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Select value={range} onValueChange={setRange}>
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="today">Today</SelectItem><SelectItem value="7d">Last 7 days</SelectItem><SelectItem value="30d">Last 30 days</SelectItem></SelectContent>
          </Select>
          <Select value={channel} onValueChange={setChannel}>
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All channels</SelectItem><SelectItem value="dine-in">Dine-in</SelectItem><SelectItem value="takeout">Takeout</SelectItem><SelectItem value="bar">Bar</SelectItem></SelectContent>
          </Select>
          <Button onClick={() => toast({ title: "Export ready", description: `Prepared ${range} report export.` })}><Download className="h-4 w-4" /> Export</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Revenue" value={formatCurrency(revenue)} change="+12.4%" icon={Wallet} tone="green" />
        <StatCard title="Orders" value={String(filteredOrders.length)} change="+8.2%" icon={ReceiptText} tone="blue" />
        <StatCard title="Customers" value={String(customers.length)} change="+5.1%" icon={Users} />
        <StatCard title="Inventory alerts" value={String(inventory.filter((item) => Number(item.stock) < Number(item.par)).length)} change="-1.6%" icon={Package} tone="amber" />
        <StatCard title="Staff active" value={String(staff.length)} change="+3.0%" icon={UserCheck} />
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList><TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="orders">Orders</TabsTrigger><TabsTrigger value="operations">Operations</TabsTrigger></TabsList>
        <TabsContent value="overview" className="grid gap-4 xl:grid-cols-2">
          <Card><CardHeader><CardTitle className="text-lg">Revenue</CardTitle><CardDescription>{range} performance</CardDescription></CardHeader><CardContent><LineChart data={reports.revenueChart} /></CardContent></Card>
          <Card><CardHeader><CardTitle className="text-lg">Orders</CardTitle><CardDescription>Channel mix</CardDescription></CardHeader><CardContent><BarChart data={reports.ordersChart} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="orders">
          <Card><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Filter className="h-5 w-5" /> Filtered orders</CardTitle></CardHeader><CardContent><DataTable data={filteredOrders} columns={[{ key: "id", header: "Order" }, { key: "guest", header: "Customer" }, { key: "channel", header: "Channel" }, { key: "status", header: "Status" }, { key: "total", header: "Total", cell: (row) => formatCurrency(Number(row.total)), className: "text-right" }]} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="operations" className="grid gap-4 xl:grid-cols-2">
          <Card><CardHeader><CardTitle className="text-lg">Inventory forecast</CardTitle></CardHeader><CardContent><BarChart data={inventory.map((item) => ({ label: item.item.split(" ")[0], value: Number(item.forecast) }))} /></CardContent></Card>
          <Card><CardHeader><CardTitle className="text-lg">Staff coverage</CardTitle></CardHeader><CardContent><BarChart data={staff.map((member, index) => ({ label: member.name.split(" ")[0], value: 80 + index * 7 }))} /></CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

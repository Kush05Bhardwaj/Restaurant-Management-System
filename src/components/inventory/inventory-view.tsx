"use client"

import { AlertTriangle, Package, Truck } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { inventory } from "@/lib/mock/data"
import { formatCurrency } from "@/lib/utils"
import { BarChart, LineChart } from "@/components/shared/charts"
import { StatusChip } from "@/components/shared/status-chip"

export function InventoryView() {
  const stockValue = inventory.reduce((sum, item) => sum + Number(item.stock) * Number(item.cost), 0)
  const alerts = inventory.filter((item) => Number(item.stock) < Number(item.par))
  const categories = Array.from(new Set(inventory.map((item) => item.category)))
  const suppliers = Array.from(new Set(inventory.map((item) => item.supplier)))

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Inventory control</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Inventory</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Monitor stock, alerts, categories, suppliers, usage, waste, forecasts, and restock needs.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Metric title="Stock value" value={formatCurrency(stockValue)} />
        <Metric title="Alerts" value={String(alerts.length)} />
        <Metric title="Categories" value={String(categories.length)} />
        <Metric title="Suppliers" value={String(suppliers.length)} />
      </div>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList><TabsTrigger value="dashboard">Dashboard</TabsTrigger><TabsTrigger value="analytics">Analytics</TabsTrigger></TabsList>

        <TabsContent value="dashboard" className="grid gap-4 xl:grid-cols-[1fr_360px]">
          <Card>
            <CardHeader><CardTitle className="text-lg">Stock</CardTitle><CardDescription>Current level against par</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              {inventory.map((item) => (
                <div key={item.id} className="rounded-md border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div><p className="font-medium">{item.item}</p><p className="text-sm text-muted-foreground">{item.category} · {item.supplier}</p></div>
                    <StatusChip status={item.status} />
                  </div>
                  <Progress value={Math.min((Number(item.stock) / Number(item.par)) * 100, 100)} className="mt-3" />
                  <p className="mt-2 text-sm text-muted-foreground">{item.stock} {item.unit} in stock · par {item.par}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="space-y-4">
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><AlertTriangle className="h-5 w-5" /> Alerts</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {alerts.map((item) => <div key={item.id} className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100">{item.item} needs {Number(item.par) - Number(item.stock)} {item.unit}</div>)}
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Truck className="h-5 w-5" /> Suppliers</CardTitle></CardHeader>
              <CardContent className="space-y-2">{suppliers.map((supplier) => <div key={supplier} className="rounded-md border p-3 text-sm">{supplier}</div>)}</CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="grid gap-4 xl:grid-cols-2">
          <Card><CardHeader><CardTitle className="text-lg">Usage</CardTitle><CardDescription>Daily consumption by item</CardDescription></CardHeader><CardContent><BarChart data={inventory.map((item) => ({ label: item.item.split(" ")[0], value: Number(item.usage) }))} /></CardContent></Card>
          <Card><CardHeader><CardTitle className="text-lg">Waste</CardTitle><CardDescription>Tracked prep and spoilage waste</CardDescription></CardHeader><CardContent><BarChart data={inventory.map((item) => ({ label: item.item.split(" ")[0], value: Number(item.waste) * 10 }))} /></CardContent></Card>
          <Card><CardHeader><CardTitle className="text-lg">Forecast</CardTitle><CardDescription>Projected next-week demand</CardDescription></CardHeader><CardContent><LineChart data={inventory.map((item) => ({ label: item.item.split(" ")[0], value: Number(item.forecast) }))} /></CardContent></Card>
          <Card>
            <CardHeader><CardTitle className="text-lg">Restock alerts</CardTitle><CardDescription>Forecast compared with current stock</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              {inventory.map((item) => {
                const need = Math.max(Number(item.forecast) - Number(item.stock), 0)
                return <div key={item.id} className="flex items-center justify-between rounded-md border p-3"><span>{item.item}</span><span className={need ? "font-semibold text-amber-600" : "text-muted-foreground"}>{need ? `Order ${need} ${item.unit}` : "Covered"}</span></div>
              })}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Metric({ title, value }: { title: string; value: string }) {
  return <Card><CardContent className="flex items-center justify-between p-5"><div><p className="text-sm text-muted-foreground">{title}</p><p className="mt-2 text-2xl font-semibold">{value}</p></div><Package className="h-5 w-5 text-muted-foreground" /></CardContent></Card>
}

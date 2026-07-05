"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Clock, Minus, Plus, ReceiptText, StickyNote, Users, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader } from "@/components/ui/drawer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { floorTables, FloorTable, FloorTableState } from "@/lib/mock/data"
import { formatCurrency } from "@/lib/utils"
import { StatusChip } from "@/components/shared/status-chip"

const stateOrder: FloorTableState[] = ["available", "occupied", "reserved", "cleaning", "billing"]

export function TablesView() {
  const [tables, setTables] = useState<FloorTable[]>(floorTables)
  const [selected, setSelected] = useState<FloorTable | null>(tables[1])
  const [zoom, setZoom] = useState(1)
  const [dragging, setDragging] = useState<string | null>(null)

  const stats = useMemo(() => {
    return stateOrder.map((state) => ({ state, count: tables.filter((table) => table.state === state).length }))
  }, [tables])

  function updateTable(id: string, patch: Partial<FloorTable>) {
    setTables((current) => current.map((table) => (table.id === id ? { ...table, ...patch } : table)))
    setSelected((current) => (current?.id === id ? { ...current, ...patch } : current))
  }

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.min(Math.max(((event.clientX - rect.left) / rect.width) * 100, 4), 88)
    const y = Math.min(Math.max(((event.clientY - rect.top) / rect.height) * 100, 8), 84)
    updateTable(dragging, { x, y })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Restaurant floor</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Tables</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Drag tables, zoom the dining room, and inspect table state, guests, order, bill, waiter, timer, and notes.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={() => setZoom((value) => Math.max(value - 0.1, 0.7))}><Minus className="h-4 w-4" /></Button>
          <div className="flex h-10 min-w-20 items-center justify-center rounded-md border bg-card px-3 text-sm">{Math.round(zoom * 100)}%</div>
          <Button variant="outline" size="icon" onClick={() => setZoom((value) => Math.min(value + 0.1, 1.4))}><Plus className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        {stats.map((item) => (
          <Card key={item.state}>
            <CardContent className="p-4">
              <p className="text-sm capitalize text-muted-foreground">{item.state}</p>
              <p className="mt-2 text-2xl font-semibold">{item.count}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <Card className="overflow-hidden">
          <CardHeader className="border-b">
            <CardTitle className="text-lg">Floor plan</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div
              className="relative h-[620px] overflow-hidden bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:48px_48px]"
              onPointerMove={handleMove}
              onPointerUp={() => setDragging(null)}
              onPointerLeave={() => setDragging(null)}
            >
              <div className="absolute left-6 top-6 rounded-md border bg-card px-4 py-2 text-sm text-muted-foreground">Entrance</div>
              <div className="absolute bottom-6 right-6 rounded-md border bg-card px-4 py-2 text-sm text-muted-foreground">Kitchen pass</div>
              <div className="absolute left-1/2 top-8 h-24 w-44 -translate-x-1/2 rounded-md border bg-card/80 p-4 text-center text-sm text-muted-foreground">Bar</div>
              <div style={{ transform: `scale(${zoom})`, transformOrigin: "center" }} className="absolute inset-0 transition-transform">
                {tables.map((table) => (
                  <motion.button
                    layout
                    key={table.id}
                    onPointerDown={(event) => {
                      event.currentTarget.setPointerCapture(event.pointerId)
                      setDragging(table.id)
                    }}
                    onClick={() => setSelected(table)}
                    className={tableClass(table)}
                    style={{ left: `${table.x}%`, top: `${table.y}%` }}
                  >
                    <span className="text-base font-semibold">{table.label}</span>
                    <span className="text-xs opacity-80">{table.guests || table.seats} / {table.seats}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Table states</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {tables.map((table) => (
              <button key={table.id} onClick={() => setSelected(table)} className="flex w-full items-center justify-between rounded-md border p-3 text-left transition hover:border-primary">
                <div>
                  <p className="font-medium">{table.label}</p>
                  <p className="text-sm text-muted-foreground">{table.waiter} · {table.timer} min</p>
                </div>
                <StatusChip status={table.state} />
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      <TableDetails table={selected} onClose={() => setSelected(null)} onUpdate={updateTable} />
    </div>
  )
}

function tableClass(table: FloorTable) {
  const base = "absolute flex -translate-x-1/2 -translate-y-1/2 touch-none cursor-grab flex-col items-center justify-center border text-sm shadow-lg transition hover:scale-105 active:cursor-grabbing"
  const shape = table.shape === "round" ? "h-24 w-24 rounded-full" : table.shape === "booth" ? "h-24 w-36 rounded-md" : "h-24 w-24 rounded-md"
  const tone = {
    available: "border-emerald-300 bg-emerald-100 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-100",
    occupied: "border-sky-300 bg-sky-100 text-sky-900 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100",
    reserved: "border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100",
    cleaning: "border-zinc-300 bg-zinc-100 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100",
    billing: "border-violet-300 bg-violet-100 text-violet-900 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-100",
  }[table.state]
  return `${base} ${shape} ${tone}`
}

function TableDetails({ table, onClose, onUpdate }: { table: FloorTable | null; onClose: () => void; onUpdate: (id: string, patch: Partial<FloorTable>) => void }) {
  return (
    <Drawer open={!!table} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent>
        {table && (
          <>
            <DrawerHeader>
              <p className="text-sm text-muted-foreground">Table details</p>
              <h2 className="text-2xl font-semibold">{table.label}</h2>
            </DrawerHeader>
            <DrawerBody className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <Detail icon={<Users className="h-4 w-4" />} label="Guests" value={`${table.guests} seated`} />
                <Detail icon={<UserRound className="h-4 w-4" />} label="Waiter" value={table.waiter} />
                <Detail icon={<Clock className="h-4 w-4" />} label="Timer" value={`${table.timer} min`} />
                <Detail icon={<ReceiptText className="h-4 w-4" />} label="Bill" value={formatCurrency(table.bill)} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">State</label>
                <div className="grid grid-cols-2 gap-2">
                  {stateOrder.map((state) => (
                    <Button key={state} variant={table.state === state ? "default" : "outline"} onClick={() => onUpdate(table.id, { state })} className="capitalize">{state}</Button>
                  ))}
                </div>
              </div>
              <Input label="Linked order" value={table.orderId || "No active order"} readOnly />
              <Textarea value={table.notes} onChange={(event) => onUpdate(table.id, { notes: event.target.value })} placeholder="Table notes" />
              <div className="rounded-md border p-4">
                <div className="mb-2 flex items-center gap-2"><StickyNote className="h-4 w-4" /><span className="font-medium">Service notes</span></div>
                <p className="text-sm text-muted-foreground">{table.notes}</p>
              </div>
            </DrawerBody>
            <DrawerFooter className="flex-row justify-end gap-2">
              <Button variant="outline" onClick={onClose}>Close</Button>
              <Button onClick={() => onUpdate(table.id, { guests: table.guests ? 0 : Math.min(table.seats, 2), state: table.guests ? "available" : "occupied" })}>
                {table.guests ? "Clear table" : "Seat guests"}
              </Button>
            </DrawerFooter>
          </>
        )}
      </DrawerContent>
    </Drawer>
  )
}

function Detail({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <div className="rounded-md border p-3">{icon}<p className="mt-2 text-sm text-muted-foreground">{label}</p><p className="font-medium">{value}</p></div>
}

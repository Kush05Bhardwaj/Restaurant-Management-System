"use client"

import { useMemo, useState } from "react"
import { Edit3, Plus, Search, ShoppingBag, Trash2, UtensilsCrossed } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { menuCatalog, MenuItem } from "@/lib/mock/data"
import { formatCurrency } from "@/lib/utils"
import { StatusChip } from "@/components/shared/status-chip"
import { useToast } from "@/components/providers/ToastProvider"

export function MenuView() {
  const [items, setItems] = useState<MenuItem[]>(menuCatalog)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [editing, setEditing] = useState<MenuItem | null>(null)
  const [customizing, setCustomizing] = useState<MenuItem | null>(items[0])
  const [qrDark, setQrDark] = useState(false)
  const { toast } = useToast()

  const categories = ["All", ...Array.from(new Set(items.map((item) => item.category)))]
  const filtered = useMemo(() => items.filter((item) => {
    const matchesQuery = [item.name, item.description, item.tags.join(" ")].join(" ").toLowerCase().includes(query.toLowerCase())
    const matchesCategory = category === "All" || item.category === category
    return matchesQuery && matchesCategory
  }), [items, query, category])

  function save(next: MenuItem) {
    setItems((current) => current.some((item) => item.id === next.id) ? current.map((item) => item.id === next.id ? next : item) : [next, ...current])
    setEditing(null)
    toast({ title: "Menu saved", description: `${next.name} updated.`, variant: "success" })
  }

  function remove(id: string) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Menu management</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Menu</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Manage dishes, preview a QR customer menu, and test food customization with live price updates.</p>
        </div>
        <Button onClick={() => setEditing(createItem())}><Plus className="h-4 w-4" /> Add item</Button>
      </div>

      <Tabs defaultValue="management" className="space-y-4">
        <TabsList>
          <TabsTrigger value="management">Management</TabsTrigger>
          <TabsTrigger value="qr">QR menu</TabsTrigger>
          <TabsTrigger value="customization">Customization</TabsTrigger>
        </TabsList>

        <div className="grid gap-3 lg:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} className="pl-10" placeholder="Search food, tags, category..." />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>{categories.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
          </Select>
        </div>

        <TabsContent value="management">
          <div className="grid gap-4 lg:grid-cols-2">
            {filtered.map((item) => (
              <Card key={item.id}>
                <CardContent className="grid gap-4 p-4 sm:grid-cols-[140px_1fr]">
                  <FoodImage item={item} />
                  <div className="min-w-0 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-semibold">{item.name}</h2>
                        <p className="text-sm text-muted-foreground">{item.category} · {formatCurrency(item.price)}</p>
                      </div>
                      <StatusChip status={item.active ? "active" : "hidden"} />
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                      {item.variants.map((variant) => <span key={variant.name} className="rounded-full border px-2 py-1">{variant.name} {variant.price ? `+${formatCurrency(variant.price)}` : ""}</span>)}
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => setEditing(item)}><Edit3 className="h-4 w-4" /> Edit</Button>
                      <Button variant="outline" size="sm" onClick={() => remove(item.id)}><Trash2 className="h-4 w-4" /> Delete</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="qr">
          <Card className={qrDark ? "bg-zinc-950 text-zinc-50" : ""}>
            <CardHeader className="flex-row items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Customer QR Menu</CardTitle>
                <CardDescription className={qrDark ? "text-zinc-400" : ""}>Guest-facing category browsing, search, filters, and food cards.</CardDescription>
              </div>
              <label className="flex items-center gap-2 text-sm"><span>Dark</span><Switch checked={qrDark} onCheckedChange={setQrDark} /></label>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {categories.map((item) => <Button key={item} variant={category === item ? "default" : "outline"} onClick={() => setCategory(item)}>{item}</Button>)}
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filtered.filter((item) => item.active).map((item) => (
                  <button key={item.id} onClick={() => setCustomizing(item)} className={`overflow-hidden rounded-lg border text-left transition hover:border-primary ${qrDark ? "bg-zinc-900" : "bg-card"}`}>
                    <FoodImage item={item} compact />
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-semibold">{item.name}</h3>
                        <span className="font-medium">{formatCurrency(item.price)}</span>
                      </div>
                      <p className={`mt-2 text-sm ${qrDark ? "text-zinc-400" : "text-muted-foreground"}`}>{item.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customization">
          <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
            <div className="grid gap-4 md:grid-cols-2">
              {filtered.map((item) => (
                <button key={item.id} onClick={() => setCustomizing(item)} className={`rounded-lg border p-4 text-left transition hover:border-primary ${customizing?.id === item.id ? "border-primary" : ""}`}>
                  <FoodImage item={item} compact />
                  <h3 className="mt-3 font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">{formatCurrency(item.price)}</p>
                </button>
              ))}
            </div>
            {customizing && <CustomizationPanel item={customizing} />}
          </div>
        </TabsContent>
      </Tabs>

      <MenuEditor item={editing} onClose={() => setEditing(null)} onSave={save} />
    </div>
  )
}

function FoodImage({ item, compact }: { item: MenuItem; compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-md ${compact ? "h-36" : "h-full min-h-32"}`} style={{ background: item.image }}>
      <div className="absolute inset-0 bg-black/10" />
      <UtensilsCrossed className="absolute bottom-3 right-3 h-6 w-6 text-white" />
    </div>
  )
}

function CustomizationPanel({ item }: { item: MenuItem }) {
  const [variant, setVariant] = useState(item.variants[0]?.name || "")
  const [addons, setAddons] = useState<string[]>([])
  const [spice, setSpice] = useState("Medium")
  const [cheese, setCheese] = useState(false)
  const [notes, setNotes] = useState("")
  const selectedVariant = item.variants.find((option) => option.name === variant)
  const addonTotal = item.addOns.filter((addon) => addons.includes(addon.name)).reduce((sum, addon) => sum + addon.price, 0)
  const total = item.price + (selectedVariant?.price || 0) + addonTotal + (cheese ? 2 : 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{item.name}</CardTitle>
        <CardDescription>Customize add-ons, spice, cheese, notes, and price.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Variant</label>
          <Select value={variant} onValueChange={setVariant}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>{item.variants.map((option) => <SelectItem key={option.name} value={option.name}>{option.name} {option.price ? `+${formatCurrency(option.price)}` : ""}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">Add-ons</p>
          {item.addOns.map((addon) => (
            <label key={addon.name} className="flex items-center justify-between rounded-md border p-3 text-sm">
              <span>{addon.name} · {formatCurrency(addon.price)}</span>
              <Switch checked={addons.includes(addon.name)} onCheckedChange={(checked) => setAddons((current) => checked ? [...current, addon.name] : current.filter((name) => name !== addon.name))} />
            </label>
          ))}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Spice level</label>
          <Select value={spice} onValueChange={setSpice}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>{["Mild", "Medium", "Hot"].map((level) => <SelectItem key={level} value={level}>{level}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <label className="flex items-center justify-between rounded-md border p-3 text-sm">
          <span>Extra cheese · {formatCurrency(2)}</span>
          <Switch checked={cheese} onCheckedChange={setCheese} />
        </label>
        <Textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Guest notes" />
        <div className="rounded-md border bg-muted/40 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Live price</span>
            <span className="text-2xl font-semibold">{formatCurrency(total)}</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">Spice: {spice}. {notes || "No notes added."}</p>
        </div>
        <Button className="w-full"><ShoppingBag className="h-4 w-4" /> Add to order</Button>
      </CardContent>
    </Card>
  )
}

function MenuEditor({ item, onClose, onSave }: { item: MenuItem | null; onClose: () => void; onSave: (item: MenuItem) => void }) {
  const [draft, setDraft] = useState<MenuItem | null>(item)

  if (item && draft?.id !== item.id) setDraft(item)

  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {draft && (
          <>
            <DialogHeader>
              <DialogTitle>{draft.id.startsWith("new") ? "Add menu item" : "Edit menu item"}</DialogTitle>
              <DialogDescription>Update category, image swatch, variants, pricing, and availability.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Input label="Name" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
              <Input label="Category" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} />
              <Input label="Price" type="number" value={draft.price} onChange={(event) => setDraft({ ...draft, price: Number(event.target.value) })} />
              <Textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
              <Input label="Image swatch" value={draft.image} onChange={(event) => setDraft({ ...draft, image: event.target.value })} />
              <div className="flex items-center justify-between rounded-md border p-3">
                <span className="text-sm font-medium">Active on QR menu</span>
                <Switch checked={draft.active} onCheckedChange={(active) => setDraft({ ...draft, active })} />
              </div>
              <div className="rounded-md border p-3 text-sm text-muted-foreground">
                Variants and add-ons are seeded as reusable option groups for this mock CRUD flow.
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={onClose}>Cancel</Button>
              <Button onClick={() => onSave(draft)}>Save</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

function createItem(): MenuItem {
  return {
    id: `new-${Date.now()}`,
    name: "New dish",
    category: "Seasonal",
    description: "Describe the dish for staff and guests.",
    image: "linear-gradient(135deg, #155e75, #c084fc)",
    price: 18,
    active: true,
    variants: [{ name: "Regular", price: 0 }, { name: "Large", price: 6 }],
    addOns: [{ name: "Extra garnish", price: 2 }, { name: "Premium side", price: 5 }],
    tags: ["new"],
  }
}

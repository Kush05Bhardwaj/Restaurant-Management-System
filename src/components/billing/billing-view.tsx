"use client"

import { useState } from "react"
import { Banknote, CreditCard, FileText, Minus, Plus, Printer, QrCode, ReceiptText, Search, Split } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { menuCatalog, restaurant } from "@/lib/mock/data"
import { formatCurrency } from "@/lib/utils"
import { useToast } from "@/components/providers/ToastProvider"

type CartLine = { id: string; name: string; price: number; qty: number }
type Payment = { method: "Cash" | "Card" | "UPI"; amount: number }

const couponMap: Record<string, number> = { EOZKA10: 10, VIP15: 15, STAFF25: 25 }

export function BillingView() {
  const [query, setQuery] = useState("")
  const [cart, setCart] = useState<CartLine[]>([
    { id: "mnu-01", name: "Tuna crudo", price: 18, qty: 2 },
    { id: "mnu-05", name: "Yuzu spritz", price: 12, qty: 2 },
  ])
  const [discount, setDiscount] = useState(5)
  const [coupon, setCoupon] = useState("EOZKA10")
  const [method, setMethod] = useState<Payment["method"]>("Card")
  const [split, setSplit] = useState<Payment[]>([])
  const [receiptOpen, setReceiptOpen] = useState(false)
  const { toast } = useToast()

  const filtered = menuCatalog.filter((item) => [item.name, item.category].join(" ").toLowerCase().includes(query.toLowerCase()))
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const couponDiscount = subtotal * ((couponMap[coupon.toUpperCase()] || 0) / 100)
  const manualDiscount = subtotal * (discount / 100)
  const taxable = Math.max(subtotal - couponDiscount - manualDiscount, 0)
  const tax = taxable * 0.1
  const total = taxable + tax
  const paid = split.reduce((sum, item) => sum + item.amount, 0)
  const balance = Math.max(total - paid, 0)

  function add(item: (typeof menuCatalog)[number]) {
    setCart((current) => {
      const existing = current.find((line) => line.id === item.id)
      return existing ? current.map((line) => line.id === item.id ? { ...line, qty: line.qty + 1 } : line) : [...current, { id: item.id, name: item.name, price: item.price, qty: 1 }]
    })
  }

  function updateQty(id: string, delta: number) {
    setCart((current) => current.map((line) => line.id === id ? { ...line, qty: Math.max(line.qty + delta, 0) } : line).filter((line) => line.qty > 0))
  }

  function addPayment() {
    const amount = Number(balance.toFixed(2))
    if (!amount) return
    setSplit((current) => [...current, { method, amount }])
    toast({ title: "Payment added", description: `${method} payment for ${formatCurrency(amount)}.`, variant: "success" })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-muted-foreground">POS and billing</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Billing</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Search items, build a cart, apply taxes, discounts and coupons, accept split payments, and print receipts.</p>
        </div>
        <Button onClick={() => setReceiptOpen(true)}><Printer className="h-4 w-4" /> Receipt</Button>
      </div>

      <Tabs defaultValue="pos" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pos">POS</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="receipts">Receipts</TabsTrigger>
        </TabsList>

        <TabsContent value="pos" className="grid gap-4 xl:grid-cols-[1fr_420px]">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Menu search</CardTitle>
              <CardDescription>Add dishes to the active check</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={query} onChange={(event) => setQuery(event.target.value)} className="pl-10" placeholder="Search menu..." />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {filtered.map((item) => (
                  <button key={item.id} onClick={() => add(item)} className="rounded-md border p-4 text-left transition hover:border-primary">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                    <p className="mt-2 font-semibold">{formatCurrency(item.price)}</p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
          <CartPanel cart={cart} updateQty={updateQty} subtotal={subtotal} coupon={coupon} setCoupon={setCoupon} discount={discount} setDiscount={setDiscount} couponDiscount={couponDiscount} manualDiscount={manualDiscount} tax={tax} total={total} />
        </TabsContent>

        <TabsContent value="payments" className="grid gap-4 lg:grid-cols-[1fr_380px]">
          <Card>
            <CardHeader><CardTitle className="text-lg">Payment methods</CardTitle><CardDescription>Cash, card, UPI, and split tender</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 md:grid-cols-3">
                {(["Cash", "Card", "UPI"] as Payment["method"][]).map((item) => (
                  <Button key={item} variant={method === item ? "default" : "outline"} onClick={() => setMethod(item)} className="h-24 flex-col">
                    {item === "Cash" && <Banknote className="h-5 w-5" />}
                    {item === "Card" && <CreditCard className="h-5 w-5" />}
                    {item === "UPI" && <QrCode className="h-5 w-5" />}
                    {item}
                  </Button>
                ))}
              </div>
              <Button onClick={addPayment}><Split className="h-4 w-4" /> Add {method} split for {formatCurrency(balance)}</Button>
              <div className="rounded-md border p-4">
                <p className="font-medium">Invoice preview</p>
                <p className="mt-1 text-sm text-muted-foreground">Invoice #INV-2048 · Table T12 · {restaurant.name}</p>
                <div className="mt-3 space-y-2 text-sm">
                  {split.map((payment, index) => <div key={`${payment.method}-${index}`} className="flex justify-between"><span>{payment.method}</span><span>{formatCurrency(payment.amount)}</span></div>)}
                </div>
              </div>
            </CardContent>
          </Card>
          <PaymentSummary total={total} paid={paid} balance={balance} />
        </TabsContent>

        <TabsContent value="receipts">
          <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
            <Receipt cart={cart} subtotal={subtotal} discount={couponDiscount + manualDiscount} tax={tax} total={total} />
            <Card>
              <CardHeader><CardTitle className="text-lg">Receipt outputs</CardTitle><CardDescription>Printable, PDF-style, and thermal layouts</CardDescription></CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-3">
                <Button variant="outline" onClick={() => window.print()}><Printer className="h-4 w-4" /> Print</Button>
                <Button variant="outline" onClick={() => toast({ title: "PDF placeholder", description: "PDF export can connect to a renderer in the backend." })}><FileText className="h-4 w-4" /> PDF</Button>
                <Button variant="outline" onClick={() => setReceiptOpen(true)}><ReceiptText className="h-4 w-4" /> Thermal</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={receiptOpen} onOpenChange={setReceiptOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>Thermal receipt</DialogTitle></DialogHeader>
          <Receipt cart={cart} subtotal={subtotal} discount={couponDiscount + manualDiscount} tax={tax} total={total} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function CartPanel({ cart, updateQty, subtotal, coupon, setCoupon, discount, setDiscount, couponDiscount, manualDiscount, tax, total }: {
  cart: CartLine[]
  updateQty: (id: string, delta: number) => void
  subtotal: number
  coupon: string
  setCoupon: (value: string) => void
  discount: number
  setDiscount: (value: number) => void
  couponDiscount: number
  manualDiscount: number
  tax: number
  total: number
}) {
  return (
    <Card>
      <CardHeader><CardTitle className="text-lg">Cart</CardTitle><CardDescription>Taxes, discounts, coupons</CardDescription></CardHeader>
      <CardContent className="space-y-4">
        {cart.map((line) => (
          <div key={line.id} className="flex items-center justify-between gap-3 rounded-md border p-3">
            <div><p className="font-medium">{line.name}</p><p className="text-sm text-muted-foreground">{formatCurrency(line.price)}</p></div>
            <div className="flex items-center gap-2">
              <Button size="icon" variant="outline" onClick={() => updateQty(line.id, -1)}><Minus className="h-4 w-4" /></Button>
              <span className="w-6 text-center">{line.qty}</span>
              <Button size="icon" variant="outline" onClick={() => updateQty(line.id, 1)}><Plus className="h-4 w-4" /></Button>
            </div>
          </div>
        ))}
        <Input label="Coupon" value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="EOZKA10" />
        <Input label="Discount %" type="number" value={discount} onChange={(event) => setDiscount(Number(event.target.value))} />
        <Totals subtotal={subtotal} discount={couponDiscount + manualDiscount} tax={tax} total={total} />
      </CardContent>
    </Card>
  )
}

function PaymentSummary({ total, paid, balance }: { total: number; paid: number; balance: number }) {
  return <Card><CardHeader><CardTitle className="text-lg">Settlement</CardTitle></CardHeader><CardContent><Totals subtotal={total} discount={0} tax={0} total={total} /><div className="mt-4 space-y-2 text-sm"><div className="flex justify-between"><span>Paid</span><span>{formatCurrency(paid)}</span></div><div className="flex justify-between font-semibold"><span>Balance</span><span>{formatCurrency(balance)}</span></div></div></CardContent></Card>
}

function Totals({ subtotal, discount, tax, total }: { subtotal: number; discount: number; tax: number; total: number }) {
  return <div className="space-y-2 rounded-md bg-muted/50 p-4 text-sm"><div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div><div className="flex justify-between"><span>Discount</span><span>-{formatCurrency(discount)}</span></div><div className="flex justify-between"><span>Tax</span><span>{formatCurrency(tax)}</span></div><div className="flex justify-between text-lg font-semibold"><span>Total</span><span>{formatCurrency(total)}</span></div></div>
}

function Receipt({ cart, subtotal, discount, tax, total }: { cart: CartLine[]; subtotal: number; discount: number; tax: number; total: number }) {
  return (
    <Card className="mx-auto w-full max-w-sm font-mono">
      <CardContent className="p-5 text-sm">
        <div className="text-center"><p className="font-bold">{restaurant.name}</p><p>{restaurant.address}</p><p>Invoice #INV-2048</p></div>
        <div className="my-4 border-t border-dashed" />
        {cart.map((line) => <div key={line.id} className="mb-2 flex justify-between"><span>{line.qty}x {line.name}</span><span>{formatCurrency(line.qty * line.price)}</span></div>)}
        <div className="my-4 border-t border-dashed" />
        <Totals subtotal={subtotal} discount={discount} tax={tax} total={total} />
        <p className="mt-4 text-center">Thank you for dining with us.</p>
      </CardContent>
    </Card>
  )
}

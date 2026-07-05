"use client"

import { Bell, CreditCard, Printer, ReceiptText, Store, SunMoon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTheme } from "@/components/providers/ThemeProvider"
import { restaurant } from "@/lib/mock/data"
import { useToast } from "@/components/providers/ToastProvider"

export function SettingsView() {
  const { theme, setTheme } = useTheme()
  const { toast } = useToast()

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Workspace settings</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Restaurant profile, taxes, notifications, theme, printers, and payment configuration.</p>
      </div>
      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="flex h-auto flex-wrap justify-start"><TabsTrigger value="profile">Profile</TabsTrigger><TabsTrigger value="taxes">Taxes</TabsTrigger><TabsTrigger value="notifications">Notifications</TabsTrigger><TabsTrigger value="theme">Theme</TabsTrigger><TabsTrigger value="printers">Printers</TabsTrigger><TabsTrigger value="payments">Payments</TabsTrigger></TabsList>
        <TabsContent value="profile"><Panel icon={<Store className="h-5 w-5" />} title="Restaurant profile"><Input label="Restaurant name" defaultValue={restaurant.name} /><Input label="Address" defaultValue={restaurant.address} /><Input label="Currency" defaultValue={restaurant.currency} /><Button onClick={() => toast({ title: "Profile saved" })}>Save profile</Button></Panel></TabsContent>
        <TabsContent value="taxes"><Panel icon={<ReceiptText className="h-5 w-5" />} title="Taxes"><Input label="Default sales tax %" type="number" defaultValue={10} /><Input label="Service charge %" type="number" defaultValue={5} /><Toggle label="Tax inclusive menu pricing" /></Panel></TabsContent>
        <TabsContent value="notifications"><Panel icon={<Bell className="h-5 w-5" />} title="Notifications"><Toggle label="Kitchen ticket alerts" defaultChecked /><Toggle label="Low inventory alerts" defaultChecked /><Toggle label="Reservation reminders" defaultChecked /></Panel></TabsContent>
        <TabsContent value="theme"><Panel icon={<SunMoon className="h-5 w-5" />} title="Theme"><div><label className="mb-1.5 block text-sm font-medium">Mode</label><Select value={theme} onValueChange={(value) => setTheme(value as "light" | "dark" | "system")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="light">Light</SelectItem><SelectItem value="dark">Dark</SelectItem><SelectItem value="system">System</SelectItem></SelectContent></Select></div></Panel></TabsContent>
        <TabsContent value="printers"><Panel icon={<Printer className="h-5 w-5" />} title="Printers"><Toggle label="Thermal printer online" defaultChecked /><Input label="Kitchen printer IP" defaultValue="192.168.1.42" /><Input label="Receipt width" defaultValue="80mm" /></Panel></TabsContent>
        <TabsContent value="payments"><Panel icon={<CreditCard className="h-5 w-5" />} title="Payments"><Toggle label="Card payments" defaultChecked /><Toggle label="Cash drawer" defaultChecked /><Toggle label="UPI QR settlement" defaultChecked /></Panel></TabsContent>
      </Tabs>
    </div>
  )
}

function Panel({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return <Card><CardHeader><CardTitle className="flex items-center gap-2 text-lg">{icon}{title}</CardTitle><CardDescription>Mock settings are saved locally in this showcase flow.</CardDescription></CardHeader><CardContent className="max-w-xl space-y-4">{children}</CardContent></Card>
}

function Toggle({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return <label className="flex items-center justify-between rounded-md border p-3 text-sm"><span>{label}</span><Switch defaultChecked={defaultChecked} /></label>
}

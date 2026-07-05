import {
  BarChart3,
  ChefHat,
  CreditCard,
  Headphones,
  LayoutDashboard,
  Package,
  ReceiptText,
  Settings,
  ShoppingBag,
  Store,
  Table,
  TicketPercent,
  Users,
  UtensilsCrossed,
} from "lucide-react"
import type React from "react"

export type DemoRole = "owner" | "manager" | "waiter" | "kitchen" | "cashier" | "customer" | "super-admin"

export const roleLabels: Record<DemoRole, string> = {
  "super-admin": "Super Admin",
  owner: "Restaurant Owner",
  manager: "Manager",
  waiter: "Waiter",
  kitchen: "Kitchen Staff",
  cashier: "Cashier",
  customer: "Customer",
}

export const roleOptions: DemoRole[] = ["owner", "manager", "waiter", "kitchen", "cashier", "customer", "super-admin"]

export const roleHome: Record<DemoRole, string> = {
  "super-admin": "/dashboard",
  owner: "/dashboard",
  manager: "/dashboard",
  waiter: "/dashboard",
  kitchen: "/dashboard",
  cashier: "/dashboard",
  customer: "/qr-menu",
}

export const roleNavigation = {
  "super-admin": [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Restaurants", href: "/dashboard/restaurants", icon: Store },
    { name: "Subscriptions", href: "/dashboard/subscriptions", icon: TicketPercent },
    { name: "Customers", href: "/dashboard/customers", icon: Users },
    { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    { name: "Support", href: "/dashboard/support", icon: Headphones },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ],
  owner: [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
    { name: "Kitchen", href: "/dashboard/kitchen", icon: ChefHat },
    { name: "Tables", href: "/dashboard/tables", icon: Table },
    { name: "Reservations", href: "/dashboard/reservations", icon: TicketPercent },
    { name: "Menu", href: "/dashboard/menu", icon: UtensilsCrossed },
    { name: "Inventory", href: "/dashboard/inventory", icon: Package },
    { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
    { name: "Customers", href: "/dashboard/customers", icon: Users },
    { name: "Staff", href: "/dashboard/staff", icon: Users },
    { name: "Reports", href: "/dashboard/reports", icon: BarChart3 },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ],
  manager: [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
    { name: "Kitchen", href: "/dashboard/kitchen", icon: ChefHat },
    { name: "Tables", href: "/dashboard/tables", icon: Table },
    { name: "Reservations", href: "/dashboard/reservations", icon: TicketPercent },
    { name: "Inventory", href: "/dashboard/inventory", icon: Package },
    { name: "Staff", href: "/dashboard/staff", icon: Users },
    { name: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  ],
  waiter: [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Tables", href: "/dashboard/tables", icon: Table },
    { name: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
    { name: "Customers", href: "/dashboard/customers", icon: Users },
  ],
  kitchen: [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Kitchen Queue", href: "/dashboard/kitchen-queue", icon: ChefHat },
    { name: "Completed Orders", href: "/dashboard/completed-orders", icon: ReceiptText },
  ],
  cashier: [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
    { name: "Payments", href: "/dashboard/payments", icon: CreditCard },
    { name: "Invoices", href: "/dashboard/invoices", icon: ReceiptText },
  ],
  customer: [],
} satisfies Record<DemoRole, { name: string; href: string; icon: React.ComponentType<{ className?: string }> }[]>

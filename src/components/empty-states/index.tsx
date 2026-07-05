"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center py-12 px-4", className)}>
      {icon && (
        <div className="mb-4 text-muted-foreground" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="mt-2 text-sm text-muted-foreground max-w-sm">{description}</p>
      )}
      {action && (
        <div className="mt-4">{action}</div>
      )}
    </div>
  )
}

export function EmptyTablesState({ onAddTable }: { onAddTable?: () => void }) {
  return (
    <EmptyState
      icon={<TableIcon className="w-12 h-12" />}
      title="No tables yet"
      description="Get started by adding your first table to the floor plan."
      action={onAddTable && <Button onClick={onAddTable}>Add Table</Button>}
    />
  )
}

export function EmptyOrdersState({ onNewOrder }: { onNewOrder?: () => void }) {
  return (
    <EmptyState
      icon={<OrderIcon className="w-12 h-12" />}
      title="No orders yet"
      description="Orders will appear here once you start taking them."
      action={onNewOrder && <Button onClick={onNewOrder}>New Order</Button>}
    />
  )
}

export function EmptyMenuState({ onAddItem }: { onAddItem?: () => void }) {
  return (
    <EmptyState
      icon={<MenuIcon className="w-12 h-12" />}
      title="Menu is empty"
      description="Add your first menu item to start building your menu."
      action={onAddItem && <Button onClick={onAddItem}>Add Menu Item</Button>}
    />
  )
}

export function EmptyStaffState({ onAddStaff }: { onAddStaff?: () => void }) {
  return (
    <EmptyState
      icon={<StaffIcon className="w-12 h-12" />}
      title="No staff members"
      description="Invite your team members to start managing shifts and orders."
      action={onAddStaff && <Button onClick={onAddStaff}>Invite Staff</Button>}
    />
  )
}

export function EmptySearchState({ query }: { query?: string }) {
  return (
    <EmptyState
      icon={<SearchIcon className="w-12 h-12" />}
      title={query ? `No results for "${query}"` : "No results found"}
      description={query ? "Try adjusting your search or filter criteria." : "Try adjusting your search or filter criteria."}
    />
  )
}

export function EmptyNotificationsState() {
  return (
    <EmptyState
      icon={<BellIcon className="w-12 h-12" />}
      title="No notifications"
      description="You're all caught up! New notifications will appear here."
    />
  )
}

function TableIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path d="M3 3h18v18H3z" />
      <path d="M3 9h18" />
      <path d="M9 3v18" />
    </svg>
  )
}

function OrderIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}

function MenuIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path d="M8 5v14" />
      <path d="M16 5v14" />
      <path d="M4 10h16" />
      <path d="M4 14h16" />
      <path d="M4 18h16" />
    </svg>
  )
}

function StaffIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function SearchIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  )
}

function BellIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}
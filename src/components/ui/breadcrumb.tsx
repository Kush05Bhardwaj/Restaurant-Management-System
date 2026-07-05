"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: Array<{
    label: string
    href?: string
    isCurrent?: boolean
  }>
  separator?: React.ReactNode
}

export function Breadcrumb({ items, separator = <ChevronRight className="w-4 h-4" />, className, ...props }: BreadcrumbProps) {
  return (
    <nav className={cn("flex items-center space-x-2 text-sm", className)} aria-label="Breadcrumb" {...props}>
      <ol className="flex items-center space-x-2" role="list">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center space-x-2">
            {index > 0 && (
              <span className="text-muted-foreground" aria-hidden="true">
                {separator}
              </span>
            )}
            {item.href && !item.isCurrent ? (
              <a
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <span
                className={cn(
                  item.isCurrent ? "text-foreground font-medium" : "text-muted-foreground",
                  item.isCurrent && "aria-current='page'"
                )}
                aria-current={item.isCurrent ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

function ChevronRight({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={cn("w-4 h-4", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}
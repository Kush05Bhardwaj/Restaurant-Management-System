"use client"

import { cn } from "@/lib/utils"

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular" | "card"
  width?: string | number
  height?: string | number
}

export function Skeleton({
  className,
  variant = "text",
  width,
  height,
  ...props
}: SkeletonProps) {
  const variants = {
    text: "h-4 w-full max-w-[200px] rounded",
    circular: "rounded-full",
    rectangular: "rounded-lg",
    card: "rounded-lg border",
  }

  return (
    <div
      className={cn(
        "animate-pulse bg-muted",
        variants[variant],
        className
      )}
      style={{
        width: width ? (typeof width === "number" ? `${width}px` : width) : undefined,
        height: height ? (typeof height === "number" ? `${height}px` : height) : undefined,
      }}
      {...props}
    />
  )
}

export function SkeletonText({ lines = 3, className, ...props }: { lines?: number; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-2", className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} variant="text" width={i === lines - 1 ? "60%" : "100%"} />
      ))}
    </div>
  )
}

export function SkeletonCard({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-lg border bg-card p-4 space-y-4", className)} {...props}>
      <div className="flex items-center gap-4">
        <Skeleton variant="circular" width={40} height={40} />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="60%" />
        </div>
      </div>
      <Skeleton variant="rectangular" height={120} />
      <div className="flex items-center gap-2">
        <Skeleton variant="text" width="80px" />
        <Skeleton variant="text" width="80px" />
        <Skeleton variant="text" width="80px" />
      </div>
    </div>
  )
}

export function SkeletonTable({ rows = 5, columns = 4, className, ...props }: { rows?: number; columns?: number; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-2", className)} {...props}>
      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} variant="text" width="80%" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, row) => (
        <div key={row} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {Array.from({ length: columns }).map((_, col) => (
            <Skeleton key={col} variant="text" width="90%" />
          ))}
        </div>
      ))}
    </div>
  )
}

export function SkeletonTableRow({ columns = 4, className, ...props }: { columns?: number; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("grid gap-4", className)} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }} {...props}>
      {Array.from({ length: columns }).map((_, i) => (
        <Skeleton key={i} variant="text" width="90%" />
      ))}
    </div>
  )
}

export function SkeletonList({ items = 5, className, ...props }: { items?: number; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-3", className)} {...props}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton variant="circular" width={40} height={40} />
          <div className="flex-1 space-y-1">
            <Skeleton variant="text" width="40%" />
            <Skeleton variant="text" width="60%" />
          </div>
          <Skeleton variant="text" width="80px" />
        </div>
      ))}
    </div>
  )
}

export function SkeletonAvatar({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Skeleton variant="circular" width={40} height={40} className={className} {...props} />
  )
}

export function SkeletonButton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Skeleton variant="rectangular" width={120} height={40} className={className} {...props} />
  )
}

export function SkeletonInput({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Skeleton variant="rectangular" width="100%" height={40} className={className} {...props} />
  )
}

export function SkeletonSelect({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Skeleton variant="rectangular" width="100%" height={40} className={className} {...props} />
  )
}

export function SkeletonChart({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-lg border bg-card p-4 space-y-4", className)} {...props}>
      <div className="flex items-center justify-between">
        <Skeleton variant="text" width="30%" />
        <Skeleton variant="text" width="20%" />
      </div>
      <div className="h-[200px] flex items-end justify-around gap-2 p-2">
        {[44, 72, 58, 86, 64, 92, 76].map((height, i) => (
          <div
            key={i}
            className="flex-1 bg-muted rounded-t transition-all duration-300 animate-pulse"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="flex items-center gap-4">
        <Skeleton variant="text" width="80px" />
        <Skeleton variant="text" width="80px" />
        <Skeleton variant="text" width="80px" />
      </div>
    </div>
  )
}

export function SkeletonStatCard({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-lg border bg-card p-6 space-y-3", className)} {...props}>
      <Skeleton variant="text" width="40%" />
      <div className="flex items-baseline gap-2">
        <Skeleton variant="text" width="60px" height={32} />
        <Skeleton variant="text" width="80px" height={20} />
      </div>
      <Skeleton variant="text" width="30%" />
    </div>
  )
}

export function SkeletonPageHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-4", className)} {...props}>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton variant="text" width="30%" />
          <Skeleton variant="text" width="50%" />
        </div>
        <Skeleton variant="rectangular" width={140} height={40} />
      </div>
      <div className="flex items-center gap-4">
        <Skeleton variant="rectangular" width={160} height={40} />
        <Skeleton variant="rectangular" width={160} height={40} />
        <Skeleton variant="rectangular" width={160} height={40} />
      </div>
    </div>
  )
}

export function SkeletonDashboard({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-6", className)} {...props}>
      <SkeletonPageHeader />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonStatCard key={i} />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <SkeletonChart />
        </div>
        <div className="lg:col-span-3 space-y-4">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  )
}

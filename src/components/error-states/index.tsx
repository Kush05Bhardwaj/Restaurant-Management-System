"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { AlertCircle, WifiOff, Server, RefreshCw, ShieldAlert } from "lucide-react"

interface ErrorStateProps {
  title?: string
  description?: string
  action?: React.ReactNode
  variant?: "default" | "network" | "server" | "permission" | "not-found"
  className?: string
}

export function ErrorState({
  title,
  description,
  action,
  variant = "default",
  className,
}: ErrorStateProps) {
  const variants = {
    default: { icon: AlertCircle, title: "Something went wrong", description: "An unexpected error occurred. Please try again." },
    network: { icon: WifiOff, title: "Connection lost", description: "Please check your internet connection and try again." },
    server: { icon: Server, title: "Server error", description: "Our servers are having trouble. Please try again later." },
    permission: { icon: ShieldAlert, title: "Access denied", description: "You don't have permission to access this resource." },
    "not-found": { icon: AlertCircle, title: "Page not found", description: "The page you're looking for doesn't exist or has been moved." },
  }

  const { icon: Icon, title: defaultTitle, description: defaultDescription } = variants[variant]

  return (
    <div className={cn("flex flex-col items-center justify-center text-center py-12 px-4", className)}>
      <div className="mb-4 text-muted-foreground" aria-hidden="true">
        <Icon className="w-12 h-12" />
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title || defaultTitle}</h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-sm">{description || defaultDescription}</p>
      {action && (
        <div className="mt-4">{action}</div>
      )}
    </div>
  )
}

export function ErrorBoundaryFallback({
  error,
  resetErrorBoundary,
}: {
  error: Error
  resetErrorBoundary: () => void
}) {
  return (
    <ErrorState
      variant="default"
      title="Something went wrong"
      description={error.message}
      action={
        <Button onClick={resetErrorBoundary} variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Try again
        </Button>
      }
    />
  )
}

export function NetworkError({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorState
      variant="network"
      action={onRetry && (
        <Button onClick={onRetry}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Retry
        </Button>
      )}
    />
  )
}

export function ServerError({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorState
      variant="server"
      action={onRetry && (
        <Button onClick={onRetry} variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Try again
        </Button>
      )}
    />
  )
}

export function NotFoundError({ onGoHome }: { onGoHome?: () => void }) {
  return (
    <ErrorState
      variant="not-found"
      action={onGoHome && (
        <Button onClick={onGoHome}>
          Go to Dashboard
        </Button>
      )}
    />
  )
}

export function PermissionError({ onGoBack }: { onGoBack?: () => void }) {
  return (
    <ErrorState
      variant="permission"
      action={onGoBack && (
        <Button onClick={onGoBack} variant="outline">
          Go Back
        </Button>
      )}
    />
  )
}

export function InlineError({
  message,
  onDismiss,
}: {
  message: string
  onDismiss?: () => void
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-lg border border-destructive/50 bg-destructive/10" role="alert">
      <AlertCircle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
      <div className="flex-1">
        <p className="text-sm text-destructive">{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-destructive/50 hover:text-destructive transition-colors"
          aria-label="Dismiss"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}

export function FormError({ message }: { message: string }) {
  return (
    <p className="text-sm text-destructive" role="alert">
      {message}
    </p>
  )
}

export function ToastError({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-lg border border-destructive bg-destructive/10 min-w-[300px] max-w-md animate-in slide-in-from-right-full duration-300" role="alert">
      <AlertCircle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
      <div className="flex-1">
        <p className="text-sm text-destructive">{message}</p>
      </div>
      <button
        onClick={onDismiss}
        className="text-destructive/50 hover:text-destructive transition-colors"
        aria-label="Dismiss"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}
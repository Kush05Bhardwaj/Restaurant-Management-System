"use client"

import { Bell, ChefHat, ChevronDown, LogOut, Menu, Monitor, Moon, Search, Settings, Sun, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { useTheme } from "@/components/providers/ThemeProvider"
import { useAuth } from "@/components/providers/AuthProvider"
import { useToast } from "@/components/providers/ToastProvider"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { roleHome, roleLabels, roleOptions } from "@/lib/roles"

interface HeaderProps {
  onMenuClick: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { theme, resolvedTheme, setTheme } = useTheme()
  const { user, logout, activeRole, setActiveRole } = useAuth()
  const { toast } = useToast()

  const getPageTitle = () => {
    const paths = pathname.split("/").filter(Boolean)
    if (paths.length === 0) return "Dashboard"
    const last = paths[paths.length - 1]
    return last.charAt(0).toUpperCase() + last.slice(1).replace(/-/g, " ")
  }

  const breadcrumbItems = [
    { label: "DineOS", href: "/dashboard" },
    { label: getPageTitle(), isCurrent: true },
  ]

  return (
    <header className="sticky top-0 z-30 h-16 w-full border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="flex h-full items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onMenuClick}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="hidden md:block">
            <Breadcrumb items={breadcrumbItems} />
          </div>

          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search tables, orders, menu..."
                className="pl-10 h-9 bg-muted/50 border-none focus:bg-background"
                aria-label="Search"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {process.env.NODE_ENV === "development" && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="hidden h-9 gap-2 md:inline-flex">
                  <span className="text-muted-foreground">Current Role</span>
                  <span>{roleLabels[activeRole]}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <div className="px-2 py-2">
                  <p className="text-xs text-muted-foreground">Current Role</p>
                  <p className="font-medium">{roleLabels[activeRole]}</p>
                </div>
                <DropdownMenuSeparator />
                {roleOptions.map((role) => (
                  <DropdownMenuItem
                    key={role}
                    onClick={() => {
                      setActiveRole(role)
                      router.push(roleHome[role])
                    }}
                  >
                    {roleLabels[role]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <div className="hidden sm:flex items-center gap-1 rounded-lg bg-muted p-1">
            <Button
              variant={resolvedTheme === "light" ? "default" : "ghost"}
              size="icon"
              onClick={() => setTheme("light")}
              aria-label="Light mode"
              aria-pressed={resolvedTheme === "light"}
            >
              <Sun className="h-4 w-4" />
            </Button>
            <Button
              variant={resolvedTheme === "dark" ? "default" : "ghost"}
              size="icon"
              onClick={() => setTheme("dark")}
              aria-label="Dark mode"
              aria-pressed={resolvedTheme === "dark"}
            >
              <Moon className="h-4 w-4" />
            </Button>
            <Button
              variant={theme === "system" ? "default" : "ghost"}
              size="icon"
              onClick={() => setTheme("system")}
              aria-label="System theme"
              aria-pressed={theme === "system"}
            >
              <Monitor className="h-4 w-4" />
            </Button>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
                <Bell className="h-5 w-5" />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="px-3 py-2">
                <p className="font-medium">Notifications</p>
                <p className="text-xs text-muted-foreground">Live service updates</p>
              </div>
              <DropdownMenuSeparator />
              {["Table T12 needs attention", "Low stock: aged ribeye", "Reservation arriving in 10 min"].map((item) => (
                <DropdownMenuItem key={item} className="items-start gap-3 py-3">
                  <ChefHat className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{item}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={user?.avatar} alt={user?.name || "User"} />
                  <AvatarFallback className="text-sm">{user?.name?.[0]?.toUpperCase() || "U"}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="flex items-center gap-2 px-2 py-1">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{user?.name || "User"}</p>
                  <p className="text-xs text-muted-foreground truncate">{roleLabels[activeRole]}</p>
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings/profile" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={async () => {
                  await logout()
                  toast({ title: "Logged out", description: "You have been logged out successfully." })
                }}
                className="text-destructive focus:text-destructive flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

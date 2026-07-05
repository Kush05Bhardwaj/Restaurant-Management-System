"use client"

import { createContext, useContext, ReactNode, useSyncExternalStore } from "react"
import { DemoRole } from "@/lib/roles"

interface User {
  id: string
  email: string
  name: string
  role: DemoRole
  restaurantId: string
  avatar?: string
}

interface Restaurant {
  id: string
  name: string
  slug: string
  logo?: string
  timezone: string
  currency: string
  address?: string
  phone?: string
  email?: string
}

interface AuthContextType {
  user: User | null
  restaurant: Restaurant | null
  isLoading: boolean
  isAuthenticated: boolean
  activeRole: DemoRole
  setActiveRole: (role: DemoRole) => void
  login: (email: string, password: string, role?: DemoRole) => Promise<void>
  register: (payload: { name: string; email: string; password: string }) => Promise<void>
  requestPasswordReset: (email: string) => Promise<void>
  resetPassword: (password: string) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

let cachedSession: string | null = null
let cachedUser: User | null = null

export function AuthProvider({ children }: { children: ReactNode }) {
  const demoRestaurant: Restaurant = {
    id: "rst_01",
    name: "Eozka Atelier",
    slug: "eozka-atelier",
    timezone: "America/New_York",
    currency: "USD",
    address: "18 Market Street, New York, NY",
    phone: "+1 (212) 555-0178",
    email: "hello@eozka.test",
  }

  const demoUser: User = {
    id: "usr_01",
    email: "owner@eozka.test",
    name: "Aarav Mehta",
    role: "owner",
    restaurantId: demoRestaurant.id,
  }
  const user = useSyncExternalStore(subscribeToAuthStore, getUserSnapshot, getServerUserSnapshot)
  const activeRole = useSyncExternalStore(subscribeToAuthStore, getRoleSnapshot, getServerRoleSnapshot)
  const restaurant = user ? demoRestaurant : null
  const isLoading = false

  const setActiveRole = (role: DemoRole) => {
    window.localStorage.setItem("dineos-role", role)
    const current = getUserSnapshot()
    if (current) {
      const next = { ...current, role }
      window.localStorage.setItem("dineos-session", JSON.stringify(next))
    }
    notifyAuthStore()
  }

  const refreshUser = async () => {
    notifyAuthStore()
  }

  const login = async (email: string, password: string, role: DemoRole = activeRole) => {
    await wait(700)
    if (!email.includes("@") || password.length < 6) {
      throw new Error("Use any valid email and a password with at least 6 characters.")
    }
    const nextUser = { ...demoUser, email, role, name: email.split("@")[0].replace(/[._-]/g, " ") || demoUser.name }
    window.localStorage.setItem("dineos-session", JSON.stringify(nextUser))
    window.localStorage.setItem("dineos-role", role)
    notifyAuthStore()
  }

  const register = async ({ name, email, password }: { name: string; email: string; password: string }) => {
    await wait(900)
    if (!name.trim() || !email.includes("@") || password.length < 8) {
      throw new Error("Please provide your name, a valid email, and an 8+ character password.")
    }
    const nextUser = { ...demoUser, name, email }
    window.localStorage.setItem("dineos-session", JSON.stringify(nextUser))
    window.localStorage.setItem("dineos-role", nextUser.role)
    notifyAuthStore()
  }

  const requestPasswordReset = async (email: string) => {
    await wait(700)
    if (!email.includes("@")) throw new Error("Enter a valid email address.")
  }

  const resetPassword = async (password: string) => {
    await wait(700)
    if (password.length < 8) throw new Error("Password must be at least 8 characters.")
  }

  const logout = async () => {
    await wait(300)
    window.localStorage.removeItem("dineos-session")
    notifyAuthStore()
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        restaurant,
        isLoading,
        isAuthenticated: !!user,
        activeRole,
        setActiveRole,
        login,
        register,
        requestPasswordReset,
        resetPassword,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function subscribeToAuthStore(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange)
  window.addEventListener("dineos-auth-change", onStoreChange)
  return () => {
    window.removeEventListener("storage", onStoreChange)
    window.removeEventListener("dineos-auth-change", onStoreChange)
  }
}

function notifyAuthStore() {
  window.dispatchEvent(new Event("dineos-auth-change"))
}

function getRoleSnapshot(): DemoRole {
  return (window.localStorage.getItem("dineos-role") as DemoRole | null) || "owner"
}

function getServerRoleSnapshot(): DemoRole {
  return "owner"
}

function getUserSnapshot(): User | null {
  const session = window.localStorage.getItem("dineos-session")
  if (session === cachedSession) return cachedUser
  cachedSession = session
  cachedUser = session ? JSON.parse(session) : null
  return cachedUser
}

function getServerUserSnapshot(): User | null {
  return null
}

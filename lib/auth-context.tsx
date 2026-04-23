"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { loginAction, logoutAction, getSessionAction } from "./actions"

export type UserRole = "admin" | "manager" | "supervisor" | "employee" | "hr" | "financial" | "contractor" | "project_manager"

export type UserSegment =
  | "agronegocio"
  | "atacado"
  | "construtoras"
  | "servicos"
  | "governo"
  | "industria"
  | "logistica"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  segment: UserSegment
  avatar?: string
  permissions: string[]
  department?: string
  position?: string
  contractorInfo?: {
    companyName: string
    consultantName: string
    hourlyRate?: number
    monthlyRate?: number
    bankInfo: {
      bank: string
      agency: string
      account: string
      pix: string
    }
  }
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  hasPermission: (permission: string) => boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const applyUserTheme = (role: UserRole) => {
  if (typeof window === "undefined") return

  const themeClasses = [
    "theme-admin",
    "theme-manager",
    "theme-supervisor",
    "theme-employee",
    "theme-contractor",
    "theme-hr",
    "theme-financial",
    "theme-project-manager",
  ]
  document.documentElement.classList.remove(...themeClasses)

  const themeMap: Record<UserRole, string> = {
    admin: "theme-admin",
    manager: "theme-manager",
    supervisor: "theme-supervisor",
    employee: "theme-employee",
    contractor: "theme-contractor",
    hr: "theme-hr",
    financial: "theme-financial",
    project_manager: "theme-project-manager",
  }

  const themeClass = themeMap[role]
  if (themeClass) {
    document.documentElement.classList.add(themeClass)
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check session on mount using server action
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const result = await getSessionAction()
        if (result.user) {
          setUser(result.user as User)
        }
      } catch (error) {
        console.error("Error checking session:", error)
      } finally {
        setIsLoading(false)
      }
    }
    checkAuth()
  }, [])

  // Apply theme when user changes
  useEffect(() => {
    if (user) {
      applyUserTheme(user.role)
    } else {
      if (typeof window !== "undefined") {
        const themeClasses = [
          "theme-admin",
          "theme-manager",
          "theme-supervisor",
          "theme-employee",
          "theme-contractor",
          "theme-hr",
          "theme-financial",
          "theme-project-manager",
        ]
        document.documentElement.classList.remove(...themeClasses)
      }
    }
  }, [user])

  const login = useCallback(async (email: string, password: string) => {
    const result = await loginAction(email, password)

    if (!result.success || !result.user) {
      throw new Error(result.error || "Credenciais invalidas")
    }

    setUser(result.user as User)
  }, [])

  const logout = useCallback(async () => {
    await logoutAction()
    setUser(null)
    // auth-token is now httpOnly, so it's deleted server-side in logoutAction
  }, [])

  const hasPermission = useCallback((permission: string) => {
    if (!user) return false
    if (user.permissions.includes("*")) return true
    return user.permissions.includes(permission)
  }, [user])

  return (
    <AuthContext.Provider value={{ user, login, logout, hasPermission, isLoading }}>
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

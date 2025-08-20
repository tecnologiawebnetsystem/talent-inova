"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type UserRole = "admin" | "manager" | "supervisor" | "employee" | "hr" | "financial" | "contractor"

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
  contractorInfo?: {
    companyName: string
    consultantName: string
    hourlyRate?: number
    monthlyRate?: number
    bankInfo: {
      bank: string
      agency: string
      account: string
      cnpj: string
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

  // Remove todas as classes de tema existentes
  const themeClasses = [
    "theme-admin",
    "theme-manager",
    "theme-employee",
    "theme-contractor",
    "theme-hr",
    "theme-financial",
  ]
  document.documentElement.classList.remove(...themeClasses)

  // Aplica a classe de tema correspondente ao perfil
  const themeMap: Record<UserRole, string> = {
    admin: "theme-admin",
    manager: "theme-manager",
    supervisor: "theme-manager", // Supervisor usa tema de manager
    employee: "theme-employee",
    contractor: "theme-contractor",
    hr: "theme-hr",
    financial: "theme-financial",
  }

  const themeClass = themeMap[role]
  if (themeClass) {
    document.documentElement.classList.add(themeClass)
  }
}

// Mock user data - in real app this would come from API
const mockUsers: Record<string, User> = {
  "admin@servicospro.com": {
    id: "1",
    name: "Administrador",
    email: "admin@servicospro.com",
    role: "admin",
    segment: "servicos",
    permissions: ["*"], // Admin has all permissions
  },
  "manager@servicospro.com": {
    id: "2",
    name: "Gerente",
    email: "manager@servicospro.com",
    role: "manager",
    segment: "servicos",
    permissions: [
      "dashboard",
      "backoffice",
      "crm",
      "vendas",
      "relatorios",
      "folha",
      "ponto",
      "recrutamento",
      "acesso",
      "financeiro",
      "contratos",
      "projetos",
      "analytics",
      "automacao",
      "desempenho",
      "fornecedores",
      "gestao_chamados",
      "usuarios_avancado",
      "rh",
      "beneficios",
      "compliance",
      "banking",
      "marketing",
      "portal_cliente",
      "logistica",
      "wms",
      "tms",
      "patio",
      "fretes",
      "treinamentos",
      "comunicacao",
      "notificacoes",
      "integracoes",
      "apis",
      "seguranca",
      "riscos",
      "portarias",
      "configuracoes",
    ],
  },
  "employee@servicospro.com": {
    id: "3",
    name: "João Silva",
    email: "employee@servicospro.com",
    role: "employee",
    segment: "servicos",
    permissions: [
      "dashboard",
      "meu_cadastro",
      "holerite",
      "ponto_funcionario",
      "ponto_manual",
      "chamados",
      "beneficios_funcionario",
      "treinamentos",
      "comunicacao",
      "meus_projetos",
      "solicitacoes",
      "desenvolvimento",
      "facilidades",
      "notificacoes",
      "produtiv_erp",
      "ai_assistant",
      "ai_chat",
      "personal_analytics",
      "voice_commands",
      "mobile_digital",
      "mobile_app",
      "geo_point",
      "digital_signature",
    ],
  },
  "rh@servicospro.com": {
    id: "4",
    name: "Maria Santos - RH",
    email: "rh@servicospro.com",
    role: "hr",
    segment: "servicos",
    permissions: [
      "dashboard",
      "rh",
      "folha",
      "ponto",
      "recrutamento",
      "beneficios",
      "desempenho",
      "treinamentos",
      "comunicacao",
      "admin", // HR needs admin access for HR modules
      "relatorios",
      "usuarios_avancado",
      "gestao_chamados",
      "compliance",
      "backoffice",
    ],
  },
  "financeiro@servicospro.com": {
    id: "5",
    name: "Carlos Lima - Financeiro",
    email: "financeiro@servicospro.com",
    role: "financial",
    segment: "servicos",
    permissions: [
      "dashboard",
      "financeiro",
      "folha",
      "relatorios",
      "admin", // Financial needs admin access for financial reports
      "contratos",
      "compliance",
      "banking",
      "backoffice",
      "crm",
      "vendas",
      "fornecedores",
    ],
  },
  "prestador@servicospro.com": {
    id: "6",
    name: "Tech Solutions LTDA",
    email: "prestador@servicospro.com",
    role: "contractor",
    segment: "servicos",
    permissions: [
      "dashboard",
      "produtiv_erp",
      "contractor_hours",
      "ai_assistant",
      "ai_chat_contractor", // IA específica para prestadores
      "mobile_digital",
      "mobile_app",
      "geo_point",
      "digital_signature",
      "meu_cadastro_contractor",
      "solicitacoes_contractor",
      "chamados",
      "comunicacao",
      "contractor_invoicing",
      "contractor_approval",
    ],
    contractorInfo: {
      companyName: "Tech Solutions LTDA",
      consultantName: "Ana Costa",
      hourlyRate: 150,
      bankInfo: {
        bank: "Banco do Brasil",
        agency: "1234-5",
        account: "12345-6",
        cnpj: "12.345.678/0001-90",
      },
    },
  },
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = () => {
      if (typeof window === "undefined") {
        setIsLoading(false)
        return
      }

      const authCookie = document.cookie
        .split("; ")
        .find((row) => row.startsWith("auth-token="))
        ?.split("=")[1]

      if (authCookie === "authenticated") {
        // In a real app, you'd validate the token with your API
        // For demo, we'll set a default admin user
        setUser(mockUsers["admin@servicospro.com"])
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [])

  useEffect(() => {
    if (user) {
      applyUserTheme(user.role)
    } else {
      // Remove tema quando não há usuário logado
      if (typeof window !== "undefined") {
        const themeClasses = [
          "theme-admin",
          "theme-manager",
          "theme-employee",
          "theme-contractor",
          "theme-hr",
          "theme-financial",
        ]
        document.documentElement.classList.remove(...themeClasses)
      }
    }
  }, [user])

  const login = async (email: string, password: string) => {
    // Mock login - in real app this would call API
    const foundUser = mockUsers[email]
    if (foundUser && password === "demo123") {
      setUser(foundUser)
      if (typeof window !== "undefined") {
        document.cookie = "auth-token=authenticated; path=/; max-age=86400" // 24 hours
      }
    } else {
      throw new Error("Credenciais inválidas")
    }
  }

  const logout = () => {
    setUser(null)
    if (typeof window !== "undefined") {
      document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    }
  }

  const hasPermission = (permission: string) => {
    if (!user) return false
    if (user.permissions.includes("*")) return true
    return user.permissions.includes(permission)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, hasPermission, isLoading }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

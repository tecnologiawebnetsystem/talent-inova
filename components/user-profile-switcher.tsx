"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth, type UserRole } from "@/lib/auth-context"
import { Users, Shield, Settings } from "lucide-react"

const mockProfiles = [
  {
    email: "admin@talentinova.com",
    name: "Ricardo Mendes",
    role: "admin" as UserRole,
    description: "Administrador - Acesso completo",
  },
  {
    email: "gerente@talentinova.com",
    name: "Patrícia Oliveira",
    role: "manager" as UserRole,
    description: "Gerente - Gestão operacional",
  },
  {
    email: "supervisor@talentinova.com",
    name: "Marcos Souza",
    role: "supervisor" as UserRole,
    description: "Supervisor - Supervisão de equipes",
  },
  {
    email: "funcionario@talentinova.com",
    name: "João Silva",
    role: "employee" as UserRole,
    description: "Funcionário - Acesso básico",
  },
  {
    email: "rh@talentinova.com",
    name: "Maria Santos",
    role: "hr" as UserRole,
    description: "RH - Gestão de pessoas",
  },
  {
    email: "financeiro@talentinova.com",
    name: "Carlos Lima",
    role: "financial" as UserRole,
    description: "Financeiro - Gestão financeira",
  },
  {
    email: "prestador@talentinova.com",
    name: "Tech Solutions LTDA",
    role: "contractor" as UserRole,
    description: "Prestador PJ - Acesso restrito",
  },
  {
    email: "projetos@talentinova.com",
    name: "Roberto Gonçalves",
    role: "project_manager" as UserRole,
    description: "Gestão de Projetos - Acesso a projetos, CLTs e PJs",
  },
]

export function UserProfileSwitcher() {
  const { user, login } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const passwordMap: Record<string, string> = {
    "admin@talentinova.com": "admin123",
    "gerente@talentinova.com": "gerente123",
    "supervisor@talentinova.com": "supervisor123",
    "funcionario@talentinova.com": "func123",
    "rh@talentinova.com": "rh123",
    "financeiro@talentinova.com": "financeiro123",
    "prestador@talentinova.com": "prestador123",
  }

  const switchProfile = async (email: string) => {
    setIsLoading(true)
    try {
      const pwd = passwordMap[email] || "demo123"
      await login(email, pwd)
    } catch (error) {
      console.error("Erro ao trocar perfil:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getRoleIcon = (role: string) => {
    const icons: Record<string, typeof Shield> = {
      admin: Shield,
      manager: Users,
      supervisor: Users,
      employee: Settings,
      hr: Users,
      financial: Settings,
      contractor: Settings,
    }
    const Icon = icons[role] || Users
    return <Icon className="h-4 w-4" />
  }

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      admin: "destructive",
      manager: "default",
      supervisor: "default",
      employee: "secondary",
      hr: "default",
      financial: "secondary",
      contractor: "outline",
    }
    return colors[role] || "secondary"
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Demonstração de Perfis
        </CardTitle>
        <CardDescription>Clique para alternar entre diferentes níveis de acesso</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {mockProfiles.map((profile) => (
          <Button
            key={profile.email}
            variant={user?.email === profile.email ? "default" : "outline"}
            className="w-full justify-start h-auto p-4"
            onClick={() => switchProfile(profile.email)}
            disabled={isLoading}
          >
            <div className="flex items-center gap-3 w-full">
              <div className="flex-shrink-0">{getRoleIcon(profile.role)}</div>
              <div className="flex-1 text-left">
                <div className="font-medium">{profile.name}</div>
                <div className="text-xs text-muted-foreground">{profile.description}</div>
              </div>
              <Badge variant={getRoleColor(profile.role) as any} className="ml-2">
                {profile.role}
              </Badge>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}

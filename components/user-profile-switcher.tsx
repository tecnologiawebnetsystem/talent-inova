"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth, type UserRole } from "@/lib/auth-context"
import { Users, Shield, Settings } from "lucide-react"

const mockProfiles = [
  {
    email: "admin@servicospro.com",
    name: "Administrador",
    role: "admin" as UserRole,
    description: "Acesso completo ao sistema",
  },
  {
    email: "manager@servicospro.com",
    name: "Gerente",
    role: "manager" as UserRole,
    description: "Gestão operacional e relatórios",
  },
  {
    email: "employee@servicospro.com",
    name: "Funcionário",
    role: "employee" as UserRole,
    description: "Acesso básico e ponto eletrônico",
  },
]

export function UserProfileSwitcher() {
  const { user, login } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const switchProfile = async (email: string) => {
    setIsLoading(true)
    try {
      await login(email, "demo123")
    } catch (error) {
      console.error("Erro ao trocar perfil:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getRoleIcon = (role: string) => {
    const icons = {
      admin: Shield,
      manager: Users,
      employee: Settings,
    }
    const Icon = icons[role as keyof typeof icons] || Users
    return <Icon className="h-4 w-4" />
  }

  const getRoleColor = (role: string) => {
    const colors = {
      admin: "destructive",
      manager: "default",
      employee: "secondary",
    }
    return colors[role as keyof typeof colors] || "secondary"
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

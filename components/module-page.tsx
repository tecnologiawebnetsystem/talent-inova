"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Construction, Home, ArrowLeft, type LucideIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useAuth } from "@/lib/auth-context"
import { useEffect } from "react"

interface ModulePageProps {
  title: string
  description: string
  icon?: LucideIcon
  permission?: string
  status?: "active" | "development" | "planned"
  children?: React.ReactNode
}

export function ModulePage({
  title,
  description,
  icon: Icon,
  permission,
  status = "development",
  children,
}: ModulePageProps) {
  const router = useRouter()
  const { hasPermission, user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [isLoading, user, router])

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    )
  }

  if (permission && !hasPermission(permission) && !hasPermission("*")) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Card className="max-w-md w-full">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <Construction className="h-8 w-8 text-red-600" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Acesso Negado</h2>
              <p className="text-muted-foreground">
                Voce nao tem permissao para acessar o modulo <strong>{title}</strong>.
              </p>
              <p className="text-sm text-muted-foreground">
                Perfil atual: <Badge variant="outline">{user?.role}</Badge>
              </p>
              <div className="flex gap-3 justify-center">
                <Button onClick={() => router.back()} variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar
                </Button>
                <Button onClick={() => router.push("/dashboard")}>
                  <Home className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    )
  }

  if (status === "development" || status === "planned") {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{title}</h1>
              <p className="text-muted-foreground">{description}</p>
            </div>
            <Badge variant={status === "development" ? "default" : "secondary"}>
              {status === "development" ? "Em Desenvolvimento" : "Planejado"}
            </Badge>
          </div>

          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                {Icon ? <Icon className="h-10 w-10 text-blue-600" /> : <Construction className="h-10 w-10 text-blue-600" />}
              </div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Este modulo esta sendo desenvolvido e estara disponivel em breve.
              </p>
              <div className="flex gap-3 justify-center">
                <Button onClick={() => router.back()} variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar
                </Button>
                <Button onClick={() => router.push("/dashboard")}>
                  <Home className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    )
  }

  // Active page - render children
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
        </div>
        {children}
      </div>
    </DashboardLayout>
  )
}

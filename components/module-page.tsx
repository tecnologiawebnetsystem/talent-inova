"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Construction, Home, ArrowLeft, ShieldAlert, type LucideIcon } from "lucide-react"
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
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    )
  }

  if (permission && !hasPermission(permission) && !hasPermission("*")) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Card className="max-w-md w-full bg-card border-border">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
                <ShieldAlert className="h-8 w-8 text-destructive" />
              </div>
              <h2 className="text-xl font-bold font-heading text-foreground">Acesso Negado</h2>
              <p className="text-muted-foreground">
                Voce nao tem permissao para acessar o modulo <strong className="text-foreground">{title}</strong>.
              </p>
              <p className="text-sm text-muted-foreground">
                Perfil atual: <Badge variant="outline" className="border-border text-muted-foreground">{user?.role}</Badge>
              </p>
              <div className="flex gap-3 justify-center">
                <Button onClick={() => router.back()} variant="outline" className="border-border text-foreground hover:bg-muted">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar
                </Button>
                <Button onClick={() => router.push("/dashboard")} className="bg-primary text-primary-foreground hover:bg-primary/90">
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
              <h1 className="text-3xl font-bold font-heading text-foreground">{title}</h1>
              <p className="text-muted-foreground">{description}</p>
            </div>
            <Badge
              className={status === "development"
                ? "bg-accent/15 text-accent border-accent/30"
                : "bg-secondary/15 text-secondary-foreground border-secondary/30"
              }
            >
              {status === "development" ? "Em Desenvolvimento" : "Planejado"}
            </Badge>
          </div>

          <Card className="bg-card border-border">
            <CardHeader className="text-center">
              <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                {Icon ? <Icon className="h-10 w-10 text-primary" /> : <Construction className="h-10 w-10 text-primary" />}
              </div>
              <CardTitle className="font-heading text-foreground">{title}</CardTitle>
              <CardDescription className="text-muted-foreground">{description}</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Este modulo esta sendo desenvolvido e estara disponivel em breve.
              </p>
              <div className="flex gap-3 justify-center">
                <Button onClick={() => router.back()} variant="outline" className="border-border text-foreground hover:bg-muted">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Voltar
                </Button>
                <Button onClick={() => router.push("/dashboard")} className="bg-primary text-primary-foreground hover:bg-primary/90">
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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold font-heading text-foreground">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
        </div>
        {children}
      </div>
    </DashboardLayout>
  )
}

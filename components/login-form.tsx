"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, LogIn, AlertCircle } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import Link from "next/link"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      await login(email, password)

      // Set auth cookie for middleware
      document.cookie = "auth-token=authenticated; path=/; max-age=86400" // 24 hours

      // Redirect to dashboard
      router.push("/dashboard")
    } catch (error) {
      setError("Credenciais inválidas. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }

  const fillDemoCredentials = (role: "admin" | "manager" | "employee" | "contractor" | "hr" | "financial") => {
    const credentials = {
      admin: { email: "admin@servicospro.com", password: "demo123" },
      manager: { email: "manager@servicospro.com", password: "demo123" },
      employee: { email: "employee@servicospro.com", password: "demo123" },
      contractor: { email: "prestador@servicospro.com", password: "demo123" },
      hr: { email: "rh@servicospro.com", password: "demo123" },
      financial: { email: "financeiro@servicospro.com", password: "demo123" },
    }

    setEmail(credentials[role].email)
    setPassword(credentials[role].password)
  }

  return (
    <Card className="w-full">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Acesso ao Sistema</CardTitle>
        <CardDescription>Entre com suas credenciais para acessar o ERP</CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Entrando...
              </div>
            ) : (
              <>
                <LogIn className="w-4 h-4 mr-2" />
                Entrar no Sistema
              </>
            )}
          </Button>
        </form>

        <div className="mt-6">
          <div className="text-center">
            <Link href="/recuperar-senha" className="text-sm text-primary hover:underline">
              Esqueceu sua senha?
            </Link>
          </div>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-xs">👤</span>
              </div>
              <h3 className="font-medium text-sm">Demonstração de Perfis</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Clique para alternar entre diferentes níveis de acesso</p>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => fillDemoCredentials("admin")}
                className="w-full flex items-center justify-between p-3 rounded-md border bg-background hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                    <span className="text-xs">👑</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-sm">Administrador</div>
                    <div className="text-xs text-muted-foreground">Acesso completo ao sistema</div>
                  </div>
                </div>
                <span className="text-xs bg-red-500 text-white px-2 py-1 rounded">admin</span>
              </button>

              <button
                type="button"
                onClick={() => fillDemoCredentials("manager")}
                className="w-full flex items-center justify-between p-3 rounded-md border bg-background hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-xs">👨‍💼</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-sm">Gerente</div>
                    <div className="text-xs text-muted-foreground">Gestão operacional e relatórios</div>
                  </div>
                </div>
                <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded">manager</span>
              </button>

              <button
                type="button"
                onClick={() => fillDemoCredentials("employee")}
                className="w-full flex items-center justify-between p-3 rounded-md border bg-green-50 hover:bg-green-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-xs">👤</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-sm">Funcionário</div>
                    <div className="text-xs text-muted-foreground">Acesso e ponto eletrônico</div>
                  </div>
                </div>
                <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">employee</span>
              </button>

              <button
                type="button"
                onClick={() => fillDemoCredentials("contractor")}
                className="w-full flex items-center justify-between p-3 rounded-md border bg-orange-50 hover:bg-orange-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                    <span className="text-xs">🏢</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-sm">Prestador de Serviço</div>
                    <div className="text-xs text-muted-foreground">Controle de horas e faturamento</div>
                  </div>
                </div>
                <span className="text-xs bg-orange-500 text-white px-2 py-1 rounded">contractor</span>
              </button>

              <button
                type="button"
                onClick={() => fillDemoCredentials("hr")}
                className="w-full flex items-center justify-between p-3 rounded-md border bg-purple-50 hover:bg-purple-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                    <span className="text-xs">👥</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-sm">RH</div>
                    <div className="text-xs text-muted-foreground">Gestão de pessoas e benefícios</div>
                  </div>
                </div>
                <span className="text-xs bg-purple-500 text-white px-2 py-1 rounded">hr</span>
              </button>

              <button
                type="button"
                onClick={() => fillDemoCredentials("financial")}
                className="w-full flex items-center justify-between p-3 rounded-md border bg-emerald-50 hover:bg-emerald-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <span className="text-xs">💰</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-sm">Financeiro</div>
                    <div className="text-xs text-muted-foreground">Controle financeiro e pagamentos</div>
                  </div>
                </div>
                <span className="text-xs bg-emerald-500 text-white px-2 py-1 rounded">financial</span>
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, User, Settings, LogOut } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { NotificationCenter } from "@/components/notification-center"

export function DashboardHeader() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  const getRoleLabel = (role: string) => {
    const labels: Record<string, string> = {
      admin: "Administrador",
      manager: "Gerente",
      supervisor: "Supervisor",
      employee: "Funcionario",
      hr: "RH",
      financial: "Financeiro",
      contractor: "Prestador PJ",
      project_manager: "Gestao de Projetos",
    }
    return labels[role] || role
  }

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      admin: "#F26522",
      manager: "#4A4A4A",
      supervisor: "#FF8C4B",
      employee: "#F26522",
      hr: "#FF8C4B",
      financial: "#4A4A4A",
      contractor: "#F26522",
      project_manager: "#F26522",
    }
    return colors[role] || "#F26522"
  }

  const roleColor = getRoleColor(user?.role || "")

  return (
    <header className="h-14 border-b border-border bg-card px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Buscar no Talent Inova..."
            className="pl-10 h-9 bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <NotificationCenter />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full hover:bg-muted">
              <div
                className="h-9 w-9 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${roleColor}20` }}
              >
                <User className="h-4 w-4" style={{ color: roleColor }} />
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64 bg-card border-border" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-2 p-2">
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${roleColor}20` }}
                  >
                    <User className="h-5 w-5" style={{ color: roleColor }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-none text-foreground">{user?.name}</p>
                    <p className="text-xs leading-none text-muted-foreground mt-1">{user?.email}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ backgroundColor: `${roleColor}15`, color: roleColor }}
                      >
                        {getRoleLabel(user?.role || "")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem onClick={() => router.push("/perfil")} className="hover:bg-muted text-foreground">
              <User className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>Perfil</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/configuracoes")} className="hover:bg-muted text-foreground">
              <Settings className="mr-2 h-4 w-4 text-muted-foreground" />
              <span>Configuracoes</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem onClick={handleLogout} className="hover:bg-destructive/10 text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sair</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import {
  Menu,
  Home,
  Users,
  MessageSquare,
  BookOpen,
  Clock,
  BarChart3,
  DollarSign,
  FileText,
  Target,
  FolderOpen,
  Zap,
  PieChart,
  Settings,
  Bell,
  User,
  LogOut,
  X,
} from "lucide-react"

const navigationItems = [
  { name: "Dashboard", href: "/dashboard", icon: Home, permissions: ["dashboard"] },
  { name: "CRM", href: "/crm", icon: Users, permissions: ["crm"] },
  { name: "Financeiro", href: "/financeiro", icon: DollarSign, permissions: ["financeiro"] },
  { name: "Contratos", href: "/contratos", icon: FileText, permissions: ["contratos"] },
  { name: "Projetos", href: "/projetos", icon: FolderOpen, permissions: ["projetos"] },
  { name: "Desempenho", href: "/desempenho", icon: Target, permissions: ["desempenho"] },
  { name: "Portal Cliente", href: "/portal-cliente", icon: Users, permissions: ["portal_cliente"] },
  { name: "Comunicação", href: "/comunicacao", icon: MessageSquare, permissions: ["comunicacao"] },
  { name: "Treinamentos", href: "/treinamentos", icon: BookOpen, permissions: ["treinamentos"] },
  { name: "Ponto", href: "/ponto", icon: Clock, permissions: ["ponto_funcionario"] },
  { name: "Automação", href: "/automacao", icon: Zap, permissions: ["automacao"] },
  { name: "Analytics", href: "/analytics", icon: BarChart3, permissions: ["analytics"] },
  { name: "Integrações", href: "/integracoes", icon: PieChart, permissions: ["integracoes"] },
]

const employeeItems = [
  { name: "Dashboard", href: "/dashboard", icon: Home, permissions: ["dashboard"] },
  { name: "Meu Cadastro", href: "/meu-cadastro", icon: User, permissions: ["meu_cadastro"] },
  { name: "Holerite", href: "/holerite", icon: FileText, permissions: ["holerite"] },
  { name: "Ponto", href: "/ponto", icon: Clock, permissions: ["ponto_funcionario"] },
  { name: "Chamados", href: "/abrir-chamado", icon: Settings, permissions: ["chamados"] },
  { name: "Comunicação", href: "/comunicacao", icon: MessageSquare, permissions: ["comunicacao"] },
  { name: "Treinamentos", href: "/treinamentos", icon: BookOpen, permissions: ["treinamentos"] },
]

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState(3)
  const pathname = usePathname()
  const { user, logout, hasPermission } = useAuth()

  const menuItems = user?.role === "employee" ? employeeItems : navigationItems

  const filteredItems = menuItems.filter((item) => item.permissions.some((permission) => hasPermission(permission)))

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Request notification permission on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
  }, [])

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="p-4 border-b bg-emerald-600 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="font-bold text-lg">Talent Inova</h2>
                        <p className="text-emerald-100 text-sm">Sistema Inteligente</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-emerald-700 p-2"
                        onClick={() => setIsOpen(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* User Info */}
                  <div className="p-4 border-b bg-slate-50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-emerald-600" />
                      </div>
                      <div>
                        <div className="font-medium text-sm">{user?.name}</div>
                        <div className="text-xs text-muted-foreground capitalize">{user?.role}</div>
                      </div>
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex-1 overflow-y-auto py-2">
                    <nav className="space-y-1 px-2">
                      {filteredItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                              isActive
                                ? "bg-emerald-100 text-emerald-700"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                            {item.name}
                          </Link>
                        )
                      })}
                    </nav>
                  </div>

                  {/* Footer */}
                  <div className="p-4 border-t">
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={logout}
                    >
                      <LogOut className="h-4 w-4" />
                      Sair
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <div>
              <h1 className="font-bold text-lg text-slate-900">Talent Inova</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="relative p-2">
              <Bell className="h-5 w-5" />
              {notifications > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center"
                >
                  {notifications}
                </Badge>
              )}
            </Button>
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200">
        <div className="grid grid-cols-5 gap-1 p-2">
          {filteredItems.slice(0, 5).map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium truncate">{item.name}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}

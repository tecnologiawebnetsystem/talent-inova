"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  DollarSign,
  Target,
  Clock,
  TrendingUp,
  MessageSquare,
  Bell,
  ChevronRight,
  Plus,
  BarChart3,
} from "lucide-react"

export function MobileDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())

  // Update time every minute
  useState(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  })

  return (
    <div className="lg:hidden space-y-4 pb-20 pt-16">
      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button className="h-16 flex-col gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Clock className="h-5 w-5" />
              <span className="text-sm">Bater Ponto</span>
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
              <MessageSquare className="h-5 w-5" />
              <span className="text-sm">Chat</span>
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
              <Plus className="h-5 w-5" />
              <span className="text-sm">Novo Projeto</span>
            </Button>
            <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
              <BarChart3 className="h-5 w-5" />
              <span className="text-sm">Relatórios</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Current Time & Status */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-slate-900">
              {currentTime.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
            </div>
            <div className="text-sm text-muted-foreground">
              {currentTime.toLocaleDateString("pt-BR", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
            <Badge variant="default" className="mt-2">
              Trabalhando
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* KPIs Mobile */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium">Projetos</span>
            </div>
            <div className="text-2xl font-bold mt-1">8</div>
            <div className="text-xs text-muted-foreground">Ativos</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-medium">Metas</span>
            </div>
            <div className="text-2xl font-bold mt-1">87%</div>
            <div className="text-xs text-muted-foreground">Atingidas</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium">Receita</span>
            </div>
            <div className="text-2xl font-bold mt-1">R$ 847K</div>
            <div className="text-xs text-muted-foreground">Este mês</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-medium">Performance</span>
            </div>
            <div className="text-2xl font-bold mt-1">9.2</div>
            <div className="text-xs text-muted-foreground">Média</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Atividade Recente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { action: "Novo projeto criado", time: "2 min atrás", type: "success" },
              { action: "Reunião em 30 minutos", time: "Hoje 15:30", type: "warning" },
              { action: "Relatório aprovado", time: "1 hora atrás", type: "info" },
              { action: "Meta atingida", time: "2 horas atrás", type: "success" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                <div>
                  <div className="text-sm font-medium">{activity.action}</div>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Today's Goals */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Metas de Hoje</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { task: "Revisar propostas", progress: 75 },
              { task: "Reunião com cliente", progress: 100 },
              { task: "Atualizar relatório", progress: 50 },
            ].map((goal, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{goal.task}</span>
                  <span>{goal.progress}%</span>
                </div>
                <Progress value={goal.progress} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notificações
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { message: "Nova mensagem no chat da equipe", urgent: true },
              { message: "Relatório mensal disponível", urgent: false },
              { message: "Lembrete: Reunião em 1 hora", urgent: true },
            ].map((notification, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border ${
                  notification.urgent ? "bg-orange-50 border-orange-200" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="text-sm">{notification.message}</div>
                {notification.urgent && (
                  <Badge variant="destructive" className="mt-1 text-xs">
                    Urgente
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

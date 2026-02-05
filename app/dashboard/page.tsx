"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardStats } from "@/components/dashboard-stats"
import { RecentActivities } from "@/components/recent-activities"
import { QuickActions } from "@/components/quick-actions"
import { PerformanceCharts } from "@/components/performance-charts"
import { IAAssistant } from "@/components/ia-assistant"
import { ChatWidget } from "@/components/chat-widget"
import { AutomationWidget } from "@/components/automation-widget"
import { AnalyticsWidget } from "@/components/analytics-widget"
import { ProjectWidget } from "@/components/project-widget"
import { IntegrationsWidget } from "@/components/integrations-widget"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Clock,
  Calendar,
  FileText,
  BookOpen,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  User,
  Heart,
  Star,
  Folder,
  Cross as Progress,
  Zap,
  TrendingUp,
  ShieldAlert,
} from "lucide-react"

function EmployeeDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <AccessDeniedBanner />
        {/* Header do Funcionario */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold font-heading text-gradient">
              Meu Painel
            </h1>
            <p className="text-muted-foreground">Bem-vindo ao Talent Inova - Sua plataforma inteligente</p>
          </div>
          <Button
            variant="outline"
            className="gap-2 border-border text-foreground hover:bg-muted"
          >
            <User className="h-4 w-4 text-primary" />
            Meu Perfil
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="bg-card border-border hover:border-blue-600/30 transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Horas Trabalhadas</CardTitle>
              <div className="p-2 bg-blue-600/10 rounded-lg">
                <Clock className="h-4 w-4 text-blue-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-400">168h</div>
              <p className="text-xs text-muted-foreground">Este mes - Meta: 176h</p>
              <div className="w-full bg-muted rounded-full h-2 mt-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: "95%" }}
                ></div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card border-green-100 hover:shadow-tech transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-900">Férias Disponíveis</CardTitle>
              <div className="p-2 bg-green-100 rounded-lg">
                <Calendar className="h-4 w-4 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">22 dias</div>
              <p className="text-xs text-muted-foreground">Período 2024/2025</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-purple-100 hover:shadow-tech transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-900">Benefícios</CardTitle>
              <div className="p-2 bg-purple-100 rounded-lg">
                <Heart className="h-4 w-4 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">R$ 1.130</div>
              <p className="text-xs text-muted-foreground">Valor mensal</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-orange-100 hover:shadow-tech transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-900">Treinamentos</CardTitle>
              <div className="p-2 bg-orange-100 rounded-lg">
                <BookOpen className="h-4 w-4 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">3</div>
              <p className="text-xs text-muted-foreground">Pendentes</p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-yellow-100 hover:shadow-tech transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-yellow-900">Avaliação</CardTitle>
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Star className="h-4 w-4 text-yellow-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-800">4.8</div>
              <p className="text-xs text-muted-foreground">Última avaliação</p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-card border-blue-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <Zap className="h-5 w-5 text-blue-600" />
              Ações Rápidas
            </CardTitle>
            <CardDescription>Acesse rapidamente as funcionalidades mais utilizadas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:from-blue-100 hover:to-blue-200 hover:shadow-tech transition-all duration-300"
                onClick={() => (window.location.href = "/ponto")}
              >
                <Clock className="h-6 w-6 text-blue-600" />
                <span className="text-sm text-blue-800">Registrar Ponto</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:from-green-100 hover:to-green-200 hover:shadow-tech transition-all duration-300"
                onClick={() => (window.location.href = "/holerite")}
              >
                <FileText className="h-6 w-6 text-green-600" />
                <span className="text-sm text-green-800">Ver Holerite</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:from-purple-100 hover:to-purple-200 hover:shadow-tech transition-all duration-300"
                onClick={() => (window.location.href = "/solicitacoes")}
              >
                <Calendar className="h-6 w-6 text-purple-600" />
                <span className="text-sm text-purple-800">Solicitar Férias</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:from-orange-100 hover:to-orange-200 hover:shadow-tech transition-all duration-300"
                onClick={() => (window.location.href = "/abrir-chamado")}
              >
                <MessageSquare className="h-6 w-6 text-orange-600" />
                <span className="text-sm text-orange-800">Abrir Chamado</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200 hover:from-pink-100 hover:to-pink-200 hover:shadow-tech transition-all duration-300"
                onClick={() => (window.location.href = "/beneficios")}
              >
                <Heart className="h-6 w-6 text-pink-600" />
                <span className="text-sm text-pink-800">Meus Benefícios</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200 hover:from-indigo-100 hover:to-indigo-200 hover:shadow-tech transition-all duration-300"
                onClick={() => (window.location.href = "/meus-documentos")}
              >
                <Folder className="h-6 w-6 text-indigo-600" />
                <span className="text-sm text-indigo-800">Documentos</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Meu Progresso</CardTitle>
              <CardDescription>Acompanhe seu desenvolvimento</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Meta de Horas</span>
                  <span>95%</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Treinamentos</span>
                  <span>70%</span>
                </div>
                <Progress value={70} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Objetivos</span>
                  <span>85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Minhas Tarefas</CardTitle>
              <CardDescription>Tarefas atribuídas a você</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <div>
                    <p className="font-medium">Relatório Mensal</p>
                    <p className="text-sm text-muted-foreground">Vence em 2 dias</p>
                  </div>
                </div>
                <Badge variant="secondary">Em Progresso</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-4 w-4 text-orange-500" />
                  <div>
                    <p className="font-medium">Treinamento de Segurança</p>
                    <p className="text-sm text-muted-foreground">Vence hoje</p>
                  </div>
                </div>
                <Badge variant="destructive">Urgente</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <div>
                    <p className="font-medium">Avaliação 360°</p>
                    <p className="text-sm text-muted-foreground">Vence em 1 semana</p>
                  </div>
                </div>
                <Badge variant="outline">Pendente</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Comunicados</CardTitle>
              <CardDescription>Últimas notícias da empresa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    Novo
                  </Badge>
                  <span className="text-xs text-muted-foreground">Há 2 horas</span>
                </div>
                <p className="font-medium">Nova Política de Home Office</p>
                <p className="text-sm text-muted-foreground">Confira as novas diretrizes para trabalho remoto</p>
              </div>
              <div className="p-3 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Evento</Badge>
                  <span className="text-xs text-muted-foreground">Há 1 dia</span>
                </div>
                <p className="font-medium">Evento de Confraternização</p>
                <p className="text-sm text-muted-foreground">Inscrições abertas até 15/12</p>
              </div>
              <div className="p-3 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Benefício</Badge>
                  <span className="text-xs text-muted-foreground">Há 3 dias</span>
                </div>
                <p className="font-medium">Novo Convênio Farmácia</p>
                <p className="text-sm text-muted-foreground">15% de desconto em medicamentos</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Próximos Eventos</CardTitle>
              <CardDescription>Agenda da empresa e eventos importantes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 p-3 border rounded-lg">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Reunião de Equipe</p>
                  <p className="text-sm text-muted-foreground">Amanhã às 14:00</p>
                </div>
                <Button size="sm" variant="outline">
                  Participar
                </Button>
              </div>
              <div className="flex items-center gap-4 p-3 border rounded-lg">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Treinamento de Segurança</p>
                  <p className="text-sm text-muted-foreground">15/12 às 09:00</p>
                </div>
                <Button size="sm" variant="outline">
                  Inscrever-se
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Lembretes Importantes</CardTitle>
              <CardDescription>Não esqueça dessas ações</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 p-3 border rounded-lg border-orange-200 bg-orange-50">
                <AlertCircle className="h-5 w-5 text-orange-600" />
                <div className="flex-1">
                  <p className="font-medium">Atualizar Dados Pessoais</p>
                  <p className="text-sm text-muted-foreground">Pendente há 15 dias</p>
                </div>
                <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                  Atualizar
                </Button>
              </div>
              <div className="flex items-center gap-4 p-3 border rounded-lg border-blue-200 bg-blue-50">
                <Clock className="h-5 w-5 text-blue-600" />
                <div className="flex-1">
                  <p className="font-medium">Justificar Ponto</p>
                  <p className="text-sm text-muted-foreground">Dia 08/12 - Entrada</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Justificar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Widget para funcionários */}
        <ChatWidget />
      </div>
    </DashboardLayout>
  )
}

function AccessDeniedBanner() {
  const [info, setInfo] = useState<{ denied: boolean; route: string | null }>({ denied: false, route: null })

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const denied = params.get("access_denied")
    const route = params.get("route")
    if (denied) {
      setInfo({ denied: true, route })
    }
  }, [])

  if (!info.denied) return null

  return (
    <Alert variant="destructive" className="mb-6">
      <ShieldAlert className="h-4 w-4" />
      <AlertTitle>Acesso Negado</AlertTitle>
      <AlertDescription>
        Voce nao tem permissao para acessar a rota <strong>{info.route}</strong>. Contate o administrador se precisar de acesso.
      </AlertDescription>
    </Alert>
  )
}

function ContractorDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <AccessDeniedBanner />
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold font-heading text-gradient">
              Portal do Prestador
            </h1>
            <p className="text-muted-foreground">Gerencie suas atividades e faturamento</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card border-border hover:border-orange-600/30 transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Horas Registradas</CardTitle>
              <div className="p-2 bg-orange-600/10 rounded-lg">
                <Clock className="h-4 w-4 text-orange-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-400">120h</div>
              <p className="text-xs text-muted-foreground">Este mes</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-emerald-600/30 transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Faturamento</CardTitle>
              <div className="p-2 bg-emerald-600/10 rounded-lg">
                <FileText className="h-4 w-4 text-emerald-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-400">R$ 18.000</div>
              <p className="text-xs text-muted-foreground">Previsto este mes</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-blue-600/30 transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Chamados</CardTitle>
              <div className="p-2 bg-blue-600/10 rounded-lg">
                <MessageSquare className="h-4 w-4 text-blue-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-400">2</div>
              <p className="text-xs text-muted-foreground">Abertos</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-violet-600/30 transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Contrato</CardTitle>
              <div className="p-2 bg-violet-600/10 rounded-lg">
                <Calendar className="h-4 w-4 text-violet-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-violet-400">Ativo</div>
              <p className="text-xs text-muted-foreground">Vence em 120 dias</p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground font-heading">Acoes Rapidas</CardTitle>
            <CardDescription className="text-muted-foreground">Funcionalidades do portal PJ</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-orange-600/5 border-orange-600/20 hover:bg-orange-600/10 text-foreground"
                onClick={() => (window.location.href = "/produtiv-erp")}
              >
                <Clock className="h-6 w-6 text-orange-400" />
                <span className="text-sm text-orange-400">Registrar Horas</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-emerald-600/5 border-emerald-600/20 hover:bg-emerald-600/10 text-foreground"
                onClick={() => (window.location.href = "/solicitacoes")}
              >
                <FileText className="h-6 w-6 text-emerald-400" />
                <span className="text-sm text-emerald-400">Solicitacoes</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-blue-600/5 border-blue-600/20 hover:bg-blue-600/10 text-foreground"
                onClick={() => (window.location.href = "/abrir-chamado")}
              >
                <MessageSquare className="h-6 w-6 text-blue-400" />
                <span className="text-sm text-blue-400">Abrir Chamado</span>
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col gap-2 bg-violet-600/5 border-violet-600/20 hover:bg-violet-600/10 text-foreground"
                onClick={() => (window.location.href = "/meus-documentos")}
              >
                <Folder className="h-6 w-6 text-violet-400" />
                <span className="text-sm text-violet-400">Documentos</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <ChatWidget />
      </div>
    </DashboardLayout>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()

  if (user?.role === "employee") {
    return <EmployeeDashboard />
  }

  if (user?.role === "contractor") {
    return <ContractorDashboard />
  }

  // Dashboard padrao para admin, manager, supervisor, hr, financial
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <AccessDeniedBanner />
        {/* Dashboard Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Dashboard Executivo
            </h1>
            <p className="text-muted-foreground">Visão inteligente do seu negócio com Talent Inova</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <TrendingUp className="h-3 w-3 mr-1" />
              IA Ativa
            </Badge>
          </div>
        </div>

        {/* Stats Cards */}
        <DashboardStats />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Charts - Takes 2 columns */}
          <div className="lg:col-span-2">
            <PerformanceCharts />
          </div>

          {/* Quick Actions - Takes 1 column */}
          <div>
            <QuickActions />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* IA Assistant - Takes 2 columns */}
          <div className="lg:col-span-2">
            <IAAssistant />
          </div>

          {/* Project Widget - Takes 1 column */}
          <div>
            <ProjectWidget />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnalyticsWidget />
          <AutomationWidget />
        </div>

        {/* Integrations Widget */}
        <IntegrationsWidget />

        {/* Recent Activities */}
        <RecentActivities />

        <ChatWidget />
      </div>
    </DashboardLayout>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  Building2,
  Target,
  Activity,
  Award,
  AlertCircle,
  FileText,
  Timer,
  Zap,
} from "lucide-react"

interface DashboardStats {
  totalChamados: number
  abertos: number
  emAndamento: number
  resolvidos: number
  atrasados: number
  slaGeral: number
  tempoMedioResposta: string
  satisfacaoMedia: number
  crescimentoMensal: number
}

interface DepartmentPerformance {
  departamento: string
  total: number
  resolvidos: number
  sla: number
  tempoMedio: string
  satisfacao: number
}

export default function DashboardChamadosPage() {
  const { user } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState("30d")
  const [selectedDepartment, setSelectedDepartment] = useState("todos")

  const dashboardStats: DashboardStats = {
    totalChamados: 1247,
    abertos: 89,
    emAndamento: 156,
    resolvidos: 1002,
    atrasados: 23,
    slaGeral: 87.5,
    tempoMedioResposta: "4h 32min",
    satisfacaoMedia: 4.6,
    crescimentoMensal: 12.5,
  }

  const departmentPerformance: DepartmentPerformance[] = [
    {
      departamento: "TI",
      total: 456,
      resolvidos: 398,
      sla: 89.2,
      tempoMedio: "3h 45min",
      satisfacao: 4.7,
    },
    {
      departamento: "RH",
      total: 234,
      resolvidos: 218,
      sla: 93.1,
      tempoMedio: "2h 15min",
      satisfacao: 4.8,
    },
    {
      departamento: "Financeiro",
      total: 189,
      resolvidos: 165,
      sla: 87.3,
      tempoMedio: "1h 30min",
      satisfacao: 4.5,
    },
    {
      departamento: "Comercial",
      total: 298,
      resolvidos: 251,
      sla: 84.2,
      tempoMedio: "5h 20min",
      satisfacao: 4.4,
    },
    {
      departamento: "Operacional",
      total: 70,
      resolvidos: 62,
      sla: 88.6,
      tempoMedio: "2h 45min",
      satisfacao: 4.6,
    },
  ]

  const monthlyTrend = [
    { mes: "Jul", chamados: 98, resolvidos: 89, sla: 85.2 },
    { mes: "Ago", chamados: 112, resolvidos: 105, sla: 87.1 },
    { mes: "Set", chamados: 125, resolvidos: 118, sla: 88.3 },
    { mes: "Out", chamados: 134, resolvidos: 127, sla: 89.1 },
    { mes: "Nov", chamados: 145, resolvidos: 138, sla: 87.8 },
    { mes: "Dez", chamados: 156, resolvidos: 148, sla: 87.5 },
  ]

  const categoryDistribution = [
    { name: "Sistema/Técnico", value: 35, color: "#3B82F6" },
    { name: "Solicitações", value: 28, color: "#10B981" },
    { name: "Erros/Bugs", value: 20, color: "#F59E0B" },
    { name: "Dúvidas", value: 12, color: "#8B5CF6" },
    { name: "Melhorias", value: 5, color: "#EF4444" },
  ]

  const priorityDistribution = [
    { name: "Baixa", value: 40, color: "#10B981" },
    { name: "Média", value: 35, color: "#F59E0B" },
    { name: "Alta", value: 20, color: "#EF4444" },
    { name: "Crítica", value: 5, color: "#DC2626" },
  ]

  const responseTimeData = [
    { hora: "08:00", tempo: 2.5 },
    { hora: "10:00", tempo: 3.2 },
    { hora: "12:00", tempo: 4.8 },
    { hora: "14:00", tempo: 5.1 },
    { hora: "16:00", tempo: 4.2 },
    { hora: "18:00", tempo: 3.8 },
  ]

  const topIssues = [
    { issue: "Sistema de ponto não funciona", count: 45, trend: "up" },
    { issue: "Erro no sistema de relatórios", count: 38, trend: "down" },
    { issue: "Lentidão no sistema", count: 32, trend: "up" },
    { issue: "Problemas de acesso", count: 28, trend: "stable" },
    { issue: "Solicitação de usuário", count: 24, trend: "down" },
  ]

  const recentAlerts = [
    {
      id: "1",
      message: "SLA do departamento Comercial abaixo de 85%",
      type: "warning",
      timestamp: "2024-01-15 14:30",
    },
    {
      id: "2",
      message: "23 chamados em atraso precisam de atenção",
      type: "error",
      timestamp: "2024-01-15 13:45",
    },
    {
      id: "3",
      message: "Pico de chamados detectado no último hora",
      type: "info",
      timestamp: "2024-01-15 13:15",
    },
  ]

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "error":
        return <AlertTriangle className="w-4 h-4 text-red-600" />
      case "warning":
        return <AlertCircle className="w-4 h-4 text-yellow-600" />
      default:
        return <Activity className="w-4 h-4 text-blue-600" />
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case "error":
        return "border-l-red-500 bg-red-50"
      case "warning":
        return "border-l-yellow-500 bg-yellow-50"
      default:
        return "border-l-blue-500 bg-blue-50"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-3 h-3 text-red-500" />
      case "down":
        return <TrendingDown className="w-3 h-3 text-green-500" />
      default:
        return <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard de Chamados</h1>
          <p className="text-muted-foreground">Visão executiva completa do sistema de chamados</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 dias</SelectItem>
              <SelectItem value="30d">30 dias</SelectItem>
              <SelectItem value="90d">90 dias</SelectItem>
              <SelectItem value="1y">1 ano</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos Departamentos</SelectItem>
              <SelectItem value="ti">TI</SelectItem>
              <SelectItem value="rh">RH</SelectItem>
              <SelectItem value="financeiro">Financeiro</SelectItem>
              <SelectItem value="comercial">Comercial</SelectItem>
              <SelectItem value="operacional">Operacional</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
        <Card className="col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{dashboardStats.totalChamados.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{dashboardStats.abertos}</p>
                <p className="text-xs text-muted-foreground">Abertos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">{dashboardStats.emAndamento}</p>
                <p className="text-xs text-muted-foreground">Em Andamento</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{dashboardStats.resolvidos}</p>
                <p className="text-xs text-muted-foreground">Resolvidos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <div>
                <p className="text-2xl font-bold">{dashboardStats.atrasados}</p>
                <p className="text-xs text-muted-foreground">Atrasados</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-emerald-600" />
              <div>
                <p className="text-2xl font-bold">{dashboardStats.slaGeral}%</p>
                <p className="text-xs text-muted-foreground">SLA Geral</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-lg font-bold">{dashboardStats.tempoMedioResposta}</p>
                <p className="text-xs text-muted-foreground">Tempo Médio</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{dashboardStats.satisfacaoMedia}</p>
                <p className="text-xs text-muted-foreground">Satisfação</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="departments">Departamentos</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="trends">Tendências</TabsTrigger>
          <TabsTrigger value="alerts">Alertas</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Distribuição por Categoria</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribuição por Prioridade</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={priorityDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {priorityDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Principais Problemas</CardTitle>
              <CardDescription>Issues mais reportados nos últimos 30 dias</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topIssues.map((issue, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                      <span className="font-medium">{issue.issue}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">{issue.count} ocorrências</Badge>
                      {getTrendIcon(issue.trend)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance por Departamento</CardTitle>
              <CardDescription>Métricas de performance e SLA por departamento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentPerformance.map((dept) => (
                  <div key={dept.departamento} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-emerald-600" />
                        <h4 className="font-medium">{dept.departamento}</h4>
                      </div>
                      <Badge variant={dept.sla >= 90 ? "default" : dept.sla >= 80 ? "secondary" : "destructive"}>
                        SLA: {dept.sla}%
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Total</p>
                        <p className="text-lg font-bold">{dept.total}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Resolvidos</p>
                        <p className="text-lg font-bold">{dept.resolvidos}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Tempo Médio</p>
                        <p className="text-lg font-bold">{dept.tempoMedio}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Satisfação</p>
                        <p className="text-lg font-bold">{dept.satisfacao}/5</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Taxa de Resolução</span>
                        <span>{((dept.resolvidos / dept.total) * 100).toFixed(1)}%</span>
                      </div>
                      <Progress value={(dept.resolvidos / dept.total) * 100} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Chamados por Departamento</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={departmentPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="departamento" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="total" fill="#3B82F6" name="Total" />
                    <Bar dataKey="resolvidos" fill="#10B981" name="Resolvidos" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tempo de Resposta por Hora</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={responseTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hora" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="tempo" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tendência Mensal</CardTitle>
              <CardDescription>Evolução de chamados e SLA nos últimos 6 meses</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Bar yAxisId="left" dataKey="chamados" fill="#3B82F6" name="Chamados" />
                  <Bar yAxisId="left" dataKey="resolvidos" fill="#10B981" name="Resolvidos" />
                  <Line yAxisId="right" type="monotone" dataKey="sla" stroke="#EF4444" name="SLA %" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium">Crescimento Mensal</span>
                </div>
                <p className="text-2xl font-bold text-green-600">+{dashboardStats.crescimentoMensal}%</p>
                <p className="text-xs text-muted-foreground">vs mês anterior</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium">Eficiência</span>
                </div>
                <p className="text-2xl font-bold text-blue-600">94.2%</p>
                <p className="text-xs text-muted-foreground">taxa de resolução</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium">Equipe Ativa</span>
                </div>
                <p className="text-2xl font-bold text-purple-600">24</p>
                <p className="text-xs text-muted-foreground">agentes online</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Alertas Críticos
              </CardTitle>
              <CardDescription>Situações que requerem atenção imediata</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className={`border-l-4 rounded-lg p-4 ${getAlertColor(alert.type)}`}>
                    <div className="flex items-start gap-3">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <p className="font-medium">{alert.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(alert.timestamp).toLocaleString("pt-BR")}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Resolver
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Chamados Críticos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg border-red-200 bg-red-50">
                    <div>
                      <p className="font-medium text-red-800">#TI-089 - Sistema fora do ar</p>
                      <p className="text-sm text-red-600">SLA vencido há 2 horas</p>
                    </div>
                    <Badge variant="destructive">Crítico</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg border-red-200 bg-red-50">
                    <div>
                      <p className="font-medium text-red-800">#FIN-045 - Erro no pagamento</p>
                      <p className="text-sm text-red-600">SLA vence em 30min</p>
                    </div>
                    <Badge variant="destructive">Crítico</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>SLA em Risco</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {departmentPerformance
                    .filter((dept) => dept.sla < 90)
                    .map((dept) => (
                      <div key={dept.departamento} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{dept.departamento}</p>
                          <p className="text-sm text-muted-foreground">{dept.total} chamados ativos</p>
                        </div>
                        <Badge variant={dept.sla < 80 ? "destructive" : "secondary"}>{dept.sla}%</Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

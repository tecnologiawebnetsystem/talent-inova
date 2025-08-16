"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  Users,
  Target,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  BarChart3,
  Settings,
  Download,
  RefreshCw,
  Eye,
  Calendar,
  Award,
  Zap,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function DashboardGerencialPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedDepartment, setSelectedDepartment] = useState("minha-equipe")
  const [timeRange, setTimeRange] = useState("30d")
  const [showAlerts, setShowAlerts] = useState(true)

  // Mock data for team performance
  const teamKPIs = [
    {
      title: "Produtividade da Equipe",
      value: "87%",
      change: "+5.2%",
      trend: "up",
      icon: Target,
      color: "text-green-600",
      bgColor: "bg-green-100",
      target: 85,
      current: 87,
    },
    {
      title: "Funcionários Ativos",
      value: "23/25",
      change: "92%",
      trend: "up",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      target: 25,
      current: 23,
    },
    {
      title: "Metas Atingidas",
      value: "18/20",
      change: "+2 vs mês anterior",
      trend: "up",
      icon: Award,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      target: 20,
      current: 18,
    },
    {
      title: "Orçamento Utilizado",
      value: "R$ 45.2K",
      change: "75% do limite",
      trend: "neutral",
      icon: DollarSign,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      target: 60000,
      current: 45200,
    },
  ]

  const teamPerformanceData = [
    { name: "João Silva", productivity: 92, goals: 8, satisfaction: 4.8, department: "TI" },
    { name: "Maria Santos", productivity: 88, goals: 7, satisfaction: 4.6, department: "TI" },
    { name: "Pedro Costa", productivity: 85, goals: 6, satisfaction: 4.2, department: "TI" },
    { name: "Ana Lima", productivity: 94, goals: 9, satisfaction: 4.9, department: "TI" },
    { name: "Carlos Souza", productivity: 78, goals: 5, satisfaction: 4.0, department: "TI" },
  ]

  const weeklyProgressData = [
    { day: "Seg", completed: 85, planned: 100, efficiency: 85 },
    { day: "Ter", completed: 92, planned: 100, efficiency: 92 },
    { day: "Qua", completed: 78, planned: 90, efficiency: 87 },
    { day: "Qui", completed: 95, planned: 100, efficiency: 95 },
    { day: "Sex", completed: 88, planned: 95, efficiency: 93 },
    { day: "Sab", completed: 45, planned: 50, efficiency: 90 },
    { day: "Dom", completed: 20, planned: 25, efficiency: 80 },
  ]

  const departmentComparisonData = [
    { department: "Minha Equipe", performance: 87, budget: 75, satisfaction: 4.6 },
    { department: "TI Geral", performance: 82, budget: 68, satisfaction: 4.3 },
    { department: "RH", performance: 89, budget: 72, satisfaction: 4.7 },
    { department: "Comercial", performance: 91, budget: 85, satisfaction: 4.5 },
    { department: "Financeiro", performance: 85, budget: 65, satisfaction: 4.4 },
  ]

  const criticalAlerts = [
    {
      type: "urgent",
      title: "Meta de Vendas em Risco",
      description: "Equipe está 15% abaixo da meta mensal",
      time: "2 horas atrás",
      action: "Revisar estratégia",
    },
    {
      type: "warning",
      title: "Orçamento Próximo do Limite",
      description: "75% do orçamento mensal já utilizado",
      time: "4 horas atrás",
      action: "Controlar gastos",
    },
    {
      type: "info",
      title: "Funcionário Destaque",
      description: "Ana Lima superou todas as metas este mês",
      time: "1 dia atrás",
      action: "Reconhecer performance",
    },
  ]

  const getAlertColor = (type: string) => {
    switch (type) {
      case "urgent":
        return "border-red-200 bg-red-50"
      case "warning":
        return "border-yellow-200 bg-yellow-50"
      case "info":
        return "border-blue-200 bg-blue-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "urgent":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "warning":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "info":
        return <CheckCircle className="h-4 w-4 text-blue-600" />
      default:
        return <Eye className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard Gerencial</h1>
            <p className="text-muted-foreground">Visão completa da performance da sua equipe</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="minha-equipe">Minha Equipe</SelectItem>
                <SelectItem value="ti-geral">TI Geral</SelectItem>
                <SelectItem value="todos">Todos Departamentos</SelectItem>
              </SelectContent>
            </Select>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">7 dias</SelectItem>
                <SelectItem value="30d">30 dias</SelectItem>
                <SelectItem value="90d">90 dias</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
            <Button>
              <RefreshCw className="h-4 w-4 mr-2" />
              Atualizar
            </Button>
          </div>
        </div>

        {/* Critical Alerts */}
        {showAlerts && criticalAlerts.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Alertas Críticos</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowAlerts(false)}>
                Ocultar
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {criticalAlerts.map((alert, idx) => (
                <Card key={idx} className={`border ${getAlertColor(alert.type)}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="p-1">{getAlertIcon(alert.type)}</div>
                      <div className="flex-1 space-y-1">
                        <h4 className="font-medium text-sm">{alert.title}</h4>
                        <p className="text-xs text-muted-foreground">{alert.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{alert.time}</span>
                          <Button size="sm" variant="outline" className="h-6 text-xs bg-transparent">
                            {alert.action}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {teamKPIs.map((kpi, idx) => {
            const IconComponent = kpi.icon
            const percentage = (kpi.current / kpi.target) * 100
            return (
              <Card key={idx}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                      <IconComponent className={`h-5 w-5 ${kpi.color}`} />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {Math.round(percentage)}%
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{kpi.title}</p>
                    <p className="text-2xl font-bold">{kpi.value}</p>
                    <div className="flex items-center gap-2">
                      {kpi.trend === "up" ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : kpi.trend === "down" ? (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      ) : (
                        <Zap className="h-4 w-4 text-gray-600" />
                      )}
                      <span className="text-sm text-muted-foreground">{kpi.change}</span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="team">Equipe</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="comparison">Comparação</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Progresso Semanal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={weeklyProgressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="completed" fill="#059669" name="Concluído" />
                      <Bar dataKey="planned" fill="#e5e7eb" name="Planejado" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Team Efficiency */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Eficiência da Equipe
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={weeklyProgressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="efficiency" stroke="#059669" strokeWidth={3} name="Eficiência %" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button className="h-20 flex-col gap-2">
                    <Calendar className="h-6 w-6" />
                    <span className="text-sm">Agendar 1:1</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                    <Award className="h-6 w-6" />
                    <span className="text-sm">Definir Metas</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                    <Users className="h-6 w-6" />
                    <span className="text-sm">Avaliar Equipe</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                    <BarChart3 className="h-6 w-6" />
                    <span className="text-sm">Relatório</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Performance Individual da Equipe
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamPerformanceData.map((member, idx) => (
                    <div key={idx} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium">
                              {member.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-medium">{member.name}</h4>
                            <p className="text-sm text-muted-foreground">{member.department}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Badge variant="outline">{member.goals} metas</Badge>
                          <Badge variant={member.productivity >= 90 ? "default" : "secondary"}>
                            {member.productivity}% produtividade
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Produtividade</p>
                          <Progress value={member.productivity} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">{member.productivity}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Metas Atingidas</p>
                          <Progress value={(member.goals / 10) * 100} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">{member.goals}/10</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Satisfação</p>
                          <Progress value={(member.satisfaction / 5) * 100} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">{member.satisfaction}/5.0</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Distribuição de Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Excelente (90-100%)", value: 2, color: "#059669" },
                          { name: "Bom (80-89%)", value: 2, color: "#10b981" },
                          { name: "Regular (70-79%)", value: 1, color: "#f59e0b" },
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {[{ color: "#059669" }, { color: "#10b981" }, { color: "#f59e0b" }].map((entry, index) => (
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
                  <CardTitle>Tendência de Metas</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={weeklyProgressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="efficiency" stroke="#059669" fill="#059669" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Comparação entre Departamentos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={departmentComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="department" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="performance" fill="#059669" name="Performance %" />
                    <Bar dataKey="budget" fill="#10b981" name="Orçamento %" />
                    <Bar dataKey="satisfaction" fill="#4b5563" name="Satisfação (x20)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configurações do Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="alerts">Mostrar alertas críticos</Label>
                    <Switch id="alerts" checked={showAlerts} onCheckedChange={setShowAlerts} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoRefresh">Atualização automática</Label>
                    <Switch id="autoRefresh" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notifications">Notificações push</Label>
                    <Switch id="notifications" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="darkMode">Modo escuro</Label>
                    <Switch id="darkMode" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Widgets Visíveis</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      "KPIs da Equipe",
                      "Progresso Semanal",
                      "Performance Individual",
                      "Alertas Críticos",
                      "Comparação Departamental",
                      "Ações Rápidas",
                    ].map((widget) => (
                      <div key={widget} className="flex items-center justify-between">
                        <Label className="text-sm">{widget}</Label>
                        <Switch defaultChecked />
                      </div>
                    ))}
                  </div>
                </div>

                <Button>Salvar Configurações</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { useAuth } from "@/lib/auth-context"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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
  Settings,
  Download,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Target,
  Building2,
  Zap,
  AlertTriangle,
  BarChart3,
  PieChartIcon,
  Award,
  Eye,
  Move,
} from "lucide-react"

interface CustomKPI {
  id: string
  title: string
  value: string
  change: string
  trend: "up" | "down"
  icon: any
  color: string
  bgColor: string
  enabled: boolean
  position: number
}

interface DashboardWidget {
  id: string
  title: string
  type: "chart" | "kpi" | "table" | "metric"
  size: "small" | "medium" | "large"
  enabled: boolean
  position: number
  data?: any
}

export default function DashboardExecutivoPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("dashboard")
  const [timeRange, setTimeRange] = useState("30d")
  const [department, setDepartment] = useState("todos")
  const [comparison, setComparison] = useState("mes-anterior")
  const [isCustomizing, setIsCustomizing] = useState(false)

  // Customizable KPIs
  const [customKPIs, setCustomKPIs] = useState<CustomKPI[]>([
    {
      id: "receita",
      title: "Receita Total",
      value: "R$ 2.847.000",
      change: "+18.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
      enabled: true,
      position: 1,
    },
    {
      id: "clientes",
      title: "Clientes Ativos",
      value: "1.247",
      change: "+12.3%",
      trend: "up",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      enabled: true,
      position: 2,
    },
    {
      id: "projetos",
      title: "Projetos Ativos",
      value: "89",
      change: "+5.7%",
      trend: "up",
      icon: Target,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      enabled: true,
      position: 3,
    },
    {
      id: "funcionarios",
      title: "Funcionários",
      value: "156",
      change: "+2.1%",
      trend: "up",
      icon: Building2,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      enabled: true,
      position: 4,
    },
    {
      id: "eficiencia",
      title: "Eficiência Geral",
      value: "94.2%",
      change: "+3.8%",
      trend: "up",
      icon: Zap,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      enabled: true,
      position: 5,
    },
    {
      id: "satisfacao",
      title: "Satisfação Cliente",
      value: "4.8/5",
      change: "+0.3",
      trend: "up",
      icon: Award,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      enabled: true,
      position: 6,
    },
  ])

  // Dashboard widgets
  const [widgets, setWidgets] = useState<DashboardWidget[]>([
    {
      id: "receita-mensal",
      title: "Receita Mensal",
      type: "chart",
      size: "large",
      enabled: true,
      position: 1,
    },
    {
      id: "departamentos",
      title: "Performance Departamentos",
      type: "chart",
      size: "medium",
      enabled: true,
      position: 2,
    },
    {
      id: "projetos-status",
      title: "Status dos Projetos",
      type: "chart",
      size: "medium",
      enabled: true,
      position: 3,
    },
    {
      id: "alertas-criticos",
      title: "Alertas Críticos",
      type: "table",
      size: "large",
      enabled: true,
      position: 4,
    },
  ])

  // Sample data
  const revenueData = [
    { month: "Jan", atual: 245000, anterior: 198000, meta: 250000 },
    { month: "Fev", atual: 267000, anterior: 215000, meta: 260000 },
    { month: "Mar", atual: 289000, anterior: 234000, meta: 270000 },
    { month: "Abr", atual: 312000, anterior: 256000, meta: 280000 },
    { month: "Mai", atual: 298000, anterior: 267000, meta: 290000 },
    { month: "Jun", atual: 334000, anterior: 289000, meta: 300000 },
  ]

  const departmentData = [
    { name: "Vendas", performance: 95, meta: 90, funcionarios: 24 },
    { name: "Marketing", performance: 88, meta: 85, funcionarios: 18 },
    { name: "TI", performance: 92, meta: 90, funcionarios: 32 },
    { name: "RH", performance: 87, meta: 85, funcionarios: 12 },
    { name: "Financeiro", performance: 94, meta: 90, funcionarios: 16 },
    { name: "Operacional", performance: 89, meta: 85, funcionarios: 28 },
  ]

  const projectStatusData = [
    { name: "Concluídos", value: 45, color: "#10B981" },
    { name: "Em Andamento", value: 32, color: "#3B82F6" },
    { name: "Atrasados", value: 8, color: "#EF4444" },
    { name: "Pausados", value: 4, color: "#6B7280" },
  ]

  const criticalAlerts = [
    {
      id: "1",
      title: "SLA Departamento Comercial",
      description: "Abaixo de 85% nos últimos 7 dias",
      severity: "high",
      department: "Comercial",
      timestamp: "2024-01-15 14:30",
    },
    {
      id: "2",
      title: "Orçamento TI Excedido",
      description: "105% do orçamento mensal utilizado",
      severity: "medium",
      department: "TI",
      timestamp: "2024-01-15 13:45",
    },
    {
      id: "3",
      title: "Meta de Vendas em Risco",
      description: "78% da meta mensal atingida",
      severity: "low",
      department: "Vendas",
      timestamp: "2024-01-15 12:15",
    },
  ]

  const toggleKPI = (kpiId: string) => {
    setCustomKPIs((prev) => prev.map((kpi) => (kpi.id === kpiId ? { ...kpi, enabled: !kpi.enabled } : kpi)))
  }

  const toggleWidget = (widgetId: string) => {
    setWidgets((prev) =>
      prev.map((widget) => (widget.id === widgetId ? { ...widget, enabled: !widget.enabled } : widget)),
    )
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-l-red-500 bg-red-50"
      case "medium":
        return "border-l-yellow-500 bg-yellow-50"
      default:
        return "border-l-blue-500 bg-blue-50"
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <Badge variant="destructive">Alto</Badge>
      case "medium":
        return <Badge variant="secondary">Médio</Badge>
      default:
        return <Badge variant="outline">Baixo</Badge>
    }
  }

  const exportDashboard = () => {
    // Implementar exportação
    console.log("Exportando dashboard...")
  }

  const refreshData = () => {
    // Implementar refresh
    console.log("Atualizando dados...")
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Executivo</h1>
          <p className="text-muted-foreground">Visão estratégica personalizada para tomada de decisões</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 dias</SelectItem>
              <SelectItem value="30d">30 dias</SelectItem>
              <SelectItem value="90d">90 dias</SelectItem>
              <SelectItem value="6m">6 meses</SelectItem>
              <SelectItem value="1y">1 ano</SelectItem>
            </SelectContent>
          </Select>
          <Select value={department} onValueChange={setDepartment}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="vendas">Vendas</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="ti">TI</SelectItem>
              <SelectItem value="rh">RH</SelectItem>
              <SelectItem value="financeiro">Financeiro</SelectItem>
            </SelectContent>
          </Select>
          <Select value={comparison} onValueChange={setComparison}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mes-anterior">vs Mês Anterior</SelectItem>
              <SelectItem value="ano-anterior">vs Ano Anterior</SelectItem>
              <SelectItem value="meta">vs Meta</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={refreshData}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Atualizar
          </Button>
          <Button variant="outline" onClick={exportDashboard}>
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button variant={isCustomizing ? "default" : "outline"} onClick={() => setIsCustomizing(!isCustomizing)}>
            <Settings className="h-4 w-4 mr-2" />
            {isCustomizing ? "Salvar" : "Personalizar"}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="comparativo">Comparativo</TabsTrigger>
          <TabsTrigger value="alertas">Alertas</TabsTrigger>
          <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          {/* Custom KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {customKPIs
              .filter((kpi) => kpi.enabled)
              .sort((a, b) => a.position - b.position)
              .map((kpi) => {
                const IconComponent = kpi.icon
                return (
                  <Card key={kpi.id} className={isCustomizing ? "border-dashed border-2" : ""}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{kpi.title}</p>
                          <p className="text-2xl font-bold">{kpi.value}</p>
                          <div className="flex items-center gap-1 mt-1">
                            {kpi.trend === "up" ? (
                              <TrendingUp className="h-4 w-4 text-green-600" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-600" />
                            )}
                            <span
                              className={`text-sm font-medium ${
                                kpi.trend === "up" ? "text-green-600" : "text-red-600"
                              }`}
                            >
                              {kpi.change}
                            </span>
                          </div>
                        </div>
                        <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                          <IconComponent className={`h-6 w-6 ${kpi.color}`} />
                        </div>
                      </div>
                      {isCustomizing && (
                        <div className="mt-2 flex gap-1">
                          <Button size="sm" variant="outline" className="h-6 w-6 p-0 bg-transparent">
                            <Move className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" className="h-6 w-6 p-0 bg-transparent">
                            <Settings className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
          </div>

          {/* Main Widgets */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Chart */}
            {widgets.find((w) => w.id === "receita-mensal")?.enabled && (
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Receita Mensal - Comparativo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`R$ ${value.toLocaleString()}`, ""]} />
                      <Legend />
                      <Bar dataKey="atual" fill="#10B981" name="Atual" />
                      <Bar dataKey="anterior" fill="#6B7280" name="Anterior" />
                      <Line dataKey="meta" stroke="#EF4444" strokeDasharray="5 5" name="Meta" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            )}

            {/* Department Performance */}
            {widgets.find((w) => w.id === "departamentos")?.enabled && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Performance por Departamento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {departmentData.map((dept) => (
                      <div key={dept.name} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium">{dept.name}</span>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{dept.funcionarios} pessoas</Badge>
                            <span className="text-sm font-medium">{dept.performance}%</span>
                          </div>
                        </div>
                        <Progress value={dept.performance} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Meta: {dept.meta}%</span>
                          <span className={dept.performance >= dept.meta ? "text-green-600" : "text-red-600"}>
                            {dept.performance >= dept.meta ? "✓ Atingida" : "⚠ Abaixo da meta"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Project Status */}
            {widgets.find((w) => w.id === "projetos-status")?.enabled && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChartIcon className="h-5 w-5" />
                    Status dos Projetos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={projectStatusData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {projectStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Critical Alerts */}
          {widgets.find((w) => w.id === "alertas-criticos")?.enabled && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  Alertas Críticos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {criticalAlerts.map((alert) => (
                    <div key={alert.id} className={`border-l-4 rounded-lg p-4 ${getSeverityColor(alert.severity)}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{alert.title}</h4>
                            {getSeverityBadge(alert.severity)}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>Departamento: {alert.department}</span>
                            <span>{new Date(alert.timestamp).toLocaleString("pt-BR")}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            Ver
                          </Button>
                          <Button size="sm">Resolver</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="comparativo" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Comparativo Anual</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`R$ ${value.toLocaleString()}`, ""]} />
                    <Legend />
                    <Line type="monotone" dataKey="atual" stroke="#10B981" strokeWidth={3} name="2024" />
                    <Line type="monotone" dataKey="anterior" stroke="#6B7280" strokeWidth={2} name="2023" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Benchmarking Setorial</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Nossa Performance</span>
                    <Badge variant="default">94.2%</Badge>
                  </div>
                  <Progress value={94.2} className="h-3" />

                  <div className="flex justify-between items-center">
                    <span>Média do Setor</span>
                    <Badge variant="secondary">87.5%</Badge>
                  </div>
                  <Progress value={87.5} className="h-3" />

                  <div className="flex justify-between items-center">
                    <span>Líder do Mercado</span>
                    <Badge variant="outline">96.8%</Badge>
                  </div>
                  <Progress value={96.8} className="h-3" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alertas" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Críticos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-3xl font-bold text-red-600">3</p>
                  <p className="text-sm text-muted-foreground">Requerem ação imediata</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-yellow-600">Médios</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-3xl font-bold text-yellow-600">7</p>
                  <p className="text-sm text-muted-foreground">Monitoramento necessário</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-blue-600">Informativos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">12</p>
                  <p className="text-sm text-muted-foreground">Para conhecimento</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="configuracoes" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>KPIs Personalizados</CardTitle>
                <p className="text-sm text-muted-foreground">Configure quais métricas exibir no dashboard</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {customKPIs.map((kpi) => (
                    <div key={kpi.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
                        <span className="font-medium">{kpi.title}</span>
                      </div>
                      <Switch checked={kpi.enabled} onCheckedChange={() => toggleKPI(kpi.id)} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Widgets do Dashboard</CardTitle>
                <p className="text-sm text-muted-foreground">Escolha quais gráficos e tabelas exibir</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {widgets.map((widget) => (
                    <div key={widget.id} className="flex items-center justify-between">
                      <div>
                        <span className="font-medium">{widget.title}</span>
                        <p className="text-sm text-muted-foreground">Tamanho: {widget.size}</p>
                      </div>
                      <Switch checked={widget.enabled} onCheckedChange={() => toggleWidget(widget.id)} />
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

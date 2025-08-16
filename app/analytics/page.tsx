"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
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
  BarChart3,
  TrendingUp,
  TrendingDown,
  Brain,
  Download,
  Target,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Users,
  Clock,
  Zap,
  Eye,
  RefreshCw,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [timeRange, setTimeRange] = useState("30d")
  const [department, setDepartment] = useState("todos")

  // Sample data for charts
  const revenueData = [
    { month: "Jan", revenue: 45000, target: 50000, lastYear: 38000 },
    { month: "Fev", revenue: 52000, target: 50000, lastYear: 42000 },
    { month: "Mar", revenue: 48000, target: 50000, lastYear: 45000 },
    { month: "Abr", revenue: 61000, target: 55000, lastYear: 48000 },
    { month: "Mai", revenue: 55000, target: 55000, lastYear: 52000 },
    { month: "Jun", revenue: 67000, target: 60000, lastYear: 55000 },
  ]

  const departmentData = [
    { name: "Vendas", value: 35, color: "#059669" },
    { name: "Marketing", value: 25, color: "#10b981" },
    { name: "Suporte", value: 20, color: "#4b5563" },
    { name: "TI", value: 15, color: "#475569" },
    { name: "RH", value: 5, color: "#f1f5f9" },
  ]

  const performanceData = [
    { day: "Seg", vendas: 12, atendimentos: 45, leads: 23 },
    { day: "Ter", vendas: 19, atendimentos: 52, leads: 31 },
    { day: "Qua", vendas: 15, atendimentos: 48, leads: 28 },
    { day: "Qui", vendas: 22, atendimentos: 61, leads: 35 },
    { day: "Sex", vendas: 18, atendimentos: 55, leads: 29 },
    { day: "Sab", vendas: 8, atendimentos: 25, leads: 15 },
    { day: "Dom", vendas: 5, atendimentos: 18, leads: 12 },
  ]

  const predictiveData = [
    { month: "Jul", actual: 67000, predicted: 72000, confidence: 85 },
    { month: "Ago", predicted: 75000, confidence: 82 },
    { month: "Set", predicted: 78000, confidence: 79 },
    { month: "Out", predicted: 82000, confidence: 76 },
  ]

  const kpis = [
    {
      title: "Receita Total",
      value: "R$ 348.000",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Novos Clientes",
      value: "156",
      change: "+8.2%",
      trend: "up",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Taxa de Conversão",
      value: "23.4%",
      change: "-2.1%",
      trend: "down",
      icon: Target,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Tempo Médio Resposta",
      value: "2.3h",
      change: "-15.3%",
      trend: "up",
      icon: Clock,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  const aiInsights = [
    {
      type: "opportunity",
      title: "Oportunidade de Crescimento",
      description: "Vendas no setor B2B podem aumentar 25% com foco em leads qualificados",
      confidence: 92,
      impact: "Alto",
      action: "Revisar estratégia de leads",
    },
    {
      type: "warning",
      title: "Alerta de Performance",
      description: "Taxa de conversão caiu 15% nos últimos 7 dias - investigar causas",
      confidence: 88,
      impact: "Médio",
      action: "Analisar funil de vendas",
    },
    {
      type: "insight",
      title: "Padrão Identificado",
      description: "Clientes que fazem treinamento têm 40% mais retenção",
      confidence: 95,
      impact: "Alto",
      action: "Expandir programa de treinamento",
    },
  ]

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "opportunity":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "insight":
        return <Brain className="h-4 w-4 text-blue-600" />
      default:
        return <CheckCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case "opportunity":
        return "border-green-200 bg-green-50"
      case "warning":
        return "border-yellow-200 bg-yellow-50"
      case "insight":
        return "border-blue-200 bg-blue-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Analytics Avançado</h1>
            <p className="text-muted-foreground">Insights inteligentes e análises preditivas com IA</p>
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
                <SelectItem value="suporte">Suporte</SelectItem>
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

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, idx) => {
            const IconComponent = kpi.icon
            return (
              <Card key={idx}>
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
                          className={`text-sm font-medium ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}
                        >
                          {kpi.change}
                        </span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                      <IconComponent className={`h-6 w-6 ${kpi.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="revenue">Receita</TabsTrigger>
            <TabsTrigger value="customers">Clientes</TabsTrigger>
            <TabsTrigger value="predictive">IA Preditiva</TabsTrigger>
            <TabsTrigger value="insights">Insights IA</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Performance Semanal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="vendas" fill="#059669" name="Vendas" />
                      <Bar dataKey="atendimentos" fill="#10b981" name="Atendimentos" />
                      <Bar dataKey="leads" fill="#4b5563" name="Leads" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Department Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Distribuição por Departamento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={departmentData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {departmentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Real-time Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Métricas em Tempo Real
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Vendas Hoje</span>
                      <span className="text-sm text-muted-foreground">Meta: 25</span>
                    </div>
                    <Progress value={72} className="h-2" />
                    <div className="flex justify-between text-sm">
                      <span>18 vendas</span>
                      <span className="text-green-600">+20% vs ontem</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Atendimentos</span>
                      <span className="text-sm text-muted-foreground">Meta: 100</span>
                    </div>
                    <Progress value={85} className="h-2" />
                    <div className="flex justify-between text-sm">
                      <span>85 atendimentos</span>
                      <span className="text-blue-600">Tempo médio: 2.3h</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Satisfação</span>
                      <span className="text-sm text-muted-foreground">Meta: 90%</span>
                    </div>
                    <Progress value={94} className="h-2" />
                    <div className="flex justify-between text-sm">
                      <span>94% satisfação</span>
                      <span className="text-green-600">+4% vs mês passado</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Análise de Receita
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`R$ ${value.toLocaleString()}`, ""]} />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="#059669" strokeWidth={3} name="Receita Atual" />
                    <Line type="monotone" dataKey="target" stroke="#10b981" strokeDasharray="5 5" name="Meta" />
                    <Line type="monotone" dataKey="lastYear" stroke="#4b5563" strokeWidth={2} name="Ano Anterior" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Aquisição de Clientes</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="leads"
                        stackId="1"
                        stroke="#059669"
                        fill="#059669"
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Segmentação de Clientes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { segment: "Enterprise", count: 45, percentage: 35, color: "bg-primary" },
                    { segment: "Médio Porte", count: 78, percentage: 45, color: "bg-secondary" },
                    { segment: "Pequeno Porte", count: 156, percentage: 20, color: "bg-accent" },
                  ].map((segment, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">{segment.segment}</span>
                        <span className="text-sm text-muted-foreground">{segment.count} clientes</span>
                      </div>
                      <Progress value={segment.percentage} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="predictive" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  Análise Preditiva com IA
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Previsões baseadas em machine learning e dados históricos
                </p>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={[...revenueData, ...predictiveData]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`R$ ${value?.toLocaleString()}`, ""]} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#059669"
                      strokeWidth={3}
                      name="Receita Real"
                      connectNulls={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="predicted"
                      stroke="#10b981"
                      strokeDasharray="8 4"
                      strokeWidth={3}
                      name="Previsão IA"
                      connectNulls={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {predictiveData.slice(0, 3).map((pred, idx) => (
                <Card key={idx}>
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{pred.month}</span>
                        <Badge variant="outline">{pred.confidence}% confiança</Badge>
                      </div>
                      <p className="text-2xl font-bold text-primary">R$ {pred.predicted?.toLocaleString()}</p>
                      <Progress value={pred.confidence} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="space-y-4">
              {aiInsights.map((insight, idx) => (
                <Card key={idx} className={`border ${getInsightColor(insight.type)}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-white rounded-lg shadow-sm">{getInsightIcon(insight.type)}</div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{insight.title}</h3>
                            <p className="text-muted-foreground">{insight.description}</p>
                          </div>
                          <div className="flex gap-2">
                            <Badge variant="outline">{insight.confidence}% confiança</Badge>
                            <Badge variant={insight.impact === "Alto" ? "default" : "secondary"}>
                              {insight.impact} impacto
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <Button size="sm">{insight.action}</Button>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-2" />
                              Detalhes
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download className="h-4 w-4 mr-2" />
                              Relatório
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

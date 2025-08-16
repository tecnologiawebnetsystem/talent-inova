"use client"

import { CardDescription } from "@/components/ui/card"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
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
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Users,
  FileText,
  DollarSign,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  Settings,
  Workflow,
  ArrowRight,
  Target,
  Zap,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function ApprovacoesPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedFilter, setSelectedFilter] = useState("todos")
  const [selectedDepartment, setSelectedDepartment] = useState("todos")
  const [showBulkActions, setShowBulkActions] = useState(false)
  const [selectedItems, setSelectedItems] = useState<string[]>([])

  // Mock data para aprovações pendentes
  const approvalsPending = [
    {
      id: "1",
      type: "Férias",
      title: "Solicitação de Férias - João Silva",
      description: "Férias de 15 dias em dezembro",
      requester: "João Silva",
      department: "TI",
      value: null,
      priority: "normal",
      daysWaiting: 2,
      deadline: "2024-12-20",
      status: "pending",
      workflow: "ferias-padrao",
      currentStep: 1,
      totalSteps: 2,
      nextApprover: "Maria Santos (Gerente TI)",
    },
    {
      id: "2",
      type: "Despesa",
      title: "Compra de Equipamentos",
      description: "Notebooks para equipe de desenvolvimento",
      requester: "Carlos Lima",
      department: "TI",
      value: 25000.0,
      priority: "high",
      daysWaiting: 5,
      deadline: "2024-12-18",
      status: "pending",
      workflow: "compras-alto-valor",
      currentStep: 2,
      totalSteps: 3,
      nextApprover: "Roberto Silva (Diretor)",
    },
    {
      id: "3",
      type: "Contratação",
      title: "Contratação Desenvolvedor Pleno",
      description: "Vaga para equipe de produtos",
      requester: "Ana Costa",
      department: "RH",
      value: 8000.0,
      priority: "high",
      daysWaiting: 7,
      deadline: "2024-12-15",
      status: "pending",
      workflow: "contratacao-padrao",
      currentStep: 3,
      totalSteps: 4,
      nextApprover: "Diretoria",
    },
    {
      id: "4",
      type: "Bonificação",
      title: "Bonificação por Performance",
      description: "Reconhecimento por projeto excepcional",
      requester: "Pedro Santos",
      department: "Comercial",
      value: 3000.0,
      priority: "normal",
      daysWaiting: 1,
      deadline: "2024-12-25",
      status: "pending",
      workflow: "bonificacao-simples",
      currentStep: 1,
      totalSteps: 2,
      nextApprover: "Mariana Costa (Gerente)",
    },
  ]

  // Mock data para workflows
  const workflows = [
    {
      id: "ferias-padrao",
      name: "Férias Padrão",
      description: "Workflow para solicitações de férias",
      active: true,
      steps: [
        { id: 1, name: "Gerente Direto", type: "approval", required: true },
        { id: 2, name: "RH", type: "validation", required: true },
      ],
      usage: 45,
      avgTime: "2.3 dias",
    },
    {
      id: "compras-alto-valor",
      name: "Compras Alto Valor",
      description: "Aprovação para compras acima de R$ 10.000",
      active: true,
      steps: [
        { id: 1, name: "Gerente Departamento", type: "approval", required: true },
        { id: 2, name: "Gerente Financeiro", type: "approval", required: true },
        { id: 3, name: "Diretoria", type: "approval", required: true },
      ],
      usage: 12,
      avgTime: "5.1 dias",
    },
    {
      id: "contratacao-padrao",
      name: "Contratação Padrão",
      description: "Processo de aprovação para novas contratações",
      active: true,
      steps: [
        { id: 1, name: "Gerente Solicitante", type: "approval", required: true },
        { id: 2, name: "RH", type: "validation", required: true },
        { id: 3, name: "Financeiro", type: "approval", required: true },
        { id: 4, name: "Diretoria", type: "approval", required: true },
      ],
      usage: 8,
      avgTime: "7.2 dias",
    },
  ]

  // Mock data para analytics
  const approvalMetrics = {
    totalPending: approvalsPending.length,
    overdue: approvalsPending.filter((a) => new Date(a.deadline) < new Date()).length,
    avgApprovalTime: "3.2 dias",
    approvalRate: 87,
  }

  const approvalsByType = [
    { name: "Férias", value: 35, color: "#059669" },
    { name: "Despesas", value: 25, color: "#10b981" },
    { name: "Contratações", value: 20, color: "#4b5563" },
    { name: "Bonificações", value: 15, color: "#f59e0b" },
    { name: "Outros", value: 5, color: "#6b7280" },
  ]

  const approvalTrend = [
    { month: "Jul", approved: 45, rejected: 8, pending: 12 },
    { month: "Ago", approved: 52, rejected: 6, pending: 15 },
    { month: "Set", approved: 48, rejected: 9, pending: 18 },
    { month: "Out", approved: 61, rejected: 4, pending: 14 },
    { month: "Nov", approved: 55, rejected: 7, pending: 16 },
    { month: "Dez", approved: 38, rejected: 3, pending: 22 },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "normal":
        return "bg-blue-100 text-blue-800"
      case "low":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "Alta"
      case "normal":
        return "Normal"
      case "low":
        return "Baixa"
      default:
        return "Normal"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Férias":
        return <Calendar className="h-4 w-4" />
      case "Despesa":
        return <DollarSign className="h-4 w-4" />
      case "Contratação":
        return <Users className="h-4 w-4" />
      case "Bonificação":
        return <Target className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const handleBulkApproval = (action: "approve" | "reject") => {
    console.log(`Bulk ${action} for items:`, selectedItems)
    setSelectedItems([])
    setShowBulkActions(false)
  }

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Central de Aprovações</h1>
            <p className="text-muted-foreground">Gerencie todas as aprovações e workflows em um só lugar</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos Departamentos</SelectItem>
                <SelectItem value="ti">TI</SelectItem>
                <SelectItem value="rh">RH</SelectItem>
                <SelectItem value="comercial">Comercial</SelectItem>
                <SelectItem value="financeiro">Financeiro</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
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
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pendentes</p>
                  <p className="text-2xl font-bold text-yellow-600">{approvalMetrics.totalPending}</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Em Atraso</p>
                  <p className="text-2xl font-bold text-red-600">{approvalMetrics.overdue}</p>
                </div>
                <div className="p-3 bg-red-100 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Tempo Médio</p>
                  <p className="text-2xl font-bold text-blue-600">{approvalMetrics.avgApprovalTime}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Zap className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Taxa Aprovação</p>
                  <p className="text-2xl font-bold text-green-600">{approvalMetrics.approvalRate}%</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="pending">Pendentes</TabsTrigger>
            <TabsTrigger value="workflows">Workflows</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Approval Trend */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart className="h-5 w-5" />
                    Tendência de Aprovações
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={approvalTrend}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="approved" fill="#059669" name="Aprovadas" />
                      <Bar dataKey="rejected" fill="#dc2626" name="Rejeitadas" />
                      <Bar dataKey="pending" fill="#f59e0b" name="Pendentes" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Approvals by Type */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Aprovações por Tipo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={approvalsByType}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {approvalsByType.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent Approvals */}
            <Card>
              <CardHeader>
                <CardTitle>Aprovações Recentes Pendentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {approvalsPending.slice(0, 3).map((approval) => (
                    <div key={approval.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded-lg">{getTypeIcon(approval.type)}</div>
                          <div>
                            <h4 className="font-semibold">{approval.title}</h4>
                            <p className="text-sm text-muted-foreground">{approval.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getPriorityColor(approval.priority)}>
                            {getPriorityLabel(approval.priority)}
                          </Badge>
                          <Badge variant="outline">{approval.daysWaiting} dias</Badge>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Por: {approval.requester}</span>
                          <span>Próximo: {approval.nextApprover}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-red-600 border-red-600 bg-transparent">
                            <XCircle className="h-4 w-4 mr-1" />
                            Rejeitar
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Aprovar
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending" className="space-y-6">
            {/* Bulk Actions */}
            {selectedItems.length > 0 && (
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{selectedItems.length} item(s) selecionado(s)</span>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 border-red-600 bg-transparent"
                        onClick={() => handleBulkApproval("reject")}
                      >
                        Rejeitar Selecionados
                      </Button>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleBulkApproval("approve")}
                      >
                        Aprovar Selecionados
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Pending Approvals List */}
            <div className="space-y-4">
              {approvalsPending.map((approval) => (
                <Card key={approval.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(approval.id)}
                        onChange={() => toggleItemSelection(approval.id)}
                        className="mt-1"
                      />

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg">{getTypeIcon(approval.type)}</div>
                            <div>
                              <h3 className="font-semibold text-lg">{approval.title}</h3>
                              <p className="text-muted-foreground">{approval.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getPriorityColor(approval.priority)}>
                              {getPriorityLabel(approval.priority)}
                            </Badge>
                            {approval.daysWaiting > 3 && (
                              <Badge variant="destructive">
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                Atrasado
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Solicitante</p>
                            <p className="font-medium">{approval.requester}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Departamento</p>
                            <p className="font-medium">{approval.department}</p>
                          </div>
                          {approval.value && (
                            <div>
                              <p className="text-sm text-muted-foreground">Valor</p>
                              <p className="font-medium text-green-600">
                                R$ {approval.value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                              </p>
                            </div>
                          )}
                          <div>
                            <p className="text-sm text-muted-foreground">Prazo</p>
                            <p className="font-medium">{new Date(approval.deadline).toLocaleDateString("pt-BR")}</p>
                          </div>
                        </div>

                        {/* Workflow Progress */}
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Progresso do Workflow</span>
                            <span className="text-sm text-muted-foreground">
                              Etapa {approval.currentStep} de {approval.totalSteps}
                            </span>
                          </div>
                          <Progress value={(approval.currentStep / approval.totalSteps) * 100} className="h-2" />
                          <p className="text-sm text-muted-foreground mt-1">
                            Próximo aprovador: {approval.nextApprover}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>Aguardando há {approval.daysWaiting} dias</span>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <FileText className="h-4 w-4 mr-2" />
                              Detalhes
                            </Button>
                            <Button size="sm" variant="outline" className="text-red-600 border-red-600 bg-transparent">
                              <XCircle className="h-4 w-4 mr-1" />
                              Rejeitar
                            </Button>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Aprovar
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

          <TabsContent value="workflows" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Workflows Configurados</h2>
              <Button>
                <Workflow className="h-4 w-4 mr-2" />
                Novo Workflow
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workflows.map((workflow) => (
                <Card key={workflow.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{workflow.name}</CardTitle>
                      <Badge variant={workflow.active ? "default" : "secondary"}>
                        {workflow.active ? "Ativo" : "Inativo"}
                      </Badge>
                    </div>
                    <CardDescription>{workflow.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Workflow Steps */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Etapas do Workflow</h4>
                      {workflow.steps.map((step, index) => (
                        <div key={step.id} className="flex items-center gap-2 text-sm">
                          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium">
                            {step.id}
                          </div>
                          <span>{step.name}</span>
                          {index < workflow.steps.length - 1 && (
                            <ArrowRight className="h-3 w-3 text-muted-foreground" />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Usage Stats */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Uso Mensal</p>
                        <p className="font-semibold">{workflow.usage} vezes</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Tempo Médio</p>
                        <p className="font-semibold">{workflow.avgTime}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Settings className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Approval Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance de Aprovações</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={approvalTrend}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="approved" stroke="#059669" strokeWidth={2} name="Aprovadas" />
                      <Line type="monotone" dataKey="rejected" stroke="#dc2626" strokeWidth={2} name="Rejeitadas" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Department Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance por Departamento</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { dept: "TI", pending: 8, avgTime: "2.1 dias", rate: 92 },
                      { dept: "RH", pending: 5, avgTime: "1.8 dias", rate: 95 },
                      { dept: "Comercial", pending: 12, avgTime: "3.2 dias", rate: 88 },
                      { dept: "Financeiro", pending: 3, avgTime: "4.1 dias", rate: 85 },
                    ].map((dept) => (
                      <div key={dept.dept} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{dept.dept}</h4>
                          <Badge variant="outline">{dept.rate}% aprovação</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Pendentes: </span>
                            <span className="font-medium">{dept.pending}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Tempo médio: </span>
                            <span className="font-medium">{dept.avgTime}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* SLA Compliance */}
            <Card>
              <CardHeader>
                <CardTitle>Cumprimento de SLA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    { type: "Férias", sla: "2 dias", compliance: 95, color: "text-green-600" },
                    { type: "Despesas", sla: "3 dias", compliance: 87, color: "text-yellow-600" },
                    { type: "Contratações", sla: "7 dias", compliance: 92, color: "text-green-600" },
                    { type: "Bonificações", sla: "1 dia", compliance: 78, color: "text-red-600" },
                  ].map((item) => (
                    <div key={item.type} className="text-center">
                      <h4 className="font-medium mb-2">{item.type}</h4>
                      <div className={`text-3xl font-bold ${item.color} mb-1`}>{item.compliance}%</div>
                      <p className="text-sm text-muted-foreground">SLA: {item.sla}</p>
                      <Progress value={item.compliance} className="h-2 mt-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações Gerais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Notificações automáticas</Label>
                      <p className="text-sm text-muted-foreground">Enviar notificações para aprovadores</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Escalação automática</Label>
                      <p className="text-sm text-muted-foreground">Escalar aprovações em atraso</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Aprovação em lote</Label>
                      <p className="text-sm text-muted-foreground">Permitir aprovação múltipla</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Delegação de aprovações</Label>
                      <p className="text-sm text-muted-foreground">Permitir delegação temporária</p>
                    </div>
                    <Switch />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Configurações de SLA</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="slaFerias">SLA Férias (dias)</Label>
                      <Input id="slaFerias" type="number" defaultValue="2" />
                    </div>
                    <div>
                      <Label htmlFor="slaDespesas">SLA Despesas (dias)</Label>
                      <Input id="slaDespesas" type="number" defaultValue="3" />
                    </div>
                    <div>
                      <Label htmlFor="slaContratacao">SLA Contratações (dias)</Label>
                      <Input id="slaContratacao" type="number" defaultValue="7" />
                    </div>
                    <div>
                      <Label htmlFor="slaBonificacao">SLA Bonificações (dias)</Label>
                      <Input id="slaBonificacao" type="number" defaultValue="1" />
                    </div>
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

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Zap,
  Play,
  Pause,
  Plus,
  Search,
  BarChart3,
  Clock,
  CheckCircle,
  AlertTriangle,
  Bot,
  Workflow,
  Target,
  TrendingUp,
  Users,
  Mail,
  FileText,
  Database,
  ArrowRight,
  Edit,
  Eye,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

interface Automation {
  id: string
  name: string
  description: string
  status: "active" | "paused" | "draft"
  trigger: string
  actions: string[]
  executions: number
  successRate: number
  timeSaved: string
  category: string
  lastRun: Date
  createdBy: string
}

interface AutomationTemplate {
  id: string
  name: string
  description: string
  category: string
  complexity: "Simples" | "Intermediário" | "Avançado"
  estimatedTime: string
  usageCount: number
  icon: any
}

export default function AutomacaoPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("todos")

  const automations: Automation[] = [
    {
      id: "1",
      name: "Aprovação Automática de Despesas",
      description: "Aprova automaticamente despesas até R$ 500 de funcionários com histórico positivo",
      status: "active",
      trigger: "Nova despesa criada",
      actions: ["Verificar valor", "Consultar histórico", "Aprovar/Rejeitar", "Notificar"],
      executions: 1247,
      successRate: 98.5,
      timeSaved: "45h/mês",
      category: "Financeiro",
      lastRun: new Date(Date.now() - 3600000),
      createdBy: "Ana Silva",
    },
    {
      id: "2",
      name: "Onboarding de Novos Funcionários",
      description: "Automatiza todo o processo de integração de novos colaboradores",
      status: "active",
      trigger: "Funcionário contratado",
      actions: ["Criar conta", "Enviar boas-vindas", "Agendar treinamentos", "Configurar acessos"],
      executions: 89,
      successRate: 100,
      timeSaved: "12h/funcionário",
      category: "RH",
      lastRun: new Date(Date.now() - 86400000),
      createdBy: "Maria Oliveira",
    },
    {
      id: "3",
      name: "Follow-up de Vendas",
      description: "Acompanha leads automaticamente e agenda reuniões baseado no comportamento",
      status: "active",
      trigger: "Lead inativo por 3 dias",
      actions: ["Analisar engajamento", "Enviar email personalizado", "Agendar ligação", "Atualizar CRM"],
      executions: 2156,
      successRate: 87.3,
      timeSaved: "30h/mês",
      category: "Vendas",
      lastRun: new Date(Date.now() - 1800000),
      createdBy: "Carlos Santos",
    },
    {
      id: "4",
      name: "Backup Inteligente de Dados",
      description: "Realiza backup automático baseado na criticidade e uso dos dados",
      status: "paused",
      trigger: "Diariamente às 2h",
      actions: ["Analisar criticidade", "Comprimir dados", "Fazer backup", "Verificar integridade"],
      executions: 365,
      successRate: 99.7,
      timeSaved: "8h/mês",
      category: "TI",
      lastRun: new Date(Date.now() - 172800000),
      createdBy: "João Costa",
    },
  ]

  const templates: AutomationTemplate[] = [
    {
      id: "1",
      name: "Aprovação de Documentos",
      description: "Fluxo automático para aprovação de contratos e documentos",
      category: "Administrativo",
      complexity: "Intermediário",
      estimatedTime: "15 min",
      usageCount: 234,
      icon: FileText,
    },
    {
      id: "2",
      name: "Gestão de Estoque",
      description: "Reposição automática baseada em níveis mínimos e previsão de demanda",
      category: "Logística",
      complexity: "Avançado",
      estimatedTime: "30 min",
      usageCount: 156,
      icon: Database,
    },
    {
      id: "3",
      name: "Atendimento ao Cliente",
      description: "Triagem e distribuição automática de tickets de suporte",
      category: "Atendimento",
      complexity: "Simples",
      estimatedTime: "10 min",
      usageCount: 445,
      icon: Users,
    },
    {
      id: "4",
      name: "Marketing por Email",
      description: "Campanhas personalizadas baseadas no comportamento do cliente",
      category: "Marketing",
      complexity: "Intermediário",
      estimatedTime: "20 min",
      usageCount: 189,
      icon: Mail,
    },
  ]

  const categories = [
    "todos",
    "Financeiro",
    "RH",
    "Vendas",
    "TI",
    "Administrativo",
    "Logística",
    "Atendimento",
    "Marketing",
  ]

  const filteredAutomations = automations.filter((automation) => {
    const matchesSearch = automation.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "todos" || automation.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "paused":
        return "bg-yellow-500"
      case "draft":
        return "bg-gray-500"
      default:
        return "bg-gray-400"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Ativo"
      case "paused":
        return "Pausado"
      case "draft":
        return "Rascunho"
      default:
        return "Desconhecido"
    }
  }

  const totalExecutions = automations.reduce((sum, auto) => sum + auto.executions, 0)
  const averageSuccessRate = automations.reduce((sum, auto) => sum + auto.successRate, 0) / automations.length
  const activeAutomations = automations.filter((auto) => auto.status === "active").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Automação Inteligente</h1>
            <p className="text-muted-foreground">Automatize processos e otimize fluxos de trabalho com IA</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Bot className="h-4 w-4 mr-2" />
              IA Recomenda
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nova Automação
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Automações Ativas</p>
                  <p className="text-2xl font-bold">{activeAutomations}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Execuções Totais</p>
                  <p className="text-2xl font-bold">{totalExecutions.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Target className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Taxa de Sucesso</p>
                  <p className="text-2xl font-bold">{averageSuccessRate.toFixed(1)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tempo Economizado</p>
                  <p className="text-2xl font-bold">95h/mês</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="automacoes">Automações</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="designer">Designer</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Performance das Automações
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {automations.slice(0, 3).map((automation) => (
                      <div key={automation.id} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{automation.name}</span>
                          <span>{automation.successRate}%</span>
                        </div>
                        <Progress value={automation.successRate} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Atividade Recente
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        action: "Aprovação automática executada",
                        automation: "Aprovação de Despesas",
                        time: "2 min atrás",
                        status: "success",
                      },
                      {
                        action: "Follow-up enviado automaticamente",
                        automation: "Follow-up de Vendas",
                        time: "15 min atrás",
                        status: "success",
                      },
                      {
                        action: "Backup pausado por erro",
                        automation: "Backup Inteligente",
                        time: "2h atrás",
                        status: "error",
                      },
                    ].map((activity, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                        <div
                          className={`p-1 rounded-full ${
                            activity.status === "success" ? "bg-green-100" : "bg-red-100"
                          }`}
                        >
                          {activity.status === "success" ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{activity.action}</p>
                          <p className="text-xs text-muted-foreground">{activity.automation}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  Recomendações da IA
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Otimizar Processo de Vendas",
                      description: "Identifiquei 3 gargalos no seu funil que podem ser automatizados",
                      impact: "Potencial de 25% mais conversões",
                      action: "Criar Automação",
                    },
                    {
                      title: "Automatizar Relatórios Financeiros",
                      description: "Seus relatórios mensais podem ser gerados automaticamente",
                      impact: "Economia de 8h por mês",
                      action: "Ver Template",
                    },
                  ].map((rec, idx) => (
                    <div key={idx} className="p-4 border border-primary/20 rounded-lg bg-primary/5">
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium text-primary">{rec.title}</h4>
                          <p className="text-sm text-muted-foreground">{rec.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {rec.impact}
                          </Badge>
                        </div>
                        <Button size="sm" className="w-full">
                          {rec.action}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="automacoes" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar automações..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Automations List */}
            <div className="grid grid-cols-1 gap-4">
              {filteredAutomations.map((automation) => (
                <Card key={automation.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <div className={`h-3 w-3 rounded-full ${getStatusColor(automation.status)}`} />
                            <h3 className="font-semibold text-lg">{automation.name}</h3>
                          </div>
                          <Badge variant="outline">{automation.category}</Badge>
                          <Badge variant="secondary">{getStatusText(automation.status)}</Badge>
                        </div>

                        <p className="text-muted-foreground">{automation.description}</p>

                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Zap className="h-4 w-4" />
                            <span>{automation.executions} execuções</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Target className="h-4 w-4" />
                            <span>{automation.successRate}% sucesso</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{automation.timeSaved} economizadas</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Trigger:</span>
                          <Badge variant="outline" className="text-xs">
                            {automation.trigger}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {automation.actions.map((action, idx) => (
                            <div key={idx} className="flex items-center gap-1">
                              <Badge variant="secondary" className="text-xs">
                                {action}
                              </Badge>
                              {idx < automation.actions.length - 1 && (
                                <ArrowRight className="h-3 w-3 text-muted-foreground" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          Ver
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </Button>
                        <Button size="sm" variant="outline">
                          {automation.status === "active" ? (
                            <>
                              <Pause className="h-4 w-4 mr-2" />
                              Pausar
                            </>
                          ) : (
                            <>
                              <Play className="h-4 w-4 mr-2" />
                              Ativar
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template) => {
                const IconComponent = template.icon
                return (
                  <Card key={template.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <IconComponent className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{template.name}</CardTitle>
                            <Badge variant="outline" className="text-xs mt-1">
                              {template.complexity}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{template.description}</p>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{template.estimatedTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{template.usageCount} usos</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1">
                          <Plus className="h-4 w-4 mr-2" />
                          Usar Template
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="designer" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Workflow className="h-5 w-5" />
                  Designer Visual de Automações
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Arraste e solte elementos para criar fluxos de automação personalizados
                </p>
              </CardHeader>
              <CardContent>
                <div className="h-96 border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="p-4 bg-muted/50 rounded-full w-fit mx-auto">
                      <Workflow className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="font-medium">Designer Visual em Desenvolvimento</h3>
                      <p className="text-sm text-muted-foreground">
                        Interface drag & drop para criação de automações complexas
                      </p>
                    </div>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Começar Nova Automação
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

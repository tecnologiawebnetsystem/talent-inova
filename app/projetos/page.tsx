"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  FolderOpen,
  Plus,
  Search,
  Calendar,
  Users,
  DollarSign,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle,
  MoreVertical,
  Edit,
  Eye,
  BarChart3,
  FileText,
  MessageSquare,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

interface Project {
  id: string
  name: string
  description: string
  status: "planning" | "active" | "paused" | "completed" | "cancelled"
  priority: "low" | "medium" | "high" | "urgent"
  progress: number
  budget: number
  spent: number
  startDate: Date
  endDate: Date
  client: string
  manager: string
  team: string[]
  tasks: number
  completedTasks: number
  category: string
}

interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in-progress" | "review" | "completed"
  priority: "low" | "medium" | "high"
  assignee: string
  dueDate: Date
  estimatedHours: number
  actualHours: number
  projectId: string
}

export default function ProjetosPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("todos")
  const [priorityFilter, setPriorityFilter] = useState("todas")

  const projects: Project[] = [
    {
      id: "1",
      name: "Sistema de Gestão Hospitalar",
      description: "Desenvolvimento completo de sistema para gestão hospitalar",
      status: "active",
      priority: "high",
      progress: 65,
      budget: 150000,
      spent: 97500,
      startDate: new Date("2024-01-15"),
      endDate: new Date("2024-06-30"),
      client: "Hospital São Lucas",
      manager: "Ana Silva",
      team: ["1", "2", "3", "4"],
      tasks: 45,
      completedTasks: 29,
      category: "Desenvolvimento",
    },
    {
      id: "2",
      name: "Consultoria em Processos",
      description: "Otimização de processos operacionais para indústria",
      status: "active",
      priority: "medium",
      progress: 40,
      budget: 80000,
      spent: 32000,
      startDate: new Date("2024-02-01"),
      endDate: new Date("2024-05-15"),
      client: "Indústria ABC",
      manager: "Carlos Santos",
      team: ["2", "5", "6"],
      tasks: 28,
      completedTasks: 11,
      category: "Consultoria",
    },
    {
      id: "3",
      name: "Treinamento Corporativo",
      description: "Programa de capacitação em liderança digital",
      status: "completed",
      priority: "medium",
      progress: 100,
      budget: 45000,
      spent: 43200,
      startDate: new Date("2023-11-01"),
      endDate: new Date("2024-01-31"),
      client: "Empresa XYZ",
      manager: "Maria Oliveira",
      team: ["3", "7"],
      tasks: 15,
      completedTasks: 15,
      category: "Treinamento",
    },
    {
      id: "4",
      name: "Auditoria de Segurança",
      description: "Avaliação completa de segurança da informação",
      status: "planning",
      priority: "urgent",
      progress: 10,
      budget: 120000,
      spent: 12000,
      startDate: new Date("2024-03-01"),
      endDate: new Date("2024-07-30"),
      client: "Banco Central",
      manager: "João Costa",
      team: ["1", "4", "8"],
      tasks: 35,
      completedTasks: 3,
      category: "Auditoria",
    },
  ]

  const tasks: Task[] = [
    {
      id: "1",
      title: "Análise de Requisitos",
      description: "Levantamento completo dos requisitos do sistema",
      status: "completed",
      priority: "high",
      assignee: "Ana Silva",
      dueDate: new Date("2024-02-15"),
      estimatedHours: 40,
      actualHours: 38,
      projectId: "1",
    },
    {
      id: "2",
      title: "Desenvolvimento do Backend",
      description: "Implementação da API e banco de dados",
      status: "in-progress",
      priority: "high",
      assignee: "Carlos Santos",
      dueDate: new Date("2024-04-30"),
      estimatedHours: 120,
      actualHours: 85,
      projectId: "1",
    },
    {
      id: "3",
      title: "Design da Interface",
      description: "Criação do design system e interfaces",
      status: "review",
      priority: "medium",
      assignee: "Maria Oliveira",
      dueDate: new Date("2024-03-30"),
      estimatedHours: 60,
      actualHours: 55,
      projectId: "1",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "planning":
        return "bg-blue-500"
      case "paused":
        return "bg-yellow-500"
      case "completed":
        return "bg-gray-500"
      case "cancelled":
        return "bg-red-500"
      default:
        return "bg-gray-400"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Ativo"
      case "planning":
        return "Planejamento"
      case "paused":
        return "Pausado"
      case "completed":
        return "Concluído"
      case "cancelled":
        return "Cancelado"
      default:
        return "Desconhecido"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "Urgente"
      case "high":
        return "Alta"
      case "medium":
        return "Média"
      case "low":
        return "Baixa"
      default:
        return "Normal"
    }
  }

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "todos" || project.status === statusFilter
    const matchesPriority = priorityFilter === "todas" || project.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const totalBudget = projects.reduce((sum, project) => sum + project.budget, 0)
  const totalSpent = projects.reduce((sum, project) => sum + project.spent, 0)
  const activeProjects = projects.filter((p) => p.status === "active").length
  const completedProjects = projects.filter((p) => p.status === "completed").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Gestão de Projetos</h1>
            <p className="text-muted-foreground">Gerencie projetos, equipes e entregas de forma inteligente</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Relatórios
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Novo Projeto
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <FolderOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Projetos Ativos</p>
                  <p className="text-2xl font-bold">{activeProjects}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Concluídos</p>
                  <p className="text-2xl font-bold">{completedProjects}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <DollarSign className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Orçamento Total</p>
                  <p className="text-2xl font-bold">R$ {(totalBudget / 1000).toFixed(0)}k</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Taxa de Entrega</p>
                  <p className="text-2xl font-bold">94%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="projetos">Projetos</TabsTrigger>
            <TabsTrigger value="tarefas">Tarefas</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Project Status Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Status dos Projetos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { status: "Ativos", count: activeProjects, color: "bg-green-500", percentage: 45 },
                    { status: "Planejamento", count: 1, color: "bg-blue-500", percentage: 15 },
                    { status: "Concluídos", count: completedProjects, color: "bg-gray-500", percentage: 40 },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">{item.status}</span>
                        <span className="text-sm text-muted-foreground">{item.count} projetos</span>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Budget Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Visão Orçamentária
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">Orçamento Utilizado</span>
                      <span className="text-sm text-muted-foreground">
                        R$ {(totalSpent / 1000).toFixed(0)}k / R$ {(totalBudget / 1000).toFixed(0)}k
                      </span>
                    </div>
                    <Progress value={(totalSpent / totalBudget) * 100} className="h-2" />
                    <p className="text-sm text-muted-foreground">
                      {((totalSpent / totalBudget) * 100).toFixed(1)}% do orçamento total utilizado
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Economia</p>
                      <p className="text-lg font-bold text-green-600">
                        R$ {((totalBudget - totalSpent) / 1000).toFixed(0)}k
                      </p>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-muted-foreground">ROI Médio</p>
                      <p className="text-lg font-bold text-blue-600">145%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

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
                      action: "Tarefa concluída",
                      project: "Sistema de Gestão Hospitalar",
                      user: "Ana Silva",
                      time: "2 horas atrás",
                      type: "success",
                    },
                    {
                      action: "Novo projeto criado",
                      project: "Auditoria de Segurança",
                      user: "João Costa",
                      time: "1 dia atrás",
                      type: "info",
                    },
                    {
                      action: "Prazo alterado",
                      project: "Consultoria em Processos",
                      user: "Carlos Santos",
                      time: "2 dias atrás",
                      type: "warning",
                    },
                  ].map((activity, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                      <div
                        className={`p-1 rounded-full ${
                          activity.type === "success"
                            ? "bg-green-100"
                            : activity.type === "warning"
                              ? "bg-yellow-100"
                              : "bg-blue-100"
                        }`}
                      >
                        {activity.type === "success" ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : activity.type === "warning" ? (
                          <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        ) : (
                          <FolderOpen className="h-4 w-4 text-blue-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.project}</p>
                        <p className="text-xs text-muted-foreground">por {activity.user}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projetos" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar projetos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos Status</SelectItem>
                    <SelectItem value="active">Ativo</SelectItem>
                    <SelectItem value="planning">Planejamento</SelectItem>
                    <SelectItem value="paused">Pausado</SelectItem>
                    <SelectItem value="completed">Concluído</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas Prioridades</SelectItem>
                    <SelectItem value="urgent">Urgente</SelectItem>
                    <SelectItem value="high">Alta</SelectItem>
                    <SelectItem value="medium">Média</SelectItem>
                    <SelectItem value="low">Baixa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className={`h-3 w-3 rounded-full ${getStatusColor(project.status)}`} />
                          <h3 className="font-semibold text-lg">{project.name}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Badge variant="outline">{getStatusText(project.status)}</Badge>
                      <Badge className={getPriorityColor(project.priority)}>{getPriorityText(project.priority)}</Badge>
                      <Badge variant="secondary">{project.category}</Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progresso</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Cliente</p>
                        <p className="font-medium">{project.client}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Gerente</p>
                        <p className="font-medium">{project.manager}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{project.team.length}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {project.completedTasks}/{project.tasks}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span>R$ {(project.spent / 1000).toFixed(0)}k</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Detalhes
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-2" />
                        Editar
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tarefas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Tarefas em Andamento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div key={task.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{task.title}</h4>
                          <Badge
                            variant={
                              task.status === "completed"
                                ? "default"
                                : task.status === "in-progress"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {task.status === "completed"
                              ? "Concluída"
                              : task.status === "in-progress"
                                ? "Em Andamento"
                                : task.status === "review"
                                  ? "Em Revisão"
                                  : "A Fazer"}
                          </Badge>
                          <Badge className={getPriorityColor(task.priority)}>{getPriorityText(task.priority)}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{task.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Responsável: {task.assignee}</span>
                          <span>Prazo: {task.dueDate.toLocaleDateString("pt-BR")}</span>
                          <span>
                            {task.actualHours}h / {task.estimatedHours}h
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Timeline de Projetos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {projects
                    .filter((p) => p.status === "active" || p.status === "planning")
                    .map((project) => (
                      <div key={project.id} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{project.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {project.startDate.toLocaleDateString("pt-BR")} -{" "}
                              {project.endDate.toLocaleDateString("pt-BR")}
                            </p>
                          </div>
                          <Badge variant="outline">{project.progress}%</Badge>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Cliente: {project.client}</span>
                          <span>Gerente: {project.manager}</span>
                          <span>Orçamento: R$ {(project.budget / 1000).toFixed(0)}k</span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

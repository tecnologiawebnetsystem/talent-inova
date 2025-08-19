"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import {
  Plus,
  Edit,
  Trash2,
  Users,
  Target,
  BarChart3,
  Settings,
  CheckCircle,
  AlertTriangle,
  Play,
  Eye,
} from "lucide-react"

interface Activity {
  id: string
  name: string
  description: string
  category: string
  projectId?: string
  estimatedHours: number
  priority: "low" | "medium" | "high" | "urgent"
  status: "active" | "inactive" | "archived"
  createdBy: string
  createdAt: Date
  assignedUsers: string[]
  monitoringSettings: {
    screenshotInterval: number
    trackMouse: boolean
    trackKeyboard: boolean
    requireApproval: boolean
    autoStart: boolean
  }
  tags: string[]
}

interface Project {
  id: string
  name: string
  description: string
  status: "active" | "completed" | "paused"
  manager: string
  activities: string[]
}

interface ActivitySession {
  id: string
  activityId: string
  userId: string
  startTime: Date
  endTime?: Date
  duration: number
  productivity: number
  screenshots: number
  status: "active" | "paused" | "completed"
}

export function ActivityManagement() {
  const { user, hasPermission } = useAuth()
  const [activeTab, setActiveTab] = useState("activities")
  const [activities, setActivities] = useState<Activity[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [sessions, setSessions] = useState<ActivitySession[]>([])
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  // Mock data initialization
  useEffect(() => {
    const mockActivities: Activity[] = [
      {
        id: "1",
        name: "Desenvolvimento Frontend",
        description: "Desenvolvimento de interfaces de usuário",
        category: "Desenvolvimento",
        projectId: "proj-1",
        estimatedHours: 8,
        priority: "high",
        status: "active",
        createdBy: "admin",
        createdAt: new Date("2024-01-15"),
        assignedUsers: ["emp-1", "emp-2"],
        monitoringSettings: {
          screenshotInterval: 300,
          trackMouse: true,
          trackKeyboard: true,
          requireApproval: false,
          autoStart: true,
        },
        tags: ["react", "typescript", "ui"],
      },
      {
        id: "2",
        name: "Reunião de Equipe",
        description: "Reuniões semanais de alinhamento",
        category: "Reunião",
        estimatedHours: 2,
        priority: "medium",
        status: "active",
        createdBy: "manager",
        createdAt: new Date("2024-01-10"),
        assignedUsers: ["emp-1", "emp-2", "emp-3"],
        monitoringSettings: {
          screenshotInterval: 600,
          trackMouse: false,
          trackKeyboard: false,
          requireApproval: true,
          autoStart: false,
        },
        tags: ["meeting", "team"],
      },
      {
        id: "3",
        name: "Documentação Técnica",
        description: "Criação e atualização de documentação",
        category: "Documentação",
        projectId: "proj-1",
        estimatedHours: 4,
        priority: "medium",
        status: "active",
        createdBy: "admin",
        createdAt: new Date("2024-01-20"),
        assignedUsers: ["emp-3"],
        monitoringSettings: {
          screenshotInterval: 900,
          trackMouse: true,
          trackKeyboard: true,
          requireApproval: false,
          autoStart: false,
        },
        tags: ["docs", "technical"],
      },
    ]

    const mockProjects: Project[] = [
      {
        id: "proj-1",
        name: "Sistema InovaERP",
        description: "Desenvolvimento do sistema principal",
        status: "active",
        manager: "admin",
        activities: ["1", "3"],
      },
      {
        id: "proj-2",
        name: "Projeto Mobile",
        description: "Aplicativo mobile da empresa",
        status: "active",
        manager: "manager",
        activities: [],
      },
    ]

    setActivities(mockActivities)
    setProjects(mockProjects)
  }, [])

  const canManageActivities = hasPermission("admin") || hasPermission("manager")
  const isEmployee = user?.role === "employee"

  const filteredActivities = activities.filter((activity) => {
    const matchesSearch = activity.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || activity.status === statusFilter
    const matchesCategory = categoryFilter === "all" || activity.category === categoryFilter
    const hasAccess = canManageActivities || activity.assignedUsers.includes(user?.id || "")
    return matchesSearch && matchesStatus && matchesCategory && hasAccess
  })

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "archived":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const categories = ["Desenvolvimento", "Reunião", "Documentação", "Suporte", "Treinamento", "Planejamento"]

  if (isEmployee) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Minhas Atividades Disponíveis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredActivities.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Nenhuma atividade disponível</p>
                  <p className="text-sm">Aguarde a atribuição de atividades pelo seu gestor</p>
                </div>
              ) : (
                filteredActivities.map((activity) => (
                  <div key={activity.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{activity.name}</h3>
                          <Badge className={getPriorityColor(activity.priority)}>
                            {activity.priority === "urgent"
                              ? "Urgente"
                              : activity.priority === "high"
                                ? "Alta"
                                : activity.priority === "medium"
                                  ? "Média"
                                  : "Baixa"}
                          </Badge>
                          <Badge variant="outline">{activity.category}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{activity.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Estimativa: {activity.estimatedHours}h</span>
                          <span>Projeto: {projects.find((p) => p.id === activity.projectId)?.name || "Geral"}</span>
                        </div>
                      </div>
                      <Button className="gap-2">
                        <Play className="w-4 h-4" />
                        Iniciar
                      </Button>
                    </div>

                    {activity.tags.length > 0 && (
                      <div className="flex gap-1">
                        {activity.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Gestão de Atividades</h2>
          <p className="text-muted-foreground">Configure atividades e projetos para monitoramento de produtividade</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Nova Atividade
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="activities">Atividades</TabsTrigger>
          <TabsTrigger value="projects">Projetos</TabsTrigger>
          <TabsTrigger value="assignments">Atribuições</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoramento</TabsTrigger>
        </TabsList>

        <TabsContent value="activities" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <Label>Buscar atividades</Label>
                  <Input
                    placeholder="Nome da atividade..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="active">Ativo</SelectItem>
                      <SelectItem value="inactive">Inativo</SelectItem>
                      <SelectItem value="archived">Arquivado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Categoria</Label>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Activities List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredActivities.map((activity) => (
              <Card key={activity.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-semibold">{activity.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{activity.description}</p>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-2">
                    <Badge className={getStatusColor(activity.status)}>
                      {activity.status === "active"
                        ? "Ativo"
                        : activity.status === "inactive"
                          ? "Inativo"
                          : "Arquivado"}
                    </Badge>
                    <Badge className={getPriorityColor(activity.priority)}>
                      {activity.priority === "urgent"
                        ? "Urgente"
                        : activity.priority === "high"
                          ? "Alta"
                          : activity.priority === "medium"
                            ? "Média"
                            : "Baixa"}
                    </Badge>
                    <Badge variant="outline">{activity.category}</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Estimativa:</span>
                      <p className="font-medium">{activity.estimatedHours}h</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Usuários:</span>
                      <p className="font-medium">{activity.assignedUsers.length}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Configurações de Monitoramento</span>
                      <Button variant="ghost" size="sm">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Screenshots: {activity.monitoringSettings.screenshotInterval}s
                      </div>
                      <div className="flex items-center gap-1">
                        {activity.monitoringSettings.trackMouse ? (
                          <CheckCircle className="w-3 h-3 text-green-600" />
                        ) : (
                          <AlertTriangle className="w-3 h-3 text-red-600" />
                        )}
                        Mouse: {activity.monitoringSettings.trackMouse ? "Sim" : "Não"}
                      </div>
                    </div>
                  </div>

                  {activity.tags.length > 0 && (
                    <div className="flex gap-1 flex-wrap">
                      {activity.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Projetos Ativos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{project.name}</h3>
                        <p className="text-sm text-muted-foreground">{project.description}</p>
                      </div>
                      <Badge className={getStatusColor(project.status)}>
                        {project.status === "active"
                          ? "Ativo"
                          : project.status === "completed"
                            ? "Concluído"
                            : "Pausado"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <span>Gerente: {project.manager}</span>
                        <span>Atividades: {project.activities.length}</span>
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        Ver Detalhes
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Atribuições de Atividades
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div key={activity.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-medium">{activity.name}</h3>
                        <p className="text-sm text-muted-foreground">{activity.category}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Users className="w-4 h-4 mr-1" />
                        Gerenciar
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Atribuído para:</span>
                      <div className="flex gap-1">
                        {activity.assignedUsers.map((userId) => (
                          <Badge key={userId} variant="secondary" className="text-xs">
                            Usuário {userId}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Monitoramento em Tempo Real
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">12</div>
                  <div className="text-sm text-muted-foreground">Sessões Ativas</div>
                </div>
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-accent">87%</div>
                  <div className="text-sm text-muted-foreground">Produtividade Média</div>
                </div>
                <div className="text-center p-4 bg-chart-1/10 rounded-lg">
                  <div className="text-2xl font-bold text-chart-1">156</div>
                  <div className="text-sm text-muted-foreground">Screenshots Hoje</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Sessões Ativas</h4>
                {[
                  { user: "João Silva", activity: "Desenvolvimento Frontend", duration: "2h 15m", productivity: 92 },
                  { user: "Maria Santos", activity: "Documentação Técnica", duration: "1h 30m", productivity: 78 },
                  { user: "Pedro Lima", activity: "Reunião de Equipe", duration: "45m", productivity: 65 },
                ].map((session, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <div>
                        <p className="font-medium">{session.user}</p>
                        <p className="text-sm text-muted-foreground">{session.activity}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{session.duration}</p>
                      <div className="flex items-center gap-2">
                        <Progress value={session.productivity} className="w-16 h-2" />
                        <span className="text-sm text-muted-foreground">{session.productivity}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  Calendar,
  MessageCircle,
  Star,
  Plus,
  Edit,
  Eye,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Target,
  Filter,
  Download,
  Bell,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function OneOnOnePage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedPeriod, setSelectedPeriod] = useState("30d")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState("")

  // Mock data para 1:1s
  const upcomingOneOnOnes = [
    {
      id: "1",
      employee: "João Silva",
      role: "Desenvolvedor Senior",
      department: "TI",
      date: "2024-12-18",
      time: "14:00",
      duration: 60,
      status: "scheduled",
      lastMeeting: "2024-11-18",
      frequency: "monthly",
      manager: "Maria Santos",
      preparationStatus: "completed",
      topics: ["Performance Q4", "Desenvolvimento de carreira", "Feedback do projeto X"],
    },
    {
      id: "2",
      employee: "Ana Costa",
      role: "Analista de Marketing",
      department: "Marketing",
      date: "2024-12-19",
      time: "10:30",
      duration: 45,
      status: "scheduled",
      lastMeeting: "2024-11-19",
      frequency: "bi-weekly",
      manager: "Carlos Lima",
      preparationStatus: "pending",
      topics: ["Campanha de fim de ano", "Metas Q1 2025", "Treinamento em analytics"],
    },
    {
      id: "3",
      employee: "Pedro Santos",
      role: "Designer UX",
      department: "Design",
      date: "2024-12-20",
      time: "16:00",
      duration: 60,
      status: "needs_reschedule",
      lastMeeting: "2024-10-20",
      frequency: "monthly",
      manager: "Roberto Silva",
      preparationStatus: "not_started",
      topics: ["Portfolio de projetos", "Feedback de usabilidade", "Plano de desenvolvimento"],
    },
  ]

  const feedbackHistory = [
    {
      id: "f1",
      from: "Maria Santos",
      to: "João Silva",
      type: "360_feedback",
      category: "performance",
      rating: 4.5,
      message: "Excelente liderança técnica no projeto. Continue desenvolvendo suas habilidades de mentoria.",
      date: "2024-12-15",
      tags: ["liderança", "técnico", "mentoria"],
      actionItems: ["Participar do curso de liderança", "Mentorar 2 desenvolvedores júnior"],
    },
    {
      id: "f2",
      from: "Carlos Lima",
      to: "Ana Costa",
      type: "peer_feedback",
      category: "collaboration",
      rating: 4.2,
      message: "Ótima colaboração no projeto de marketing. Sugestão: melhorar comunicação com stakeholders.",
      date: "2024-12-14",
      tags: ["colaboração", "comunicação", "stakeholders"],
      actionItems: ["Workshop de comunicação", "Reuniões semanais com stakeholders"],
    },
    {
      id: "f3",
      from: "João Silva",
      to: "Maria Santos",
      type: "upward_feedback",
      category: "management",
      rating: 4.8,
      message: "Excelente suporte e direcionamento. Gostaria de mais feedback sobre desenvolvimento de carreira.",
      date: "2024-12-13",
      tags: ["suporte", "carreira", "feedback"],
      actionItems: ["Plano de carreira trimestral", "Sessões de coaching mensal"],
    },
  ]

  const meetingTemplates = [
    {
      id: "t1",
      name: "Check-in Mensal",
      description: "Template padrão para reuniões mensais",
      duration: 60,
      sections: [
        { title: "Como você está se sentindo?", type: "open_question" },
        { title: "Progresso das metas", type: "progress_review" },
        { title: "Desafios e obstáculos", type: "challenges" },
        { title: "Desenvolvimento e carreira", type: "career_development" },
        { title: "Feedback e reconhecimento", type: "feedback" },
        { title: "Próximos passos", type: "action_items" },
      ],
      usage: 45,
    },
    {
      id: "t2",
      name: "Feedback 360°",
      description: "Template para sessões de feedback estruturado",
      duration: 45,
      sections: [
        { title: "Autoavaliação", type: "self_assessment" },
        { title: "Pontos fortes", type: "strengths" },
        { title: "Áreas de melhoria", type: "improvement_areas" },
        { title: "Plano de ação", type: "action_plan" },
      ],
      usage: 28,
    },
    {
      id: "t3",
      name: "Desenvolvimento de Carreira",
      description: "Foco em crescimento profissional e objetivos",
      duration: 75,
      sections: [
        { title: "Objetivos de carreira", type: "career_goals" },
        { title: "Competências a desenvolver", type: "skills_development" },
        { title: "Oportunidades internas", type: "internal_opportunities" },
        { title: "Plano de desenvolvimento", type: "development_plan" },
      ],
      usage: 22,
    },
  ]

  // Analytics data
  const meetingFrequency = [
    { month: "Jul", meetings: 45, satisfaction: 4.2 },
    { month: "Ago", meetings: 52, satisfaction: 4.4 },
    { month: "Set", meetings: 48, satisfaction: 4.3 },
    { month: "Out", meetings: 61, satisfaction: 4.6 },
    { month: "Nov", meetings: 55, satisfaction: 4.5 },
    { month: "Dez", meetings: 38, satisfaction: 4.7 },
  ]

  const feedbackTrends = [
    { category: "Performance", avg: 4.3, trend: "+0.2" },
    { category: "Colaboração", avg: 4.5, trend: "+0.1" },
    { category: "Liderança", avg: 4.1, trend: "+0.3" },
    { category: "Comunicação", avg: 4.2, trend: "-0.1" },
    { category: "Inovação", avg: 4.4, trend: "+0.2" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-green-100 text-green-800"
      case "needs_reschedule":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "scheduled":
        return "Agendado"
      case "needs_reschedule":
        return "Reagendar"
      case "completed":
        return "Concluído"
      case "cancelled":
        return "Cancelado"
      default:
        return "Pendente"
    }
  }

  const getPreparationColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600"
      case "pending":
        return "text-yellow-600"
      case "not_started":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getFeedbackTypeLabel = (type: string) => {
    switch (type) {
      case "360_feedback":
        return "Feedback 360°"
      case "peer_feedback":
        return "Feedback de Pares"
      case "upward_feedback":
        return "Feedback Ascendente"
      case "downward_feedback":
        return "Feedback Descendente"
      default:
        return "Feedback"
    }
  }

  const openDialog = (type: string) => {
    setDialogType(type)
    setIsDialogOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Sistema de 1:1 e Feedback</h1>
            <p className="text-muted-foreground">Reuniões estruturadas e feedback contínuo para desenvolvimento</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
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
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Relatório
            </Button>
            <Button onClick={() => openDialog("schedule")}>
              <Plus className="h-4 w-4 mr-2" />
              Agendar 1:1
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">1:1s Este Mês</p>
                  <p className="text-2xl font-bold">38</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Satisfação Média</p>
                  <p className="text-2xl font-bold text-green-600">4.7</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <Star className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Feedbacks Dados</p>
                  <p className="text-2xl font-bold text-purple-600">156</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <MessageCircle className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Action Items</p>
                  <p className="text-2xl font-bold text-orange-600">23</p>
                </div>
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Target className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="meetings">Reuniões 1:1</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Meeting Frequency Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Frequência de Reuniões
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={meetingFrequency}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="meetings" fill="#3B82F6" name="Reuniões" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Satisfaction Trend */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    Satisfação com 1:1s
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={meetingFrequency}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[3.5, 5]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="satisfaction" stroke="#10B981" strokeWidth={3} name="Satisfação" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Meetings */}
            <Card>
              <CardHeader>
                <CardTitle>Próximas Reuniões 1:1</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingOneOnOnes.slice(0, 3).map((meeting) => (
                    <div key={meeting.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>
                              {meeting.employee
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold">{meeting.employee}</h4>
                            <p className="text-sm text-muted-foreground">
                              {meeting.role} • {meeting.department}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(meeting.status)}>{getStatusLabel(meeting.status)}</Badge>
                          <div className="text-right text-sm">
                            <p className="font-medium">
                              {new Date(meeting.date).toLocaleDateString("pt-BR")} às {meeting.time}
                            </p>
                            <p className="text-muted-foreground">{meeting.duration} min</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Última reunião</p>
                          <p className="font-medium">{new Date(meeting.lastMeeting).toLocaleDateString("pt-BR")}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Frequência</p>
                          <p className="font-medium">{meeting.frequency === "monthly" ? "Mensal" : "Quinzenal"}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Preparação</p>
                          <p className={`font-medium ${getPreparationColor(meeting.preparationStatus)}`}>
                            {meeting.preparationStatus === "completed"
                              ? "Concluída"
                              : meeting.preparationStatus === "pending"
                                ? "Pendente"
                                : "Não iniciada"}
                          </p>
                        </div>
                      </div>

                      <div className="mb-3">
                        <p className="text-sm text-muted-foreground mb-2">Tópicos da agenda:</p>
                        <div className="flex flex-wrap gap-1">
                          {meeting.topics.map((topic, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          Ver Agenda
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Editar
                        </Button>
                        <Button size="sm">
                          <Calendar className="h-4 w-4 mr-1" />
                          Iniciar Reunião
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Feedback Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Tendências de Feedback
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {feedbackTrends.map((trend, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="font-medium">{trend.category}</span>
                      <div className="flex items-center gap-3">
                        <Progress value={trend.avg * 20} className="w-24 h-2" />
                        <span className="font-bold w-8">{trend.avg}</span>
                        <span
                          className={`text-sm font-medium ${
                            trend.trend.startsWith("+") ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {trend.trend}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="meetings" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Reuniões 1:1</h2>
              <Button onClick={() => openDialog("schedule")}>
                <Plus className="h-4 w-4 mr-2" />
                Agendar Nova Reunião
              </Button>
            </div>

            <div className="space-y-4">
              {upcomingOneOnOnes.map((meeting) => (
                <Card key={meeting.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback>
                            {meeting.employee
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-lg font-semibold">{meeting.employee}</h3>
                          <p className="text-muted-foreground">
                            {meeting.role} • {meeting.department}
                          </p>
                          <p className="text-sm text-muted-foreground">Gerente: {meeting.manager}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(meeting.status)}>{getStatusLabel(meeting.status)}</Badge>
                        <p className="text-sm font-medium mt-2">
                          {new Date(meeting.date).toLocaleDateString("pt-BR")} às {meeting.time}
                        </p>
                        <p className="text-sm text-muted-foreground">{meeting.duration} minutos</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Última reunião</p>
                        <p className="font-medium">{new Date(meeting.lastMeeting).toLocaleDateString("pt-BR")}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Frequência</p>
                        <p className="font-medium">{meeting.frequency === "monthly" ? "Mensal" : "Quinzenal"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Preparação</p>
                        <div className="flex items-center gap-2">
                          {meeting.preparationStatus === "completed" ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-yellow-600" />
                          )}
                          <span className={`text-sm ${getPreparationColor(meeting.preparationStatus)}`}>
                            {meeting.preparationStatus === "completed"
                              ? "Concluída"
                              : meeting.preparationStatus === "pending"
                                ? "Pendente"
                                : "Não iniciada"}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <p className="font-medium">{getStatusLabel(meeting.status)}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium mb-2">Agenda da Reunião</h4>
                      <div className="space-y-2">
                        {meeting.topics.map((topic, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="text-sm">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver Histórico
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-1" />
                        Editar Agenda
                      </Button>
                      <Button size="sm" variant="outline">
                        <Bell className="h-4 w-4 mr-1" />
                        Lembrete
                      </Button>
                      <Button size="sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        {meeting.status === "scheduled" ? "Iniciar Reunião" : "Reagendar"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="feedback" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Sistema de Feedback</h2>
              <Button onClick={() => openDialog("feedback")}>
                <Plus className="h-4 w-4 mr-2" />
                Dar Feedback
              </Button>
            </div>

            <div className="space-y-4">
              {feedbackHistory.map((feedback) => (
                <Card key={feedback.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback>
                            {feedback.from
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{feedback.from}</h4>
                          <p className="text-sm text-muted-foreground">para {feedback.to}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(feedback.date).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{getFeedbackTypeLabel(feedback.type)}</Badge>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="font-bold">{feedback.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm mb-3">{feedback.message}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {feedback.tags.map((tag, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {feedback.actionItems.length > 0 && (
                      <div className="border-t pt-4">
                        <h5 className="font-medium mb-2">Action Items</h5>
                        <div className="space-y-1">
                          {feedback.actionItems.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <Target className="h-3 w-3 text-primary" />
                              <span className="text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Templates de Reunião</h2>
              <Button onClick={() => openDialog("template")}>
                <Plus className="h-4 w-4 mr-2" />
                Novo Template
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {meetingTemplates.map((template) => (
                <Card key={template.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{template.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Duração: {template.duration} min</span>
                      <span>Usado {template.usage}x</span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Seções do Template</h4>
                      {template.sections.slice(0, 4).map((section, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span>{section.title}</span>
                        </div>
                      ))}
                      {template.sections.length > 4 && (
                        <p className="text-xs text-muted-foreground">+{template.sections.length - 4} seções</p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Eye className="h-4 w-4 mr-1" />
                        Visualizar
                      </Button>
                      <Button size="sm" className="flex-1">
                        <Plus className="h-4 w-4 mr-1" />
                        Usar Template
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Meeting Analytics */}
              <Card>
                <CardHeader>
                  <CardTitle>Analytics de Reuniões</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Taxa de Comparecimento</span>
                      <div className="flex items-center gap-2">
                        <Progress value={94} className="w-20 h-2" />
                        <span className="font-bold">94%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Reuniões no Prazo</span>
                      <div className="flex items-center gap-2">
                        <Progress value={87} className="w-20 h-2" />
                        <span className="font-bold">87%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Preparação Completa</span>
                      <div className="flex items-center gap-2">
                        <Progress value={76} className="w-20 h-2" />
                        <span className="font-bold">76%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Action Items Concluídos</span>
                      <div className="flex items-center gap-2">
                        <Progress value={82} className="w-20 h-2" />
                        <span className="font-bold">82%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Feedback Analytics */}
              <Card>
                <CardHeader>
                  <CardTitle>Analytics de Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">4.4</div>
                      <div className="text-sm text-muted-foreground">Rating Médio Geral</div>
                    </div>
                    <div className="space-y-2">
                      {[
                        { stars: 5, count: 45, percentage: 65 },
                        { stars: 4, count: 18, percentage: 26 },
                        { stars: 3, count: 5, percentage: 7 },
                        { stars: 2, count: 1, percentage: 1 },
                        { stars: 1, count: 1, percentage: 1 },
                      ].map((rating) => (
                        <div key={rating.stars} className="flex items-center gap-2 text-sm">
                          <span className="w-8">{rating.stars}★</span>
                          <Progress value={rating.percentage} className="flex-1 h-2" />
                          <span className="w-8 text-right">{rating.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Department Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Performance por Departamento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { dept: "TI", meetings: 15, satisfaction: 4.6, feedback: 45 },
                    { dept: "Marketing", meetings: 8, satisfaction: 4.5, feedback: 28 },
                    { dept: "Vendas", meetings: 12, satisfaction: 4.3, feedback: 38 },
                    { dept: "Design", meetings: 6, satisfaction: 4.7, feedback: 22 },
                    { dept: "RH", meetings: 4, satisfaction: 4.4, feedback: 15 },
                  ].map((dept) => (
                    <div key={dept.dept} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{dept.dept}</h4>
                        <Badge variant="outline">{dept.meetings} reuniões</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Satisfação: </span>
                          <span className="font-medium">{dept.satisfaction}/5.0</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Feedbacks: </span>
                          <span className="font-medium">{dept.feedback}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Dialog for Actions */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>
                {dialogType === "schedule"
                  ? "Agendar Reunião 1:1"
                  : dialogType === "feedback"
                    ? "Dar Feedback"
                    : "Novo Template"}
              </DialogTitle>
              <DialogDescription>
                {dialogType === "schedule"
                  ? "Configure uma nova reunião individual"
                  : dialogType === "feedback"
                    ? "Forneça feedback estruturado"
                    : "Crie um template personalizado"}
              </DialogDescription>
            </DialogHeader>

            {dialogType === "schedule" && (
              <div className="grid gap-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="employee">Funcionário</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="joao">João Silva</SelectItem>
                        <SelectItem value="ana">Ana Costa</SelectItem>
                        <SelectItem value="pedro">Pedro Santos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="template">Template</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um template" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Check-in Mensal</SelectItem>
                        <SelectItem value="feedback">Feedback 360°</SelectItem>
                        <SelectItem value="career">Desenvolvimento de Carreira</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="date">Data</Label>
                    <Input type="date" id="date" />
                  </div>
                  <div>
                    <Label htmlFor="time">Horário</Label>
                    <Input type="time" id="time" />
                  </div>
                  <div>
                    <Label htmlFor="duration">Duração (min)</Label>
                    <Select defaultValue="60">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 min</SelectItem>
                        <SelectItem value="45">45 min</SelectItem>
                        <SelectItem value="60">60 min</SelectItem>
                        <SelectItem value="90">90 min</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="agenda">Agenda da Reunião</Label>
                  <Textarea id="agenda" placeholder="Tópicos a serem discutidos..." rows={4} />
                </div>

                <div>
                  <Label htmlFor="frequency">Frequência</Label>
                  <Select defaultValue="monthly">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Semanal</SelectItem>
                      <SelectItem value="bi-weekly">Quinzenal</SelectItem>
                      <SelectItem value="monthly">Mensal</SelectItem>
                      <SelectItem value="quarterly">Trimestral</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {dialogType === "feedback" && (
              <div className="grid gap-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="recipient">Para</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="joao">João Silva</SelectItem>
                        <SelectItem value="ana">Ana Costa</SelectItem>
                        <SelectItem value="pedro">Pedro Santos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="type">Tipo de Feedback</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="360">Feedback 360°</SelectItem>
                        <SelectItem value="peer">Feedback de Pares</SelectItem>
                        <SelectItem value="upward">Feedback Ascendente</SelectItem>
                        <SelectItem value="downward">Feedback Descendente</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Categoria</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="performance">Performance</SelectItem>
                        <SelectItem value="collaboration">Colaboração</SelectItem>
                        <SelectItem value="leadership">Liderança</SelectItem>
                        <SelectItem value="communication">Comunicação</SelectItem>
                        <SelectItem value="innovation">Inovação</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="rating">Avaliação (1-5)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 - Excelente</SelectItem>
                        <SelectItem value="4">4 - Muito Bom</SelectItem>
                        <SelectItem value="3">3 - Bom</SelectItem>
                        <SelectItem value="2">2 - Regular</SelectItem>
                        <SelectItem value="1">1 - Precisa Melhorar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">Feedback</Label>
                  <Textarea id="message" placeholder="Compartilhe seu feedback..." rows={4} />
                </div>

                <div>
                  <Label htmlFor="tags">Tags</Label>
                  <Input id="tags" placeholder="Ex: liderança, comunicação, técnico (separadas por vírgula)" />
                </div>

                <div>
                  <Label htmlFor="actions">Action Items (opcional)</Label>
                  <Textarea id="actions" placeholder="Ações recomendadas..." rows={3} />
                </div>
              </div>
            )}

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button>
                {dialogType === "schedule"
                  ? "Agendar Reunião"
                  : dialogType === "feedback"
                    ? "Enviar Feedback"
                    : "Criar Template"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}

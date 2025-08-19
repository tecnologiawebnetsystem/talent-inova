"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Play, Clock, Filter, CheckCircle } from "lucide-react"

export default function MinhasAtividadesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProject, setSelectedProject] = useState("all")
  const [activeActivity, setActiveActivity] = useState<string | null>(null)

  const activities = [
    {
      id: "1",
      name: "Desenvolvimento de Software",
      project: "Sistema ERP",
      description: "Desenvolvimento de novas funcionalidades",
      estimatedTime: "4h",
      priority: "Alta",
      status: "Disponível",
    },
    {
      id: "2",
      name: "Análise de Requisitos",
      project: "Portal Cliente",
      description: "Levantamento e análise de requisitos",
      estimatedTime: "2h",
      priority: "Média",
      status: "Disponível",
    },
    {
      id: "3",
      name: "Testes de Sistema",
      project: "Sistema ERP",
      description: "Execução de testes funcionais",
      estimatedTime: "3h",
      priority: "Alta",
      status: "Em Andamento",
    },
    {
      id: "4",
      name: "Documentação Técnica",
      project: "API Gateway",
      description: "Criação de documentação técnica",
      estimatedTime: "1h 30m",
      priority: "Baixa",
      status: "Disponível",
    },
    {
      id: "5",
      name: "Reunião de Equipe",
      project: "Geral",
      description: "Reunião semanal da equipe",
      estimatedTime: "1h",
      priority: "Média",
      status: "Agendada",
    },
  ]

  const filteredActivities = activities.filter((activity) => {
    const matchesSearch =
      activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesProject = selectedProject === "all" || activity.project === selectedProject
    return matchesSearch && matchesProject
  })

  const handleStartActivity = (activityId: string) => {
    setActiveActivity(activityId)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Alta":
        return "bg-red-100 text-red-800"
      case "Média":
        return "bg-yellow-100 text-yellow-800"
      case "Baixa":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Disponível":
        return "bg-blue-100 text-blue-800"
      case "Em Andamento":
        return "bg-orange-100 text-orange-800"
      case "Agendada":
        return "bg-purple-100 text-purple-800"
      case "Concluída":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Minhas Atividades</h1>
          <p className="text-gray-600">Selecione e gerencie suas atividades de trabalho</p>
        </div>

        {/* Atividade Atual */}
        {activeActivity && (
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <CheckCircle className="w-5 h-5" />
                Atividade Ativa
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{activities.find((a) => a.id === activeActivity)?.name}</p>
                  <p className="text-sm text-gray-600">{activities.find((a) => a.id === activeActivity)?.project}</p>
                </div>
                <Button variant="outline" size="sm">
                  Pausar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filtros */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filtros
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Buscar atividades..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={selectedProject} onValueChange={setSelectedProject}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Projeto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os Projetos</SelectItem>
                  <SelectItem value="Sistema ERP">Sistema ERP</SelectItem>
                  <SelectItem value="Portal Cliente">Portal Cliente</SelectItem>
                  <SelectItem value="API Gateway">API Gateway</SelectItem>
                  <SelectItem value="Geral">Geral</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Atividades */}
        <div className="grid gap-4">
          {filteredActivities.map((activity) => (
            <Card key={activity.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{activity.name}</h3>
                      <Badge className={getPriorityColor(activity.priority)}>{activity.priority}</Badge>
                      <Badge className={getStatusColor(activity.status)}>{activity.status}</Badge>
                    </div>
                    <p className="text-gray-600 mb-2">{activity.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {activity.estimatedTime}
                      </span>
                      <span>Projeto: {activity.project}</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    {activity.status === "Disponível" && (
                      <Button
                        onClick={() => handleStartActivity(activity.id)}
                        disabled={activeActivity !== null}
                        className="bg-primary hover:bg-primary/90"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Iniciar
                      </Button>
                    )}
                    {activity.status === "Em Andamento" && (
                      <Button variant="outline" disabled>
                        Em Andamento
                      </Button>
                    )}
                    {activity.status === "Agendada" && (
                      <Button variant="secondary" disabled>
                        Agendada
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500">Nenhuma atividade encontrada com os filtros aplicados.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}

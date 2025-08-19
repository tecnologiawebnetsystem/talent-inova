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
  Search,
  Calendar,
  Clock,
  Target,
  CheckCircle,
  Eye,
  MessageSquare,
  FileText,
  BarChart3,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function MeusProjetosPage() {
  const [activeTab, setActiveTab] = useState("meus-projetos")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("todos")

  // Mock data para projetos do funcionário
  const meusProjetosData = [
    {
      id: "1",
      nome: "Sistema de Gestão Hospitalar",
      descricao: "Desenvolvimento do módulo de pacientes",
      status: "em-andamento",
      prioridade: "alta",
      progresso: 75,
      prazo: new Date("2024-06-30"),
      cliente: "Hospital São Lucas",
      minhaFuncao: "Desenvolvedor Frontend",
      horasEstimadas: 120,
      horasGastas: 90,
      tarefasPendentes: 3,
      tarefasConcluidas: 12,
    },
    {
      id: "2",
      nome: "Consultoria em Processos",
      descricao: "Análise de processos operacionais",
      status: "em-andamento",
      prioridade: "media",
      progresso: 45,
      prazo: new Date("2024-05-15"),
      cliente: "Indústria ABC",
      minhaFuncao: "Analista de Processos",
      horasEstimadas: 80,
      horasGastas: 36,
      tarefasPendentes: 8,
      tarefasConcluidas: 5,
    },
    {
      id: "3",
      nome: "Treinamento Corporativo",
      descricao: "Desenvolvimento de material didático",
      status: "concluido",
      prioridade: "baixa",
      progresso: 100,
      prazo: new Date("2024-01-31"),
      cliente: "Empresa XYZ",
      minhaFuncao: "Designer Instrucional",
      horasEstimadas: 60,
      horasGastas: 58,
      tarefasPendentes: 0,
      tarefasConcluidas: 15,
    },
  ]

  const minhasTarefas = [
    {
      id: "1",
      titulo: "Implementar tela de cadastro de pacientes",
      projeto: "Sistema de Gestão Hospitalar",
      status: "em-andamento",
      prioridade: "alta",
      prazo: new Date("2024-12-15"),
      progresso: 80,
    },
    {
      id: "2",
      titulo: "Revisar documentação de processos",
      projeto: "Consultoria em Processos",
      status: "pendente",
      prioridade: "media",
      prazo: new Date("2024-12-20"),
      progresso: 0,
    },
    {
      id: "3",
      titulo: "Criar apresentação final",
      projeto: "Treinamento Corporativo",
      status: "concluido",
      prioridade: "baixa",
      prazo: new Date("2024-11-30"),
      progresso: 100,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "em-andamento":
        return "bg-blue-100 text-blue-800"
      case "concluido":
        return "bg-green-100 text-green-800"
      case "pausado":
        return "bg-yellow-100 text-yellow-800"
      case "pendente":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (prioridade: string) => {
    switch (prioridade) {
      case "alta":
        return "bg-red-100 text-red-800"
      case "media":
        return "bg-yellow-100 text-yellow-800"
      case "baixa":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredProjects = meusProjetosData.filter((projeto) => {
    const matchesSearch = projeto.nome.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "todos" || projeto.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Meus Projetos</h1>
            <p className="text-muted-foreground">Acompanhe seus projetos, tarefas e progresso</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Relatório Pessoal
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Métricas
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FolderOpen className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Projetos Ativos</p>
                  <p className="text-2xl font-bold">
                    {meusProjetosData.filter((p) => p.status === "em-andamento").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tarefas Concluídas</p>
                  <p className="text-2xl font-bold">
                    {meusProjetosData.reduce((sum, p) => sum + p.tarefasConcluidas, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Horas Trabalhadas</p>
                  <p className="text-2xl font-bold">{meusProjetosData.reduce((sum, p) => sum + p.horasGastas, 0)}h</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Target className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Taxa de Conclusão</p>
                  <p className="text-2xl font-bold">87%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="meus-projetos">Meus Projetos</TabsTrigger>
            <TabsTrigger value="minhas-tarefas">Minhas Tarefas</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
          </TabsList>

          <TabsContent value="meus-projetos" className="space-y-6">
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
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos Status</SelectItem>
                  <SelectItem value="em-andamento">Em Andamento</SelectItem>
                  <SelectItem value="concluido">Concluído</SelectItem>
                  <SelectItem value="pausado">Pausado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredProjects.map((projeto) => (
                <Card key={projeto.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <h3 className="font-semibold text-lg">{projeto.nome}</h3>
                        <p className="text-sm text-muted-foreground">{projeto.descricao}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Badge className={getStatusColor(projeto.status)}>
                        {projeto.status === "em-andamento"
                          ? "Em Andamento"
                          : projeto.status === "concluido"
                            ? "Concluído"
                            : "Pausado"}
                      </Badge>
                      <Badge className={getPriorityColor(projeto.prioridade)}>
                        {projeto.prioridade === "alta" ? "Alta" : projeto.prioridade === "media" ? "Média" : "Baixa"}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progresso</span>
                        <span>{projeto.progresso}%</span>
                      </div>
                      <Progress value={projeto.progresso} className="h-2" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Cliente</p>
                        <p className="font-medium">{projeto.cliente}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Minha Função</p>
                        <p className="font-medium">{projeto.minhaFuncao}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {projeto.horasGastas}h / {projeto.horasEstimadas}h
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {projeto.tarefasConcluidas}/{projeto.tarefasConcluidas + projeto.tarefasPendentes}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Detalhes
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

          <TabsContent value="minhas-tarefas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Minhas Tarefas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {minhasTarefas.map((tarefa) => (
                    <div key={tarefa.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{tarefa.titulo}</h4>
                          <Badge className={getStatusColor(tarefa.status)}>
                            {tarefa.status === "em-andamento"
                              ? "Em Andamento"
                              : tarefa.status === "concluido"
                                ? "Concluído"
                                : "Pendente"}
                          </Badge>
                          <Badge className={getPriorityColor(tarefa.prioridade)}>
                            {tarefa.prioridade === "alta" ? "Alta" : tarefa.prioridade === "media" ? "Média" : "Baixa"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{tarefa.projeto}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Prazo: {tarefa.prazo.toLocaleDateString("pt-BR")}</span>
                          <span>Progresso: {tarefa.progresso}%</span>
                        </div>
                        <Progress value={tarefa.progresso} className="h-1" />
                      </div>
                      <div className="flex gap-2">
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

          <TabsContent value="historico" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Histórico de Projetos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {meusProjetosData
                    .filter((p) => p.status === "concluido")
                    .map((projeto) => (
                      <div key={projeto.id} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div className="flex-1">
                          <h4 className="font-medium">{projeto.nome}</h4>
                          <p className="text-sm text-muted-foreground">{projeto.cliente}</p>
                          <p className="text-xs text-muted-foreground">
                            Concluído em {projeto.prazo.toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                        <div className="text-right text-sm">
                          <p className="font-medium">{projeto.horasGastas}h trabalhadas</p>
                          <p className="text-muted-foreground">{projeto.tarefasConcluidas} tarefas</p>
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

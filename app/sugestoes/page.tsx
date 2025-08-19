"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Lightbulb, Plus, TrendingUp, MessageSquare, ThumbsUp, Eye } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function SugestoesPage() {
  const [activeTab, setActiveTab] = useState("todas")
  const [isSugestaoOpen, setIsSugestaoOpen] = useState(false)
  const [categoriaFilter, setCategoriaFilter] = useState("todas")
  const [statusFilter, setStatusFilter] = useState("todos")

  const sugestoesData = [
    {
      id: "1",
      titulo: "Implementar horário flexível",
      descricao: "Permitir que funcionários escolham horários de entrada e saída dentro de uma janela de tempo",
      autor: "Ana Costa",
      categoria: "Recursos Humanos",
      votos: 47,
      comentarios: 12,
      status: "Em Análise",
      data: "2024-11-20",
      prioridade: "Alta",
      departamento: "RH",
      implementacao: "Médio Prazo",
    },
    {
      id: "2",
      titulo: "Área de descanso com jogos",
      descricao: "Criar um espaço de relaxamento com jogos de mesa, videogame e poltronas confortáveis",
      autor: "Pedro Lima",
      categoria: "Bem-estar",
      votos: 32,
      comentarios: 8,
      status: "Aprovado",
      data: "2024-11-18",
      prioridade: "Média",
      departamento: "Facilities",
      implementacao: "Curto Prazo",
    },
    {
      id: "3",
      titulo: "Aplicativo interno de caronas",
      descricao: "Desenvolver app para facilitar caronas entre funcionários",
      autor: "Carlos Mendes",
      categoria: "Tecnologia",
      votos: 28,
      comentarios: 15,
      status: "Implementado",
      data: "2024-11-15",
      prioridade: "Baixa",
      departamento: "TI",
      implementacao: "Concluído",
    },
    {
      id: "4",
      titulo: "Programa de mentoria interna",
      descricao: "Criar programa onde funcionários seniores mentoram juniores",
      autor: "Maria Silva",
      categoria: "Desenvolvimento",
      votos: 41,
      comentarios: 9,
      status: "Em Desenvolvimento",
      data: "2024-11-10",
      prioridade: "Alta",
      departamento: "RH",
      implementacao: "Médio Prazo",
    },
    {
      id: "5",
      titulo: "Refeitório com mais opções veganas",
      descricao: "Ampliar cardápio com mais opções para dietas restritivas",
      autor: "João Santos",
      categoria: "Alimentação",
      votos: 23,
      comentarios: 6,
      status: "Rejeitado",
      data: "2024-11-05",
      prioridade: "Baixa",
      departamento: "Facilities",
      implementacao: "N/A",
    },
  ]

  const minhasSugestoes = [
    {
      id: "6",
      titulo: "Sistema de feedback 360°",
      descricao: "Implementar avaliações de desempenho mais completas",
      categoria: "Recursos Humanos",
      status: "Em Análise",
      votos: 15,
      data: "2024-11-22",
    },
    {
      id: "7",
      titulo: "Estacionamento coberto",
      descricao: "Cobrir área do estacionamento para proteção dos veículos",
      categoria: "Infraestrutura",
      status: "Aprovado",
      votos: 38,
      data: "2024-11-01",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Implementado":
        return "bg-green-100 text-green-800"
      case "Aprovado":
        return "bg-blue-100 text-blue-800"
      case "Em Desenvolvimento":
        return "bg-purple-100 text-purple-800"
      case "Em Análise":
        return "bg-yellow-100 text-yellow-800"
      case "Rejeitado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (prioridade: string) => {
    switch (prioridade) {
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

  const filteredSugestoes = sugestoesData.filter((sugestao) => {
    const matchesCategoria = categoriaFilter === "todas" || sugestao.categoria === categoriaFilter
    const matchesStatus = statusFilter === "todos" || sugestao.status === statusFilter
    return matchesCategoria && matchesStatus
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Caixa de Sugestões</h1>
            <p className="text-muted-foreground">Compartilhe ideias e vote nas melhores sugestões</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isSugestaoOpen} onOpenChange={setIsSugestaoOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Sugestão
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Nova Sugestão</DialogTitle>
                  <DialogDescription>Compartilhe sua ideia para melhorar o ambiente de trabalho</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="titulo">Título da Sugestão</Label>
                    <Input id="titulo" placeholder="Ex: Implementar horário flexível" />
                  </div>
                  <div>
                    <Label htmlFor="categoria">Categoria</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rh">Recursos Humanos</SelectItem>
                        <SelectItem value="tecnologia">Tecnologia</SelectItem>
                        <SelectItem value="bem-estar">Bem-estar</SelectItem>
                        <SelectItem value="infraestrutura">Infraestrutura</SelectItem>
                        <SelectItem value="alimentacao">Alimentação</SelectItem>
                        <SelectItem value="desenvolvimento">Desenvolvimento</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="descricao">Descrição</Label>
                    <Textarea id="descricao" placeholder="Descreva sua sugestão detalhadamente..." rows={4} />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsSugestaoOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsSugestaoOpen(false)}>Enviar Sugestão</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Lightbulb className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total de Sugestões</p>
                  <p className="text-2xl font-bold">{sugestoesData.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Implementadas</p>
                  <p className="text-2xl font-bold">
                    {sugestoesData.filter((s) => s.status === "Implementado").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <ThumbsUp className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total de Votos</p>
                  <p className="text-2xl font-bold">{sugestoesData.reduce((sum, s) => sum + s.votos, 0)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <MessageSquare className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Minhas Sugestões</p>
                  <p className="text-2xl font-bold">{minhasSugestoes.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="todas">Todas as Sugestões</TabsTrigger>
            <TabsTrigger value="minhas">Minhas Sugestões</TabsTrigger>
            <TabsTrigger value="ranking">Ranking</TabsTrigger>
          </TabsList>

          <TabsContent value="todas" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="flex gap-2">
                <Select value={categoriaFilter} onValueChange={setCategoriaFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas Categorias</SelectItem>
                    <SelectItem value="Recursos Humanos">Recursos Humanos</SelectItem>
                    <SelectItem value="Tecnologia">Tecnologia</SelectItem>
                    <SelectItem value="Bem-estar">Bem-estar</SelectItem>
                    <SelectItem value="Infraestrutura">Infraestrutura</SelectItem>
                    <SelectItem value="Alimentação">Alimentação</SelectItem>
                    <SelectItem value="Desenvolvimento">Desenvolvimento</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos Status</SelectItem>
                    <SelectItem value="Em Análise">Em Análise</SelectItem>
                    <SelectItem value="Aprovado">Aprovado</SelectItem>
                    <SelectItem value="Em Desenvolvimento">Em Desenvolvimento</SelectItem>
                    <SelectItem value="Implementado">Implementado</SelectItem>
                    <SelectItem value="Rejeitado">Rejeitado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Suggestions List */}
            <div className="space-y-4">
              {filteredSugestoes.map((sugestao) => (
                <Card key={sugestao.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="space-y-2">
                        <h3 className="font-bold text-lg">{sugestao.titulo}</h3>
                        <p className="text-muted-foreground">{sugestao.descricao}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>Por {sugestao.autor}</span>
                          <span>•</span>
                          <span>{sugestao.categoria}</span>
                          <span>•</span>
                          <span>{new Date(sugestao.data).toLocaleDateString("pt-BR")}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge className={getStatusColor(sugestao.status)}>{sugestao.status}</Badge>
                        <Badge className={getPriorityColor(sugestao.prioridade)}>{sugestao.prioridade}</Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <ThumbsUp className="h-4 w-4 text-green-600" />
                          <span className="font-semibold">{sugestao.votos} votos</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4 text-blue-600" />
                          <span>{sugestao.comentarios} comentários</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <span>
                            {sugestao.departamento} • {sugestao.implementacao}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <ThumbsUp className="h-4 w-4 mr-2" />
                          Votar
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Comentar
                        </Button>
                        <Button size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Ver Detalhes
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="minhas" className="space-y-6">
            <div className="space-y-4">
              {minhasSugestoes.map((sugestao) => (
                <Card key={sugestao.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="space-y-2">
                        <h3 className="font-bold text-lg">{sugestao.titulo}</h3>
                        <p className="text-muted-foreground">{sugestao.descricao}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{sugestao.categoria}</span>
                          <span>•</span>
                          <span>{new Date(sugestao.data).toLocaleDateString("pt-BR")}</span>
                        </div>
                      </div>
                      <Badge className={getStatusColor(sugestao.status)}>{sugestao.status}</Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <ThumbsUp className="h-4 w-4 text-green-600" />
                          <span className="font-semibold">{sugestao.votos} votos</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Editar
                        </Button>
                        <Button size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Ver Detalhes
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ranking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Ranking das Sugestões Mais Votadas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sugestoesData
                    .sort((a, b) => b.votos - a.votos)
                    .slice(0, 10)
                    .map((sugestao, index) => (
                      <div key={sugestao.id} className="flex items-center gap-4 p-4 border rounded-lg">
                        <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full font-bold">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{sugestao.titulo}</h4>
                          <p className="text-sm text-muted-foreground">
                            {sugestao.autor} • {sugestao.categoria}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg">{sugestao.votos}</div>
                          <div className="text-sm text-muted-foreground">votos</div>
                        </div>
                        <Badge className={getStatusColor(sugestao.status)}>{sugestao.status}</Badge>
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

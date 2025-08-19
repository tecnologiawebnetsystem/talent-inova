"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Ticket, Clock, CheckCircle, XCircle, AlertCircle, MessageSquare, Plus, Search, Eye } from "lucide-react"

export default function MeusChamadosPage() {
  const [activeTab, setActiveTab] = useState("todos")
  const [statusFilter, setStatusFilter] = useState("todos")
  const [categoriaFilter, setCategoriaFilter] = useState("todas")

  const chamados = [
    {
      id: "CH-2024-001",
      titulo: "Problema no sistema de ponto",
      categoria: "TI",
      prioridade: "Alta",
      status: "Em Andamento",
      dataAbertura: "15/12/2024",
      dataUltimaAtualizacao: "16/12/2024",
      responsavel: "Suporte TI",
      descricao: "Sistema de ponto não está registrando entrada corretamente",
      respostas: 3,
    },
    {
      id: "CH-2024-002",
      titulo: "Solicitação de novo equipamento",
      categoria: "Recursos",
      prioridade: "Média",
      status: "Aguardando Aprovação",
      dataAbertura: "12/12/2024",
      dataUltimaAtualizacao: "13/12/2024",
      responsavel: "RH",
      descricao: "Necessito de um monitor adicional para melhor produtividade",
      respostas: 1,
    },
    {
      id: "CH-2024-003",
      titulo: "Dúvida sobre benefícios",
      categoria: "RH",
      prioridade: "Baixa",
      status: "Resolvido",
      dataAbertura: "08/12/2024",
      dataUltimaAtualizacao: "09/12/2024",
      responsavel: "Ana Costa - RH",
      descricao: "Gostaria de entender melhor os benefícios do plano de saúde",
      respostas: 5,
    },
    {
      id: "CH-2024-004",
      titulo: "Acesso negado ao sistema financeiro",
      categoria: "TI",
      prioridade: "Alta",
      status: "Cancelado",
      dataAbertura: "05/12/2024",
      dataUltimaAtualizacao: "06/12/2024",
      responsavel: "Suporte TI",
      descricao: "Não consigo acessar o módulo financeiro do sistema",
      respostas: 2,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolvido":
        return "bg-green-100 text-green-800"
      case "Em Andamento":
        return "bg-blue-100 text-blue-800"
      case "Aguardando Aprovação":
        return "bg-yellow-100 text-yellow-800"
      case "Cancelado":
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Resolvido":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Em Andamento":
        return <Clock className="h-4 w-4 text-blue-600" />
      case "Aguardando Aprovação":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "Cancelado":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Ticket className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredChamados = chamados.filter((chamado) => {
    const matchesStatus = statusFilter === "todos" || chamado.status === statusFilter
    const matchesCategoria = categoriaFilter === "todas" || chamado.categoria === categoriaFilter
    return matchesStatus && matchesCategoria
  })

  const chamadosStats = {
    total: chamados.length,
    emAndamento: chamados.filter((c) => c.status === "Em Andamento").length,
    resolvidos: chamados.filter((c) => c.status === "Resolvido").length,
    aguardando: chamados.filter((c) => c.status === "Aguardando Aprovação").length,
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Meus Chamados</h1>
            <p className="text-muted-foreground">Acompanhe o status dos seus chamados de suporte</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Novo Chamado
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Ticket className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="text-2xl font-bold">{chamadosStats.total}</p>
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
                  <p className="text-sm text-muted-foreground">Em Andamento</p>
                  <p className="text-2xl font-bold">{chamadosStats.emAndamento}</p>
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
                  <p className="text-sm text-muted-foreground">Resolvidos</p>
                  <p className="text-2xl font-bold">{chamadosStats.resolvidos}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Aguardando</p>
                  <p className="text-2xl font-bold">{chamadosStats.aguardando}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar chamados..." className="pl-10 w-64" />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos Status</SelectItem>
                <SelectItem value="Em Andamento">Em Andamento</SelectItem>
                <SelectItem value="Aguardando Aprovação">Aguardando</SelectItem>
                <SelectItem value="Resolvido">Resolvido</SelectItem>
                <SelectItem value="Cancelado">Cancelado</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoriaFilter} onValueChange={setCategoriaFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas Categorias</SelectItem>
                <SelectItem value="TI">TI</SelectItem>
                <SelectItem value="RH">RH</SelectItem>
                <SelectItem value="Recursos">Recursos</SelectItem>
                <SelectItem value="Financeiro">Financeiro</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Chamados List */}
        <div className="space-y-4">
          {filteredChamados.map((chamado) => (
            <Card key={chamado.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-lg">{chamado.titulo}</h3>
                      <Badge variant="outline" className="text-xs">
                        {chamado.id}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{chamado.descricao}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Categoria: {chamado.categoria}</span>
                      <span>•</span>
                      <span>Responsável: {chamado.responsavel}</span>
                      <span>•</span>
                      <span>Aberto em: {chamado.dataAbertura}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 items-end">
                    <Badge className={getStatusColor(chamado.status)}>
                      {getStatusIcon(chamado.status)}
                      <span className="ml-1">{chamado.status}</span>
                    </Badge>
                    <Badge className={getPriorityColor(chamado.prioridade)}>{chamado.prioridade}</Badge>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MessageSquare className="h-4 w-4" />
                      <span>{chamado.respostas} respostas</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Última atualização: {chamado.dataUltimaAtualizacao}
                    </div>
                  </div>
                  <div className="flex gap-2">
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

        {filteredChamados.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nenhum chamado encontrado</h3>
              <p className="text-muted-foreground mb-4">Não há chamados que correspondam aos filtros selecionados.</p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Abrir Primeiro Chamado
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}

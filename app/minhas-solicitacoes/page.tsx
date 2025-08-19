"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, MessageSquare, Search } from "lucide-react"

export default function MinhasSolicitacoesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("todas")

  const solicitacoes = [
    {
      id: 1,
      tipo: "Férias",
      descricao: "Solicitação de férias de 15 dias",
      dataInicio: "2024-03-01",
      dataFim: "2024-03-15",
      dataSolicitacao: "2024-01-15",
      status: "aprovada",
      aprovador: "Maria Silva",
      observacoes: "Aprovado conforme planejamento anual",
    },
    {
      id: 2,
      tipo: "Licença Médica",
      descricao: "Licença médica por 3 dias",
      dataInicio: "2024-02-10",
      dataFim: "2024-02-12",
      dataSolicitacao: "2024-02-08",
      status: "pendente",
      aprovador: "João Santos",
      observacoes: "",
    },
    {
      id: 3,
      tipo: "Adiantamento Salarial",
      descricao: "Adiantamento de 40% do salário",
      valor: "R$ 2.400,00",
      dataSolicitacao: "2024-01-20",
      status: "rejeitada",
      aprovador: "Carlos Lima",
      observacoes: "Limite mensal de adiantamentos já atingido",
    },
    {
      id: 4,
      tipo: "Home Office",
      descricao: "Trabalho remoto por 2 dias",
      dataInicio: "2024-02-15",
      dataFim: "2024-02-16",
      dataSolicitacao: "2024-02-10",
      status: "aprovada",
      aprovador: "Ana Costa",
      observacoes: "Aprovado para os dias solicitados",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "aprovada":
        return "bg-green-100 text-green-800"
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "rejeitada":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "aprovada":
        return "✓"
      case "pendente":
        return "⏳"
      case "rejeitada":
        return "✗"
      default:
        return "?"
    }
  }

  const filteredSolicitacoes = solicitacoes.filter((sol) => {
    const matchesSearch =
      sol.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sol.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "todas" || sol.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Minhas Solicitações</h1>
          <p className="text-muted-foreground">Acompanhe o status de suas solicitações</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">Aprovadas</span>
              </div>
              <p className="text-2xl font-bold text-green-600">2</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-sm font-medium">Pendentes</span>
              </div>
              <p className="text-2xl font-bold text-yellow-600">1</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-sm font-medium">Rejeitadas</span>
              </div>
              <p className="text-2xl font-bold text-red-600">1</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium">Total</span>
              </div>
              <p className="text-2xl font-bold text-blue-600">4</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Solicitações</CardTitle>
            <CardDescription>Visualize e acompanhe suas solicitações</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar solicitações..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border rounded-md"
              >
                <option value="todas">Todas</option>
                <option value="pendente">Pendentes</option>
                <option value="aprovada">Aprovadas</option>
                <option value="rejeitada">Rejeitadas</option>
              </select>
            </div>

            <div className="space-y-4">
              {filteredSolicitacoes.map((sol) => (
                <Card key={sol.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{sol.tipo}</h3>
                          <Badge className={getStatusColor(sol.status)}>
                            {getStatusIcon(sol.status)} {sol.status}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{sol.descricao}</p>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Solicitado em {sol.dataSolicitacao}
                          </div>
                          {sol.dataInicio && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {sol.dataInicio} a {sol.dataFim}
                            </div>
                          )}
                          {sol.valor && (
                            <div className="flex items-center gap-1">
                              <span className="font-medium">{sol.valor}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1 text-sm">
                          <User className="h-4 w-4" />
                          <span>Aprovador: {sol.aprovador}</span>
                        </div>

                        {sol.observacoes && (
                          <div className="flex items-start gap-1 text-sm">
                            <MessageSquare className="h-4 w-4 mt-0.5" />
                            <span>{sol.observacoes}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Ver Detalhes
                        </Button>
                        {sol.status === "pendente" && (
                          <Button variant="destructive" size="sm">
                            Cancelar
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

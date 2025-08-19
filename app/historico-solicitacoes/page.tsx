"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Calendar, Download, Search, TrendingUp, TrendingDown } from "lucide-react"

export default function HistoricoSolicitacoesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [yearFilter, setYearFilter] = useState("2024")
  const [typeFilter, setTypeFilter] = useState("todas")

  const historicoCompleto = [
    {
      id: 1,
      tipo: "Férias",
      descricao: "Férias de 30 dias",
      periodo: "2023-12-01 a 2023-12-30",
      dataSolicitacao: "2023-10-15",
      dataAprovacao: "2023-10-20",
      status: "aprovada",
      aprovador: "Maria Silva",
      ano: "2023",
    },
    {
      id: 2,
      tipo: "Licença Médica",
      descricao: "Licença médica por gripe",
      periodo: "2023-11-10 a 2023-11-12",
      dataSolicitacao: "2023-11-08",
      dataAprovacao: "2023-11-09",
      status: "aprovada",
      aprovador: "João Santos",
      ano: "2023",
    },
    {
      id: 3,
      tipo: "Adiantamento Salarial",
      descricao: "Adiantamento de 30%",
      valor: "R$ 1.800,00",
      dataSolicitacao: "2023-09-15",
      dataAprovacao: "2023-09-16",
      status: "aprovada",
      aprovador: "Carlos Lima",
      ano: "2023",
    },
    {
      id: 4,
      tipo: "Home Office",
      descricao: "Trabalho remoto",
      periodo: "2024-01-15 a 2024-01-19",
      dataSolicitacao: "2024-01-10",
      dataAprovacao: "2024-01-12",
      status: "aprovada",
      aprovador: "Ana Costa",
      ano: "2024",
    },
    {
      id: 5,
      tipo: "Férias",
      descricao: "Férias de 15 dias",
      periodo: "2024-03-01 a 2024-03-15",
      dataSolicitacao: "2024-01-15",
      dataAprovacao: "2024-01-18",
      status: "aprovada",
      aprovador: "Maria Silva",
      ano: "2024",
    },
  ]

  const estatisticas = {
    totalSolicitacoes: historicoCompleto.length,
    aprovadas: historicoCompleto.filter((s) => s.status === "aprovada").length,
    rejeitadas: historicoCompleto.filter((s) => s.status === "rejeitada").length,
    tempoMedioAprovacao: "2.3 dias",
  }

  const tiposSolicitacao = [
    { tipo: "Férias", count: 2, trend: "up" },
    { tipo: "Home Office", count: 1, trend: "up" },
    { tipo: "Licença Médica", count: 1, trend: "stable" },
    { tipo: "Adiantamento", count: 1, trend: "down" },
  ]

  const filteredHistorico = historicoCompleto.filter((item) => {
    const matchesSearch =
      item.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesYear = yearFilter === "todos" || item.ano === yearFilter
    const matchesType = typeFilter === "todas" || item.tipo.toLowerCase().includes(typeFilter.toLowerCase())
    return matchesSearch && matchesYear && matchesType
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Histórico de Solicitações</h1>
            <p className="text-muted-foreground">Visualize todo o histórico de suas solicitações</p>
          </div>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Exportar Relatório
          </Button>
        </div>

        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total de Solicitações</p>
                  <p className="text-2xl font-bold">{estatisticas.totalSolicitacoes}</p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Aprovadas</p>
                  <p className="text-2xl font-bold text-green-600">{estatisticas.aprovadas}</p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Taxa de Aprovação</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {Math.round((estatisticas.aprovadas / estatisticas.totalSolicitacoes) * 100)}%
                  </p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tempo Médio</p>
                  <p className="text-2xl font-bold text-purple-600">{estatisticas.tempoMedioAprovacao}</p>
                </div>
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Análise por Tipo */}
        <Card>
          <CardHeader>
            <CardTitle>Análise por Tipo de Solicitação</CardTitle>
            <CardDescription>Distribuição das suas solicitações por categoria</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {tiposSolicitacao.map((item) => (
                <div key={item.tipo} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{item.tipo}</p>
                    <p className="text-2xl font-bold">{item.count}</p>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      item.trend === "up" ? "bg-green-100" : item.trend === "down" ? "bg-red-100" : "bg-gray-100"
                    }`}
                  >
                    {item.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 text-green-600" />
                    ) : item.trend === "down" ? (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    ) : (
                      <div className="w-2 h-2 bg-gray-400 rounded-full" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Lista do Histórico */}
        <Card>
          <CardHeader>
            <CardTitle>Histórico Completo</CardTitle>
            <CardDescription>Todas as suas solicitações organizadas cronologicamente</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar no histórico..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="px-3 py-2 border rounded-md"
              >
                <option value="todos">Todos os anos</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 border rounded-md"
              >
                <option value="todas">Todos os tipos</option>
                <option value="ferias">Férias</option>
                <option value="licenca">Licença</option>
                <option value="adiantamento">Adiantamento</option>
                <option value="home">Home Office</option>
              </select>
            </div>

            <div className="space-y-3">
              {filteredHistorico.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{item.tipo}</h3>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {item.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.descricao}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Solicitado: {item.dataSolicitacao}</span>
                      <span>Aprovado: {item.dataAprovacao}</span>
                      {item.periodo && <span>Período: {item.periodo}</span>}
                      {item.valor && <span>Valor: {item.valor}</span>}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Ver Detalhes
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

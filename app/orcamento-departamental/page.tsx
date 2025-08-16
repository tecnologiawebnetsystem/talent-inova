"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Building2,
  PieChart,
  BarChart3,
  Target,
  Calculator,
  FileText,
  Plus,
  Search,
  Download,
  Brain,
} from "lucide-react"

export default function OrcamentoDepartamentalPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024")
  const [selectedDepartment, setSelectedDepartment] = useState("todos")

  const departamentos = [
    {
      id: "ti",
      name: "Tecnologia da Informação",
      orcamento: 480000,
      gasto: 342000,
      projecao: 456000,
      status: "normal",
      manager: "Carlos Silva",
    },
    {
      id: "rh",
      name: "Recursos Humanos",
      orcamento: 320000,
      gasto: 298000,
      projecao: 315000,
      status: "atencao",
      manager: "Ana Santos",
    },
    {
      id: "financeiro",
      name: "Financeiro",
      orcamento: 280000,
      gasto: 195000,
      projecao: 260000,
      status: "normal",
      manager: "Roberto Lima",
    },
    {
      id: "comercial",
      name: "Comercial",
      orcamento: 650000,
      gasto: 587000,
      projecao: 695000,
      status: "critico",
      manager: "Mariana Costa",
    },
    {
      id: "operacional",
      name: "Operacional",
      orcamento: 420000,
      gasto: 312000,
      projecao: 398000,
      status: "normal",
      manager: "Pedro Oliveira",
    },
  ]

  const despesasPendentes = [
    {
      id: "1",
      departamento: "TI",
      solicitante: "Carlos Silva",
      descricao: "Licenças de software Microsoft",
      valor: 45000,
      categoria: "Software",
      urgencia: "Alta",
      data: "2024-01-15",
      status: "Pendente",
    },
    {
      id: "2",
      departamento: "Comercial",
      solicitante: "Mariana Costa",
      descricao: "Campanha de marketing digital",
      valor: 28500,
      categoria: "Marketing",
      urgencia: "Média",
      data: "2024-01-14",
      status: "Pendente",
    },
    {
      id: "3",
      departamento: "RH",
      solicitante: "Ana Santos",
      descricao: "Treinamento de liderança",
      valor: 12000,
      categoria: "Treinamento",
      urgencia: "Baixa",
      data: "2024-01-13",
      status: "Aprovado",
    },
  ]

  const projecoes = [
    { mes: "Jan", orcado: 180, realizado: 165, projetado: 175 },
    { mes: "Fev", orcado: 180, realizado: 172, projetado: 178 },
    { mes: "Mar", orcado: 180, realizado: 168, projetado: 182 },
    { mes: "Abr", orcado: 180, realizado: 0, projetado: 185 },
    { mes: "Mai", orcado: 180, realizado: 0, projetado: 188 },
    { mes: "Jun", orcado: 180, realizado: 0, projetado: 192 },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "bg-emerald-100 text-emerald-800"
      case "atencao":
        return "bg-yellow-100 text-yellow-800"
      case "critico":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal":
        return <CheckCircle className="h-4 w-4" />
      case "atencao":
        return <AlertTriangle className="h-4 w-4" />
      case "critico":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const totalOrcamento = departamentos.reduce((sum, dept) => sum + dept.orcamento, 0)
  const totalGasto = departamentos.reduce((sum, dept) => sum + dept.gasto, 0)
  const totalProjecao = departamentos.reduce((sum, dept) => sum + dept.projecao, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Orçamento Departamental</h1>
            <p className="text-slate-600 mt-1">Controle de gastos e aprovações por departamento</p>
          </div>
          <div className="flex gap-3">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Exportar
            </Button>
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4" />
              Nova Despesa
            </Button>
          </div>
        </div>

        {/* KPIs Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Orçamento Total</CardTitle>
              <Target className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {(totalOrcamento / 1000).toFixed(0)}K</div>
              <p className="text-xs text-muted-foreground">Aprovado para {selectedPeriod}</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gasto Atual</CardTitle>
              <DollarSign className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {(totalGasto / 1000).toFixed(0)}K</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-orange-600">{((totalGasto / totalOrcamento) * 100).toFixed(1)}%</span> do
                orçamento
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Projeção IA</CardTitle>
              <Brain className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {(totalProjecao / 1000).toFixed(0)}K</div>
              <p className="text-xs text-muted-foreground">
                <span className={totalProjecao > totalOrcamento ? "text-red-600" : "text-emerald-600"}>
                  {totalProjecao > totalOrcamento ? "+" : ""}
                  {(((totalProjecao - totalOrcamento) / totalOrcamento) * 100).toFixed(1)}%
                </span>{" "}
                vs orçado
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Saldo Disponível</CardTitle>
              <Calculator className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {((totalOrcamento - totalGasto) / 1000).toFixed(0)}K</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-emerald-600">
                  {(((totalOrcamento - totalGasto) / totalOrcamento) * 100).toFixed(1)}%
                </span>{" "}
                restante
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="departamentos" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="departamentos">Por Departamento</TabsTrigger>
            <TabsTrigger value="aprovacoes">Aprovações</TabsTrigger>
            <TabsTrigger value="projecoes">Projeções</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
          </TabsList>

          {/* Departamentos Tab */}
          <TabsContent value="departamentos" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {departamentos.map((dept) => (
                <Card key={dept.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Building2 className="h-5 w-5 text-emerald-600" />
                        <div>
                          <CardTitle className="text-lg">{dept.name}</CardTitle>
                          <CardDescription>Gerente: {dept.manager}</CardDescription>
                        </div>
                      </div>
                      <Badge className={getStatusColor(dept.status)}>
                        {getStatusIcon(dept.status)}
                        <span className="ml-1 capitalize">{dept.status}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">Orçamento Anual</div>
                        <div className="text-xl font-bold">R$ {(dept.orcamento / 1000).toFixed(0)}K</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">Gasto Atual</div>
                        <div className="text-xl font-bold text-orange-600">R$ {(dept.gasto / 1000).toFixed(0)}K</div>
                        <div className="text-xs text-muted-foreground">
                          {((dept.gasto / dept.orcamento) * 100).toFixed(1)}% utilizado
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">Projeção Final</div>
                        <div
                          className={`text-xl font-bold ${dept.projecao > dept.orcamento ? "text-red-600" : "text-emerald-600"}`}
                        >
                          R$ {(dept.projecao / 1000).toFixed(0)}K
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {dept.projecao > dept.orcamento ? "Acima" : "Dentro"} do orçamento
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">Saldo Restante</div>
                        <div className="text-xl font-bold">R$ {((dept.orcamento - dept.gasto) / 1000).toFixed(0)}K</div>
                        <Progress value={(dept.gasto / dept.orcamento) * 100} className="h-2" />
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <FileText className="h-3 w-3 mr-1" />
                        Detalhes
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <BarChart3 className="h-3 w-3 mr-1" />
                        Relatório
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Plus className="h-3 w-3 mr-1" />
                        Nova Despesa
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Aprovações Tab */}
          <TabsContent value="aprovacoes" className="space-y-6">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar despesas..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="aprovado">Aprovado</SelectItem>
                  <SelectItem value="rejeitado">Rejeitado</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Departamento" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  {departamentos.map((dept) => (
                    <SelectItem key={dept.id} value={dept.id}>
                      {dept.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Despesas Pendentes de Aprovação
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {despesasPendentes.map((despesa) => (
                    <div
                      key={despesa.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-medium">{despesa.departamento[0]}</span>
                        </div>
                        <div>
                          <div className="font-medium">{despesa.descricao}</div>
                          <div className="text-sm text-muted-foreground">
                            {despesa.departamento} • {despesa.solicitante} • {despesa.categoria}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-medium">R$ {despesa.valor.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground">{despesa.data}</div>
                        </div>
                        <Badge
                          variant={
                            despesa.urgencia === "Alta"
                              ? "destructive"
                              : despesa.urgencia === "Média"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {despesa.urgencia}
                        </Badge>
                        <Badge
                          variant={
                            despesa.status === "Aprovado"
                              ? "default"
                              : despesa.status === "Rejeitado"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {despesa.status}
                        </Badge>
                        {despesa.status === "Pendente" && (
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                              Aprovar
                            </Button>
                            <Button size="sm" variant="outline" className="bg-transparent">
                              Rejeitar
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projeções Tab */}
          <TabsContent value="projecoes" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Projeção Mensal (IA)
                  </CardTitle>
                  <CardDescription>Análise preditiva baseada em histórico e tendências</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {projecoes.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="text-sm font-medium w-12">{item.mes}</div>
                          <div className="flex gap-6">
                            <div className="text-center">
                              <div className="text-xs text-muted-foreground">Orçado</div>
                              <div className="text-sm font-medium text-blue-600">R$ {item.orcado}K</div>
                            </div>
                            {item.realizado > 0 && (
                              <div className="text-center">
                                <div className="text-xs text-muted-foreground">Realizado</div>
                                <div className="text-sm font-medium text-emerald-600">R$ {item.realizado}K</div>
                              </div>
                            )}
                            <div className="text-center">
                              <div className="text-xs text-muted-foreground">Projetado</div>
                              <div
                                className={`text-sm font-medium ${item.projetado > item.orcado ? "text-red-600" : "text-purple-600"}`}
                              >
                                R$ {item.projetado}K
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Brain className="h-3 w-3 text-orange-600" />
                          <span className="text-xs">
                            {item.projetado > item.orcado ? (
                              <span className="text-red-600">
                                +{(((item.projetado - item.orcado) / item.orcado) * 100).toFixed(1)}%
                              </span>
                            ) : (
                              <span className="text-emerald-600">
                                {(((item.projetado - item.orcado) / item.orcado) * 100).toFixed(1)}%
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Distribuição por Categoria
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { category: "Pessoal", amount: "R$ 890K", percentage: 42, color: "bg-blue-500" },
                      { category: "Infraestrutura", amount: "R$ 340K", percentage: 16, color: "bg-emerald-500" },
                      { category: "Marketing", amount: "R$ 280K", percentage: 13, color: "bg-purple-500" },
                      { category: "Software", amount: "R$ 250K", percentage: 12, color: "bg-orange-500" },
                      { category: "Treinamento", amount: "R$ 180K", percentage: 8, color: "bg-pink-500" },
                      { category: "Outros", amount: "R$ 190K", percentage: 9, color: "bg-gray-500" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                          <span className="text-sm">{item.category}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{item.amount}</div>
                          <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">ROI por Departamento</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {departamentos.map((dept) => {
                      const roi = ((dept.orcamento - dept.gasto) / dept.orcamento) * 100
                      return (
                        <div key={dept.id} className="flex items-center justify-between">
                          <span className="text-sm">{dept.name.split(" ")[0]}</span>
                          <div className="flex items-center gap-2">
                            <Progress value={Math.abs(roi)} className="w-16 h-2" />
                            <span className={`text-sm font-medium ${roi >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                              {roi.toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Eficiência de Gastos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-emerald-600">87.3%</div>
                    <div className="text-sm text-muted-foreground">Eficiência Geral</div>
                    <div className="text-xs text-muted-foreground">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      +5.2% vs mês anterior
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Alertas Críticos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <AlertTriangle className="h-3 w-3 text-red-600" />
                      <span>Comercial: 90% do orçamento</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <AlertTriangle className="h-3 w-3 text-yellow-600" />
                      <span>RH: Projeção acima do limite</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-3 w-3 text-emerald-600" />
                      <span>TI: Dentro do planejado</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Configurações Tab */}
          <TabsContent value="configuracoes" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Limites de Aprovação</CardTitle>
                  <CardDescription>Configure valores que requerem aprovação</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Aprovação Gerencial</label>
                    <Input placeholder="R$ 5.000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Aprovação Diretoria</label>
                    <Input placeholder="R$ 25.000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Aprovação Conselho</label>
                    <Input placeholder="R$ 100.000" />
                  </div>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Salvar Configurações</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Alertas Automáticos</CardTitle>
                  <CardDescription>Configure quando receber notificações</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Alerta de Orçamento (%)</label>
                    <Input placeholder="80%" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Alerta Crítico (%)</label>
                    <Input placeholder="95%" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Frequência de Relatórios</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="diario">Diário</SelectItem>
                        <SelectItem value="semanal">Semanal</SelectItem>
                        <SelectItem value="mensal">Mensal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Salvar Alertas</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

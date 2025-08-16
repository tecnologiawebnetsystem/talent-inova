"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Users,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  AlertTriangle,
  Star,
  Clock,
  Building,
  Heart,
  Award,
  BarChart3,
  Activity,
  Zap,
} from "lucide-react"

export default function DashboardRHPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedPeriod, setSelectedPeriod] = useState("mes")

  // Dados mockados consolidados
  const kpisGerais = {
    totalFuncionarios: 247,
    crescimentoHeadcount: 8.5,
    turnoverRate: 12.3,
    custoTotalRH: 2850000,
    satisfacaoGeral: 4.3,
    produtividadeMedia: 87,
    absenteismo: 3.2,
    horasExtrasAcumuladas: 1240,
  }

  const kpisFinanceiros = {
    folhaPagamento: 2100000,
    beneficios: 420000,
    treinamentos: 85000,
    recrutamento: 125000,
    terceirizados: 485000,
    custoPerCapita: 11538,
    roiTreinamentos: 3.2,
    economiaAutomacao: 180000,
  }

  const alertasCriticos = [
    {
      tipo: "Turnover Alto",
      descricao: "Departamento de Vendas com 18% de turnover",
      severidade: "alta",
      acao: "Revisar estratégia de retenção",
      prazo: "Imediato",
    },
    {
      tipo: "Horas Extras",
      descricao: "15 funcionários acima do limite legal",
      severidade: "media",
      acao: "Redistribuir carga de trabalho",
      prazo: "7 dias",
    },
    {
      tipo: "Documentos Vencidos",
      descricao: "8 terceirizados com documentação pendente",
      severidade: "alta",
      acao: "Renovar documentação",
      prazo: "3 dias",
    },
    {
      tipo: "Avaliações Pendentes",
      descricao: "32 funcionários sem avaliação anual",
      severidade: "baixa",
      acao: "Agendar avaliações",
      prazo: "30 dias",
    },
  ]

  const topTalentos = [
    {
      nome: "Ana Silva Santos",
      cargo: "Tech Lead",
      departamento: "Tecnologia",
      performance: 4.9,
      potencial: "Alto",
      riscoSaida: "Baixo",
      proximaPromocao: "2024-06-01",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      nome: "Carlos Eduardo Lima",
      cargo: "Gerente Comercial",
      departamento: "Vendas",
      performance: 4.7,
      potencial: "Alto",
      riscoSaida: "Médio",
      proximaPromocao: "2024-08-15",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      nome: "Mariana Costa Silva",
      cargo: "Coordenadora Marketing",
      departamento: "Marketing",
      performance: 4.8,
      potencial: "Alto",
      riscoSaida: "Baixo",
      proximaPromocao: "2024-07-01",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const departamentos = [
    {
      nome: "Tecnologia",
      funcionarios: 45,
      crescimento: 12.5,
      turnover: 8.2,
      satisfacao: 4.6,
      produtividade: 92,
      custoMedio: 12500,
    },
    {
      nome: "Vendas",
      funcionarios: 38,
      crescimento: 5.8,
      turnover: 18.1,
      satisfacao: 3.9,
      produtividade: 85,
      custoMedio: 9800,
    },
    {
      nome: "Marketing",
      funcionarios: 22,
      crescimento: 15.2,
      turnover: 9.5,
      satisfacao: 4.4,
      produtividade: 88,
      custoMedio: 8200,
    },
    {
      nome: "Operações",
      funcionarios: 65,
      crescimento: 3.1,
      turnover: 14.7,
      satisfacao: 4.1,
      produtividade: 83,
      custoMedio: 7500,
    },
    {
      nome: "Administrativo",
      funcionarios: 35,
      crescimento: -2.3,
      turnover: 11.2,
      satisfacao: 4.2,
      produtividade: 79,
      custoMedio: 6800,
    },
  ]

  const tendencias = [
    {
      metrica: "Headcount",
      atual: 247,
      projecao3m: 265,
      projecao6m: 285,
      projecao12m: 320,
      tendencia: "crescimento",
    },
    {
      metrica: "Turnover",
      atual: 12.3,
      projecao3m: 11.8,
      projecao6m: 10.5,
      projecao12m: 9.2,
      tendencia: "melhoria",
    },
    {
      metrica: "Satisfação",
      atual: 4.3,
      projecao3m: 4.4,
      projecao6m: 4.5,
      projecao12m: 4.6,
      tendencia: "melhoria",
    },
    {
      metrica: "Custo per Capita",
      atual: 11538,
      projecao3m: 11200,
      projecao6m: 10950,
      projecao12m: 10800,
      tendencia: "otimizacao",
    },
  ]

  const getSeveridadeColor = (severidade) => {
    switch (severidade) {
      case "alta":
        return "bg-red-100 text-red-800"
      case "media":
        return "bg-yellow-100 text-yellow-800"
      case "baixa":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTendenciaIcon = (tendencia) => {
    switch (tendencia) {
      case "crescimento":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "melhoria":
        return <TrendingUp className="h-4 w-4 text-blue-600" />
      case "otimizacao":
        return <TrendingDown className="h-4 w-4 text-green-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getRiscoSaidaColor = (risco) => {
    switch (risco) {
      case "Alto":
        return "bg-red-100 text-red-800"
      case "Médio":
        return "bg-yellow-100 text-yellow-800"
      case "Baixo":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
      />
    ))
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard Executivo de RH</h2>
        <div className="flex items-center space-x-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mes">Este Mês</SelectItem>
              <SelectItem value="trimestre">Trimestre</SelectItem>
              <SelectItem value="semestre">Semestre</SelectItem>
              <SelectItem value="ano">Ano</SelectItem>
            </SelectContent>
          </Select>
          <Button>Exportar Relatório</Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
          <TabsTrigger value="departamentos">Departamentos</TabsTrigger>
          <TabsTrigger value="talentos">Gestão de Talentos</TabsTrigger>
          <TabsTrigger value="tendencias">Tendências</TabsTrigger>
          <TabsTrigger value="alertas">Alertas</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* KPIs Principais */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total de Funcionários</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpisGerais.totalFuncionarios}</div>
                <p className="text-xs text-muted-foreground flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1 text-green-600" />+{kpisGerais.crescimentoHeadcount}% vs mês
                  anterior
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Taxa de Turnover</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpisGerais.turnoverRate}%</div>
                <p className="text-xs text-muted-foreground">Meta: 10%</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Custo Total RH</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(kpisGerais.custoTotalRH)}</div>
                <p className="text-xs text-muted-foreground">+5.2% vs mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Satisfação Geral</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpisGerais.satisfacaoGeral}/5</div>
                <p className="text-xs text-muted-foreground">Pesquisa mensal</p>
              </CardContent>
            </Card>
          </div>

          {/* Métricas Secundárias */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Produtividade Média</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpisGerais.produtividadeMedia}%</div>
                <Progress value={kpisGerais.produtividadeMedia} className="mt-2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Taxa de Absenteísmo</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpisGerais.absenteismo}%</div>
                <p className="text-xs text-muted-foreground">Meta: 5%</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Horas Extras</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpisGerais.horasExtrasAcumuladas}h</div>
                <p className="text-xs text-muted-foreground">Acumuladas no mês</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Custo per Capita</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(kpisFinanceiros.custoPerCapita)}</div>
                <p className="text-xs text-muted-foreground">Por funcionário/mês</p>
              </CardContent>
            </Card>
          </div>

          {/* Gráficos e Insights */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Distribuição por Departamento</CardTitle>
                <CardDescription>Headcount e performance por área</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departamentos.slice(0, 4).map((dept, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-3 h-3 rounded-full bg-blue-500"
                          style={{ backgroundColor: `hsl(${index * 60}, 70%, 50%)` }}
                        />
                        <span className="font-medium">{dept.nome}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <span>{dept.funcionarios} pessoas</span>
                        <Badge variant="outline">{dept.produtividade}%</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Evolução Mensal</CardTitle>
                <CardDescription>Principais métricas nos últimos 6 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Headcount</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={85} className="w-20" />
                      <span className="text-sm">247</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Satisfação</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={86} className="w-20" />
                      <span className="text-sm">4.3/5</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Produtividade</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={87} className="w-20" />
                      <span className="text-sm">87%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Retenção</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={88} className="w-20" />
                      <span className="text-sm">87.7%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financeiro" className="space-y-4">
          {/* KPIs Financeiros */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Folha de Pagamento</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(kpisFinanceiros.folhaPagamento)}</div>
                <p className="text-xs text-muted-foreground">73.7% do custo total</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Benefícios</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(kpisFinanceiros.beneficios)}</div>
                <p className="text-xs text-muted-foreground">14.7% do custo total</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Terceirizados</CardTitle>
                <Building className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(kpisFinanceiros.terceirizados)}</div>
                <p className="text-xs text-muted-foreground">17.0% do custo total</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Treinamentos</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(kpisFinanceiros.treinamentos)}</div>
                <p className="text-xs text-muted-foreground">ROI: {kpisFinanceiros.roiTreinamentos}x</p>
              </CardContent>
            </Card>
          </div>

          {/* Análise de Custos */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Distribuição de Custos</CardTitle>
                <CardDescription>Breakdown dos investimentos em RH</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Folha de Pagamento</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={74} className="w-20" />
                      <span className="text-sm">73.7%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Terceirizados</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={17} className="w-20" />
                      <span className="text-sm">17.0%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Benefícios</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={15} className="w-20" />
                      <span className="text-sm">14.7%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Recrutamento</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={4} className="w-20" />
                      <span className="text-sm">4.4%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Treinamentos</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={3} className="w-20" />
                      <span className="text-sm">3.0%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>ROI e Economia</CardTitle>
                <CardDescription>Retorno dos investimentos em RH</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-green-800">ROI Treinamentos</span>
                      <span className="text-2xl font-bold text-green-600">{kpisFinanceiros.roiTreinamentos}x</span>
                    </div>
                    <p className="text-sm text-green-600">
                      Cada R$ 1 investido retorna R$ {kpisFinanceiros.roiTreinamentos}
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-blue-800">Economia Automação</span>
                      <span className="text-2xl font-bold text-blue-600">
                        {formatCurrency(kpisFinanceiros.economiaAutomacao)}
                      </span>
                    </div>
                    <p className="text-sm text-blue-600">Economia mensal com processos automatizados</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-purple-800">Custo per Capita</span>
                      <span className="text-2xl font-bold text-purple-600">
                        {formatCurrency(kpisFinanceiros.custoPerCapita)}
                      </span>
                    </div>
                    <p className="text-sm text-purple-600">Investimento médio por funcionário</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="departamentos" className="space-y-4">
          <div className="grid gap-4">
            {departamentos.map((dept, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold">{dept.nome}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Funcionários</p>
                          <p className="font-medium">{dept.funcionarios}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Crescimento</p>
                          <p
                            className={`font-medium flex items-center ${dept.crescimento > 0 ? "text-green-600" : "text-red-600"}`}
                          >
                            {dept.crescimento > 0 ? (
                              <TrendingUp className="h-3 w-3 mr-1" />
                            ) : (
                              <TrendingDown className="h-3 w-3 mr-1" />
                            )}
                            {Math.abs(dept.crescimento)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Custo Médio</p>
                          <p className="font-medium">{formatCurrency(dept.custoMedio)}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-xs text-muted-foreground">Turnover</p>
                          <p
                            className={`text-sm font-bold ${dept.turnover > 15 ? "text-red-600" : dept.turnover > 10 ? "text-yellow-600" : "text-green-600"}`}
                          >
                            {dept.turnover}%
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Satisfação</p>
                          <div className="flex justify-center">{renderStars(dept.satisfacao)}</div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Produtividade</p>
                          <p className="text-sm font-bold">{dept.produtividade}%</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        Ver Detalhes
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="talentos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Talentos da Empresa</CardTitle>
              <CardDescription>Funcionários de alto potencial e performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topTalentos.map((talento, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarImage src={talento.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {talento.nome
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{talento.nome}</h4>
                        <p className="text-sm text-muted-foreground">{talento.cargo}</p>
                        <p className="text-xs text-muted-foreground">{talento.departamento}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Performance</p>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-bold">{talento.performance}</span>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Potencial</p>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700">
                          {talento.potencial}
                        </Badge>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Risco Saída</p>
                        <Badge className={getRiscoSaidaColor(talento.riscoSaida)}>{talento.riscoSaida}</Badge>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Próxima Promoção</p>
                        <p className="text-sm font-medium">{talento.proximaPromocao}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Pipeline de Sucessão</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Diretor de Tecnologia</p>
                      <p className="text-sm text-muted-foreground">2 candidatos prontos</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Coberto</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Gerente Comercial</p>
                      <p className="text-sm text-muted-foreground">1 candidato em desenvolvimento</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">Em Desenvolvimento</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Head de Marketing</p>
                      <p className="text-sm text-muted-foreground">Sem sucessor identificado</p>
                    </div>
                    <Badge className="bg-red-100 text-red-800">Descoberto</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Planos de Desenvolvimento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Liderança</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={65} className="w-20" />
                      <span className="text-sm">15 pessoas</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Competências Técnicas</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={80} className="w-20" />
                      <span className="text-sm">32 pessoas</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Soft Skills</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={45} className="w-20" />
                      <span className="text-sm">28 pessoas</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Mentoria</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={35} className="w-20" />
                      <span className="text-sm">12 pessoas</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tendencias" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Projeções e Tendências</CardTitle>
              <CardDescription>Análise preditiva baseada em dados históricos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {tendencias.map((tendencia, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium">{tendencia.metrica}</h4>
                        {getTendenciaIcon(tendencia.tendencia)}
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">
                          {typeof tendencia.atual === "number" && tendencia.atual > 1000
                            ? formatCurrency(tendencia.atual)
                            : tendencia.atual}
                        </p>
                        <p className="text-sm text-muted-foreground">Atual</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-sm text-muted-foreground">3 meses</p>
                        <p className="font-medium">
                          {typeof tendencia.projecao3m === "number" && tendencia.projecao3m > 1000
                            ? formatCurrency(tendencia.projecao3m)
                            : tendencia.projecao3m}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">6 meses</p>
                        <p className="font-medium">
                          {typeof tendencia.projecao6m === "number" && tendencia.projecao6m > 1000
                            ? formatCurrency(tendencia.projecao6m)
                            : tendencia.projecao6m}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">12 meses</p>
                        <p className="font-medium">
                          {typeof tendencia.projecao12m === "number" && tendencia.projecao12m > 1000
                            ? formatCurrency(tendencia.projecao12m)
                            : tendencia.projecao12m}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Cenários de Crescimento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-green-800">Cenário Otimista</span>
                      <span className="text-sm text-green-600">+25% headcount</span>
                    </div>
                    <p className="text-sm text-green-600">Expansão acelerada com novos produtos</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-blue-800">Cenário Realista</span>
                      <span className="text-sm text-blue-600">+15% headcount</span>
                    </div>
                    <p className="text-sm text-blue-600">Crescimento sustentável planejado</p>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-yellow-800">Cenário Conservador</span>
                      <span className="text-sm text-yellow-600">+8% headcount</span>
                    </div>
                    <p className="text-sm text-yellow-600">Crescimento moderado e cauteloso</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Impacto Financeiro</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Investimento em Novos Talentos</span>
                    <span className="font-medium">{formatCurrency(450000)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Economia com Automação</span>
                    <span className="font-medium text-green-600">-{formatCurrency(180000)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>ROI Esperado Treinamentos</span>
                    <span className="font-medium text-blue-600">3.5x</span>
                  </div>
                  <div className="flex items-center justify-between border-t pt-2">
                    <span className="font-medium">Impacto Líquido</span>
                    <span className="font-bold">{formatCurrency(270000)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alertas" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Alertas Críticos</CardTitle>
              <CardDescription>Situações que requerem atenção imediata da liderança</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alertasCriticos.map((alerta, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="h-5 w-5 text-orange-600" />
                          <h4 className="font-medium">{alerta.tipo}</h4>
                          <Badge className={getSeveridadeColor(alerta.severidade)}>
                            {alerta.severidade.charAt(0).toUpperCase() + alerta.severidade.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{alerta.descricao}</p>
                        <p className="text-sm font-medium">Ação recomendada: {alerta.acao}</p>
                      </div>
                      <div className="text-right space-y-2">
                        <p className="text-sm font-medium">Prazo: {alerta.prazo}</p>
                        <Button size="sm">Tomar Ação</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Alertas por Severidade</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span>Alta Severidade</span>
                    </div>
                    <span className="font-medium">2 alertas</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <span>Média Severidade</span>
                    </div>
                    <span className="font-medium">1 alerta</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500" />
                      <span>Baixa Severidade</span>
                    </div>
                    <span className="font-medium">1 alerta</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ações Recomendadas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <span>Revisar estratégia de retenção</span>
                    <Badge className="bg-red-100 text-red-800">Urgente</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <span>Redistribuir carga de trabalho</span>
                    <Badge className="bg-yellow-100 text-yellow-800">7 dias</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <span>Renovar documentação</span>
                    <Badge className="bg-red-100 text-red-800">3 dias</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

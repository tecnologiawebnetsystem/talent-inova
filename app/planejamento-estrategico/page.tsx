"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Building2,
  Lightbulb,
  BarChart3,
  Map,
  Calendar,
  Plus,
  Download,
  Brain,
  Zap,
  Shield,
  Eye,
} from "lucide-react"

export default function PlanejamentoEstrategicoPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024")
  const [selectedDepartment, setSelectedDepartment] = useState("todos")

  const estrategiasDepartamentais = [
    {
      id: "ti",
      departamento: "Tecnologia da Informação",
      estrategia: "Modernização Tecnológica",
      objetivo: "Implementar infraestrutura cloud-first e automação",
      progresso: 75,
      status: "Em andamento",
      prazo: "Q4 2024",
      responsavel: "Carlos Silva",
      iniciativas: 8,
      orcamento: 480000,
      roi: 15.2,
    },
    {
      id: "rh",
      departamento: "Recursos Humanos",
      estrategia: "Transformação Digital RH",
      objetivo: "Digitalizar processos e melhorar experiência do funcionário",
      progresso: 60,
      status: "Em andamento",
      prazo: "Q3 2024",
      responsavel: "Ana Santos",
      iniciativas: 6,
      orcamento: 320000,
      roi: 12.8,
    },
    {
      id: "comercial",
      departamento: "Comercial",
      estrategia: "Expansão de Mercado",
      objetivo: "Aumentar participação de mercado em 25%",
      progresso: 45,
      status: "Atrasado",
      prazo: "Q4 2024",
      responsavel: "Mariana Costa",
      iniciativas: 12,
      orcamento: 650000,
      roi: 22.5,
    },
    {
      id: "financeiro",
      departamento: "Financeiro",
      estrategia: "Otimização de Custos",
      objetivo: "Reduzir custos operacionais em 15%",
      progresso: 85,
      status: "No prazo",
      prazo: "Q2 2024",
      responsavel: "Roberto Lima",
      iniciativas: 5,
      orcamento: 280000,
      roi: 18.7,
    },
  ]

  const analiseSwot = {
    forcas: ["Equipe técnica qualificada", "Processos bem estruturados", "Tecnologia moderna", "Cultura de inovação"],
    fraquezas: [
      "Dependência de fornecedores",
      "Processos manuais em algumas áreas",
      "Capacitação em novas tecnologias",
      "Comunicação entre departamentos",
    ],
    oportunidades: [
      "Mercado em crescimento",
      "Novas tecnologias emergentes",
      "Parcerias estratégicas",
      "Expansão geográfica",
    ],
    ameacas: ["Concorrência acirrada", "Mudanças regulatórias", "Instabilidade econômica", "Escassez de talentos"],
  }

  const roadmapProjetos = [
    {
      id: "1",
      nome: "Migração para Cloud",
      departamento: "TI",
      inicio: "2024-01-15",
      fim: "2024-06-30",
      progresso: 75,
      status: "Em andamento",
      impacto: "Alto",
    },
    {
      id: "2",
      nome: "Sistema de CRM",
      departamento: "Comercial",
      inicio: "2024-02-01",
      fim: "2024-08-31",
      progresso: 45,
      status: "Em andamento",
      impacto: "Alto",
    },
    {
      id: "3",
      nome: "Automação RH",
      departamento: "RH",
      inicio: "2024-03-01",
      fim: "2024-09-30",
      progresso: 60,
      status: "Em andamento",
      impacto: "Médio",
    },
    {
      id: "4",
      nome: "BI Financeiro",
      departamento: "Financeiro",
      inicio: "2024-01-01",
      fim: "2024-05-31",
      progresso: 90,
      status: "Finalizando",
      impacto: "Alto",
    },
  ]

  const kpisEstrategicos = [
    { nome: "Crescimento de Receita", atual: 15.2, meta: 20, unidade: "%" },
    { nome: "Satisfação do Cliente", atual: 87, meta: 90, unidade: "%" },
    { nome: "Eficiência Operacional", atual: 78, meta: 85, unidade: "%" },
    { nome: "Inovação (Novos Produtos)", atual: 3, meta: 5, unidade: "produtos" },
    { nome: "Retenção de Talentos", atual: 92, meta: 95, unidade: "%" },
    { nome: "ROI de Investimentos", atual: 18.5, meta: 22, unidade: "%" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "No prazo":
        return "bg-emerald-100 text-emerald-800"
      case "Em andamento":
        return "bg-blue-100 text-blue-800"
      case "Atrasado":
        return "bg-red-100 text-red-800"
      case "Finalizando":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "No prazo":
        return <CheckCircle className="h-4 w-4" />
      case "Em andamento":
        return <Clock className="h-4 w-4" />
      case "Atrasado":
        return <AlertTriangle className="h-4 w-4" />
      case "Finalizando":
        return <Target className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getImpactColor = (impacto: string) => {
    switch (impacto) {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Planejamento Estratégico</h1>
            <p className="text-slate-600 mt-1">Definição e acompanhamento de estratégias departamentais</p>
          </div>
          <div className="flex gap-3">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2025">2025</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Exportar
            </Button>
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4" />
              Nova Estratégia
            </Button>
          </div>
        </div>

        {/* KPIs Estratégicos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kpisEstrategicos.slice(0, 6).map((kpi, index) => (
            <Card key={index} className="border-l-4 border-l-emerald-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.nome}</CardTitle>
                <Target className="h-4 w-4 text-emerald-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {kpi.atual}
                  {kpi.unidade}
                </div>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-muted-foreground">
                    Meta: {kpi.meta}
                    {kpi.unidade}
                  </p>
                  <span className={`text-xs ${kpi.atual >= kpi.meta ? "text-emerald-600" : "text-orange-600"}`}>
                    {kpi.atual >= kpi.meta ? "✓ Atingida" : `${((kpi.atual / kpi.meta) * 100).toFixed(0)}%`}
                  </span>
                </div>
                <Progress value={(kpi.atual / kpi.meta) * 100} className="h-2 mt-2" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="estrategias" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="estrategias">Estratégias</TabsTrigger>
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            <TabsTrigger value="swot">Análise SWOT</TabsTrigger>
            <TabsTrigger value="kpis">KPIs</TabsTrigger>
            <TabsTrigger value="cenarios">Cenários</TabsTrigger>
          </TabsList>

          {/* Estratégias Tab */}
          <TabsContent value="estrategias" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {estrategiasDepartamentais.map((estrategia) => (
                <Card key={estrategia.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Building2 className="h-5 w-5 text-emerald-600" />
                        <div>
                          <CardTitle className="text-lg">{estrategia.estrategia}</CardTitle>
                          <CardDescription>{estrategia.departamento}</CardDescription>
                        </div>
                      </div>
                      <Badge className={getStatusColor(estrategia.status)}>
                        {getStatusIcon(estrategia.status)}
                        <span className="ml-1">{estrategia.status}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-sm text-muted-foreground mb-1">Objetivo Estratégico</h4>
                        <p className="text-sm">{estrategia.objetivo}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Progresso</div>
                          <div className="flex items-center gap-2">
                            <Progress value={estrategia.progresso} className="flex-1 h-2" />
                            <span className="text-sm font-medium">{estrategia.progresso}%</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Prazo</div>
                          <div className="text-sm font-medium">{estrategia.prazo}</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Iniciativas</div>
                          <div className="text-sm font-medium">{estrategia.iniciativas} projetos</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">ROI Esperado</div>
                          <div className="text-sm font-medium text-emerald-600">{estrategia.roi}%</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="text-sm text-muted-foreground">
                          Responsável: {estrategia.responsavel} • Orçamento: R${" "}
                          {(estrategia.orcamento / 1000).toFixed(0)}K
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="bg-transparent">
                            <Eye className="h-3 w-3 mr-1" />
                            Detalhes
                          </Button>
                          <Button size="sm" variant="outline" className="bg-transparent">
                            <BarChart3 className="h-3 w-3 mr-1" />
                            Métricas
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Roadmap Tab */}
          <TabsContent value="roadmap" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-5 w-5" />
                  Roadmap de Projetos Estratégicos
                </CardTitle>
                <CardDescription>Cronograma de execução das principais iniciativas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {roadmapProjetos.map((projeto) => (
                    <div key={projeto.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Calendar className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">{projeto.nome}</h4>
                            <p className="text-sm text-muted-foreground">{projeto.departamento}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getImpactColor(projeto.impacto)}>{projeto.impacto}</Badge>
                          <Badge className={getStatusColor(projeto.status)}>
                            {getStatusIcon(projeto.status)}
                            <span className="ml-1">{projeto.status}</span>
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Início</div>
                          <div className="text-sm font-medium">
                            {new Date(projeto.inicio).toLocaleDateString("pt-BR")}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Fim Previsto</div>
                          <div className="text-sm font-medium">{new Date(projeto.fim).toLocaleDateString("pt-BR")}</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Progresso</div>
                          <div className="flex items-center gap-2">
                            <Progress value={projeto.progresso} className="flex-1 h-2" />
                            <span className="text-sm font-medium">{projeto.progresso}%</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Duração</div>
                          <div className="text-sm font-medium">
                            {Math.ceil(
                              (new Date(projeto.fim).getTime() - new Date(projeto.inicio).getTime()) /
                                (1000 * 60 * 60 * 24 * 30),
                            )}{" "}
                            meses
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* SWOT Tab */}
          <TabsContent value="swot" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-l-4 border-l-emerald-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-emerald-700">
                    <TrendingUp className="h-5 w-5" />
                    Forças (Strengths)
                  </CardTitle>
                  <CardDescription>Pontos fortes internos da organização</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {analiseSwot.forcas.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-emerald-50 rounded">
                        <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-4 bg-transparent">
                    <Plus className="h-3 w-3 mr-1" />
                    Adicionar Força
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-red-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700">
                    <AlertTriangle className="h-5 w-5" />
                    Fraquezas (Weaknesses)
                  </CardTitle>
                  <CardDescription>Pontos fracos internos a serem melhorados</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {analiseSwot.fraquezas.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-red-50 rounded">
                        <AlertTriangle className="h-4 w-4 text-red-600 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-4 bg-transparent">
                    <Plus className="h-3 w-3 mr-1" />
                    Adicionar Fraqueza
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <Lightbulb className="h-5 w-5" />
                    Oportunidades (Opportunities)
                  </CardTitle>
                  <CardDescription>Fatores externos favoráveis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {analiseSwot.oportunidades.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                        <Lightbulb className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-4 bg-transparent">
                    <Plus className="h-3 w-3 mr-1" />
                    Adicionar Oportunidade
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-700">
                    <Shield className="h-5 w-5" />
                    Ameaças (Threats)
                  </CardTitle>
                  <CardDescription>Fatores externos que podem impactar negativamente</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {analiseSwot.ameacas.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-orange-50 rounded">
                        <Shield className="h-4 w-4 text-orange-600 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Button size="sm" variant="outline" className="w-full mt-4 bg-transparent">
                    <Plus className="h-3 w-3 mr-1" />
                    Adicionar Ameaça
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  Estratégias Recomendadas (IA)
                </CardTitle>
                <CardDescription>Sugestões baseadas na análise SWOT</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 rounded-lg border-l-4 border-l-purple-500">
                    <div className="font-medium text-sm text-purple-800 mb-1">Estratégia FO (Força + Oportunidade)</div>
                    <p className="text-sm text-purple-700">
                      Aproveitar a equipe técnica qualificada para explorar novas tecnologias emergentes e expandir
                      parcerias estratégicas.
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-l-blue-500">
                    <div className="font-medium text-sm text-blue-800 mb-1">Estratégia FA (Força + Ameaça)</div>
                    <p className="text-sm text-blue-700">
                      Usar processos bem estruturados e cultura de inovação para se diferenciar da concorrência
                      acirrada.
                    </p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg border-l-4 border-l-orange-500">
                    <div className="font-medium text-sm text-orange-800 mb-1">
                      Estratégia DO (Fraqueza + Oportunidade)
                    </div>
                    <p className="text-sm text-orange-700">
                      Investir em automação de processos manuais para aproveitar o crescimento do mercado com maior
                      eficiência.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KPIs Tab */}
          <TabsContent value="kpis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Performance dos KPIs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {kpisEstrategicos.map((kpi, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{kpi.nome}</span>
                          <span className="font-medium">
                            {kpi.atual}
                            {kpi.unidade} / {kpi.meta}
                            {kpi.unidade}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={(kpi.atual / kpi.meta) * 100} className="flex-1 h-2" />
                          <span
                            className={`text-xs font-medium ${kpi.atual >= kpi.meta ? "text-emerald-600" : "text-orange-600"}`}
                          >
                            {((kpi.atual / kpi.meta) * 100).toFixed(0)}%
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
                    <Target className="h-5 w-5" />
                    Metas vs Realizações
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-emerald-600">83.2%</div>
                      <div className="text-sm text-muted-foreground">Média de Atingimento</div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Metas Atingidas</span>
                        <span className="font-medium text-emerald-600">4 de 6</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Em Progresso</span>
                        <span className="font-medium text-orange-600">2 de 6</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Não Iniciadas</span>
                        <span className="font-medium text-gray-600">0 de 6</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Cenários Tab */}
          <TabsContent value="cenarios" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-l-4 border-l-emerald-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-emerald-700">
                    <TrendingUp className="h-5 w-5" />
                    Cenário Otimista
                  </CardTitle>
                  <CardDescription>Projeções com crescimento acelerado</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Crescimento de Receita</span>
                    <span className="font-medium text-emerald-600">+28%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Expansão de Mercado</span>
                    <span className="font-medium text-emerald-600">+35%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">ROI de Investimentos</span>
                    <span className="font-medium text-emerald-600">+25%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Probabilidade</span>
                    <span className="font-medium">25%</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <Target className="h-5 w-5" />
                    Cenário Realista
                  </CardTitle>
                  <CardDescription>Projeções baseadas em tendências atuais</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Crescimento de Receita</span>
                    <span className="font-medium text-blue-600">+18%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Expansão de Mercado</span>
                    <span className="font-medium text-blue-600">+22%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">ROI de Investimentos</span>
                    <span className="font-medium text-blue-600">+15%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Probabilidade</span>
                    <span className="font-medium">60%</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-700">
                    <AlertTriangle className="h-5 w-5" />
                    Cenário Pessimista
                  </CardTitle>
                  <CardDescription>Projeções com desafios econômicos</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Crescimento de Receita</span>
                    <span className="font-medium text-orange-600">+8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Expansão de Mercado</span>
                    <span className="font-medium text-orange-600">+12%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">ROI de Investimentos</span>
                    <span className="font-medium text-orange-600">+5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Probabilidade</span>
                    <span className="font-medium">15%</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  Simulação de Cenários (IA)
                </CardTitle>
                <CardDescription>Análise preditiva baseada em variáveis de mercado</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Taxa de Crescimento do Mercado</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="baixo">Baixo (5-10%)</SelectItem>
                          <SelectItem value="medio">Médio (10-20%)</SelectItem>
                          <SelectItem value="alto">Alto (20-30%)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Investimento em Inovação</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="conservador">Conservador</SelectItem>
                          <SelectItem value="moderado">Moderado</SelectItem>
                          <SelectItem value="agressivo">Agressivo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Cenário Econômico</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="recessao">Recessão</SelectItem>
                          <SelectItem value="estavel">Estável</SelectItem>
                          <SelectItem value="crescimento">Crescimento</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    <Zap className="h-4 w-4 mr-2" />
                    Simular Cenários
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

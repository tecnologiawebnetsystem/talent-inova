"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Brain,
  TrendingUp,
  AlertTriangle,
  Target,
  Zap,
  Activity,
  DollarSign,
  Clock,
  Lightbulb,
  Eye,
  Settings,
  Play,
  Pause,
  RefreshCw,
  Download,
  Upload,
  Cpu,
  Database,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function IAPreditivaPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedModel, setSelectedModel] = useState("vendas")
  const [isProcessing, setIsProcessing] = useState(false)
  const [confidence, setConfidence] = useState(92)

  const modelosIA = [
    {
      nome: "Previsão de Vendas",
      tipo: "vendas",
      precisao: 94.2,
      status: "ativo",
      ultimaAtualizacao: "2024-01-15 14:30",
      predicoes: {
        proximoMes: { valor: 485000, confianca: 92 },
        proximoTrimestre: { valor: 1450000, confianca: 87 },
        proximoAno: { valor: 5800000, confianca: 78 },
      },
    },
    {
      nome: "Análise de Churn",
      tipo: "churn",
      precisao: 89.7,
      status: "ativo",
      ultimaAtualizacao: "2024-01-15 12:15",
      predicoes: {
        riscoBaixo: 156,
        riscoMedio: 43,
        riscoAlto: 12,
      },
    },
    {
      nome: "Otimização de Processos",
      tipo: "processos",
      precisao: 91.5,
      status: "treinando",
      ultimaAtualizacao: "2024-01-15 16:45",
      predicoes: {
        economiaEstimada: 180000,
        tempoReduzido: 35,
        eficienciaGanha: 28,
      },
    },
    {
      nome: "Análise de Sentimento",
      tipo: "sentimento",
      precisao: 87.3,
      status: "ativo",
      ultimaAtualizacao: "2024-01-15 13:20",
      predicoes: {
        satisfacaoGeral: 4.3,
        tendencia: "positiva",
        alertas: 3,
      },
    },
  ]

  const insightsIA = [
    {
      tipo: "oportunidade",
      titulo: "Oportunidade de Cross-Sell Identificada",
      descricao: "IA detectou 47 clientes com alta probabilidade (89%) de adquirir serviços adicionais",
      impacto: "Receita potencial: R$ 285.000",
      acao: "Criar campanha direcionada",
      confianca: 89,
      prioridade: "alta",
    },
    {
      tipo: "risco",
      titulo: "Risco de Churn Detectado",
      descricao: "12 clientes enterprise com padrão de comportamento indicativo de cancelamento",
      impacto: "Receita em risco: R$ 450.000",
      acao: "Ativar programa de retenção",
      confianca: 94,
      prioridade: "critica",
    },
    {
      tipo: "otimizacao",
      titulo: "Gargalo de Processo Identificado",
      descricao: "Aprovações manuais reduzem eficiência em 32% no departamento financeiro",
      impacto: "Economia potencial: R$ 85.000/mês",
      acao: "Implementar automação",
      confianca: 91,
      prioridade: "media",
    },
    {
      tipo: "tendencia",
      titulo: "Padrão Sazonal Detectado",
      descricao: "Demanda por manutenção aumenta 45% nos meses de junho-agosto",
      impacto: "Oportunidade de planejamento",
      acao: "Ajustar recursos e estoque",
      confianca: 96,
      prioridade: "baixa",
    },
  ]

  const automacaoRPA = [
    {
      nome: "Processamento de Faturas",
      status: "ativo",
      economia: 25000,
      tempoEconomizado: 120,
      precisao: 98.5,
      processosAutomatizados: 1250,
    },
    {
      nome: "Onboarding de Funcionários",
      status: "ativo",
      economia: 15000,
      tempoEconomizado: 80,
      precisao: 95.2,
      processosAutomatizados: 45,
    },
    {
      nome: "Relatórios Financeiros",
      status: "pausado",
      economia: 18000,
      tempoEconomizado: 60,
      precisao: 97.1,
      processosAutomatizados: 890,
    },
    {
      nome: "Gestão de Contratos",
      status: "desenvolvimento",
      economia: 0,
      tempoEconomizado: 0,
      precisao: 0,
      processosAutomatizados: 0,
    },
  ]

  const metricsIA = {
    totalPredicoes: 15847,
    precisaoMedia: 91.2,
    economiaTotal: 1250000,
    processosAutomatizados: 2185,
    alertasGerados: 156,
    insightsAtivos: 23,
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "ativo":
        return "bg-green-100 text-green-800"
      case "treinando":
        return "bg-blue-100 text-blue-800"
      case "pausado":
        return "bg-yellow-100 text-yellow-800"
      case "desenvolvimento":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPrioridadeColor = (prioridade) => {
    switch (prioridade) {
      case "critica":
        return "bg-red-100 text-red-800 border-red-200"
      case "alta":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "media":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "baixa":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTipoIcon = (tipo) => {
    switch (tipo) {
      case "oportunidade":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "risco":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "otimizacao":
        return <Zap className="h-4 w-4 text-blue-600" />
      case "tendencia":
        return <Activity className="h-4 w-4 text-purple-600" />
      default:
        return <Lightbulb className="h-4 w-4 text-gray-600" />
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">IA Preditiva Empresarial</h1>
            <p className="text-muted-foreground">
              Inteligência artificial avançada para previsões, automação e insights estratégicos
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Treinar Modelo
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar Dados
            </Button>
            <Button>
              <RefreshCw className="h-4 w-4 mr-2" />
              Atualizar IA
            </Button>
          </div>
        </div>

        {/* KPIs da IA */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Predições Totais</p>
                  <p className="text-2xl font-bold">{metricsIA.totalPredicoes.toLocaleString()}</p>
                </div>
                <Brain className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Precisão Média</p>
                  <p className="text-2xl font-bold">{metricsIA.precisaoMedia}%</p>
                </div>
                <Target className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Economia Total</p>
                  <p className="text-2xl font-bold">{formatCurrency(metricsIA.economiaTotal)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Processos Automatizados</p>
                  <p className="text-2xl font-bold">{metricsIA.processosAutomatizados}</p>
                </div>
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Alertas Gerados</p>
                  <p className="text-2xl font-bold">{metricsIA.alertasGerados}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Insights Ativos</p>
                  <p className="text-2xl font-bold">{metricsIA.insightsAtivos}</p>
                </div>
                <Lightbulb className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard IA</TabsTrigger>
            <TabsTrigger value="modelos">Modelos</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="automacao">Automação RPA</TabsTrigger>
            <TabsTrigger value="sentimento">Análise Sentimento</TabsTrigger>
            <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Modelos Ativos */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cpu className="h-5 w-5" />
                    Modelos de IA Ativos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {modelosIA.map((modelo, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{modelo.nome}</h4>
                          <p className="text-sm text-muted-foreground">
                            Precisão: {modelo.precisao}% | Atualizado: {modelo.ultimaAtualizacao}
                          </p>
                        </div>
                        <Badge className={getStatusColor(modelo.status)}>{modelo.status}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Performance em Tempo Real */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Performance em Tempo Real
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>CPU IA</span>
                      <div className="flex items-center gap-2">
                        <Progress value={78} className="w-20" />
                        <span className="text-sm">78%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Memória</span>
                      <div className="flex items-center gap-2">
                        <Progress value={65} className="w-20" />
                        <span className="text-sm">65%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Processamento</span>
                      <div className="flex items-center gap-2">
                        <Progress value={92} className="w-20" />
                        <span className="text-sm">92%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Rede Neural</span>
                      <div className="flex items-center gap-2">
                        <Progress value={88} className="w-20" />
                        <span className="text-sm">88%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Insights Críticos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Insights Críticos da IA
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {insightsIA.slice(0, 4).map((insight, idx) => (
                    <div key={idx} className={`p-4 border rounded-lg ${getPrioridadeColor(insight.prioridade)}`}>
                      <div className="flex items-start gap-3">
                        {getTipoIcon(insight.tipo)}
                        <div className="flex-1">
                          <h4 className="font-medium">{insight.titulo}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{insight.descricao}</p>
                          <p className="text-sm font-medium mt-2">{insight.impacto}</p>
                          <div className="flex items-center justify-between mt-3">
                            <Badge variant="outline">{insight.confianca}% confiança</Badge>
                            <Button size="sm">{insight.acao}</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="modelos" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {modelosIA.map((modelo, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {modelo.nome}
                      <Badge className={getStatusColor(modelo.status)}>{modelo.status}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span>Precisão</span>
                        <span className="font-bold">{modelo.precisao}%</span>
                      </div>
                      <Progress value={modelo.precisao} />

                      {modelo.tipo === "vendas" && (
                        <div className="space-y-2">
                          <h5 className="font-medium">Previsões</h5>
                          <div className="text-sm space-y-1">
                            <div className="flex justify-between">
                              <span>Próximo mês:</span>
                              <span>{formatCurrency(modelo.predicoes.proximoMes.valor)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Trimestre:</span>
                              <span>{formatCurrency(modelo.predicoes.proximoTrimestre.valor)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Ano:</span>
                              <span>{formatCurrency(modelo.predicoes.proximoAno.valor)}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {modelo.tipo === "churn" && (
                        <div className="space-y-2">
                          <h5 className="font-medium">Análise de Risco</h5>
                          <div className="text-sm space-y-1">
                            <div className="flex justify-between">
                              <span>Risco Baixo:</span>
                              <span className="text-green-600">{modelo.predicoes.riscoBaixo} clientes</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Risco Médio:</span>
                              <span className="text-yellow-600">{modelo.predicoes.riscoMedio} clientes</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Risco Alto:</span>
                              <span className="text-red-600">{modelo.predicoes.riscoAlto} clientes</span>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          Detalhes
                        </Button>
                        <Button size="sm" variant="outline">
                          <Settings className="h-4 w-4 mr-2" />
                          Configurar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="space-y-4">
              {insightsIA.map((insight, idx) => (
                <Card key={idx} className={`border ${getPrioridadeColor(insight.prioridade)}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-white rounded-lg shadow-sm">{getTipoIcon(insight.tipo)}</div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{insight.titulo}</h3>
                            <p className="text-muted-foreground">{insight.descricao}</p>
                            <p className="font-medium text-primary mt-2">{insight.impacto}</p>
                          </div>
                          <div className="flex gap-2">
                            <Badge variant="outline">{insight.confianca}% confiança</Badge>
                            <Badge className={getPrioridadeColor(insight.prioridade)}>{insight.prioridade}</Badge>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <Button>{insight.acao}</Button>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-2" />
                              Analisar
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download className="h-4 w-4 mr-2" />
                              Relatório
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="automacao" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {automacaoRPA.map((rpa, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {rpa.nome}
                      <Badge className={getStatusColor(rpa.status)}>{rpa.status}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Economia Mensal</p>
                          <p className="font-bold text-green-600">{formatCurrency(rpa.economia)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Tempo Economizado</p>
                          <p className="font-bold">{rpa.tempoEconomizado}h/mês</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Precisão</p>
                          <p className="font-bold">{rpa.precisao}%</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Processos</p>
                          <p className="font-bold">{rpa.processosAutomatizados}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {rpa.status === "ativo" ? (
                          <Button size="sm" variant="outline">
                            <Pause className="h-4 w-4 mr-2" />
                            Pausar
                          </Button>
                        ) : (
                          <Button size="sm">
                            <Play className="h-4 w-4 mr-2" />
                            Iniciar
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <Settings className="h-4 w-4 mr-2" />
                          Configurar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sentimento" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Análise de Sentimento Geral</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-600">4.3/5</div>
                      <p className="text-muted-foreground">Satisfação Geral</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Muito Positivo</span>
                        <div className="flex items-center gap-2">
                          <Progress value={65} className="w-20" />
                          <span className="text-sm">65%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Positivo</span>
                        <div className="flex items-center gap-2">
                          <Progress value={25} className="w-20" />
                          <span className="text-sm">25%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Neutro</span>
                        <div className="flex items-center gap-2">
                          <Progress value={8} className="w-20" />
                          <span className="text-sm">8%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Negativo</span>
                        <div className="flex items-center gap-2">
                          <Progress value={2} className="w-20" />
                          <span className="text-sm">2%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Alertas de Sentimento</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <span className="font-medium text-red-800">Cliente Insatisfeito</span>
                      </div>
                      <p className="text-sm text-red-600 mt-1">
                        Empresa XYZ demonstrou insatisfação em 3 interações recentes
                      </p>
                    </div>
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-yellow-600" />
                        <span className="font-medium text-yellow-800">Tempo de Resposta</span>
                      </div>
                      <p className="text-sm text-yellow-600 mt-1">
                        Aumento de 15% em reclamações sobre tempo de atendimento
                      </p>
                    </div>
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="font-medium text-green-800">Melhoria Detectada</span>
                      </div>
                      <p className="text-sm text-green-600 mt-1">
                        Satisfação com suporte técnico aumentou 12% este mês
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="configuracoes" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Configurações de IA</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Nível de Confiança Mínimo</label>
                    <div className="flex items-center gap-4 mt-2">
                      <Input
                        type="range"
                        min="50"
                        max="99"
                        value={confidence}
                        onChange={(e) => setConfidence(Number(e.target.value))}
                        className="flex-1"
                      />
                      <span className="text-sm font-medium w-12">{confidence}%</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Modelo Principal</label>
                    <Select value={selectedModel} onValueChange={setSelectedModel}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vendas">Previsão de Vendas</SelectItem>
                        <SelectItem value="churn">Análise de Churn</SelectItem>
                        <SelectItem value="processos">Otimização de Processos</SelectItem>
                        <SelectItem value="sentimento">Análise de Sentimento</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Frequência de Atualização</label>
                    <Select defaultValue="diaria">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tempo-real">Tempo Real</SelectItem>
                        <SelectItem value="horaria">A cada hora</SelectItem>
                        <SelectItem value="diaria">Diária</SelectItem>
                        <SelectItem value="semanal">Semanal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Treinamento de Modelos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Dados de Treinamento</label>
                    <Textarea placeholder="Cole aqui os dados para treinar o modelo..." className="mt-2" rows={4} />
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1">
                      <Upload className="h-4 w-4 mr-2" />
                      Carregar Dados
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      <Brain className="h-4 w-4 mr-2" />
                      Treinar Modelo
                    </Button>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Database className="h-4 w-4 text-blue-600" />
                      <span className="font-medium text-blue-800">Status do Treinamento</span>
                    </div>
                    <p className="text-sm text-blue-600 mt-1">Último treinamento: 15/01/2024 às 14:30</p>
                    <Progress value={100} className="mt-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

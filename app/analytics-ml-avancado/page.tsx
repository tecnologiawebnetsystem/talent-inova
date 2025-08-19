"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Brain,
  Users,
  Shield,
  TrendingUp,
  Eye,
  Target,
  Zap,
  Activity,
  AlertTriangle,
  CheckCircle,
  Database,
  Cpu,
  Layers,
} from "lucide-react"

export default function AnalyticsMLAvancadoPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedCustomer, setSelectedCustomer] = useState("all")
  const [fraudAlerts, setFraudAlerts] = useState(3)
  const [mlModelsRunning, setMlModelsRunning] = useState(8)

  const analyticsMetrics = {
    totalCustomers: 2847,
    behaviorPatterns: 156,
    fraudDetected: 12,
    mlAccuracy: 96.8,
    dataProcessed: "15.2TB",
    predictiveModels: 12,
    realTimeInsights: 1247,
    customerSatisfaction: 9.2,
  }

  const customer360Data = [
    {
      id: "C001",
      name: "Empresa Alpha Ltda",
      segment: "Enterprise",
      value: 450000,
      satisfaction: 9.1,
      churnRisk: 15,
      interactions: 234,
      lastPurchase: "2024-01-10",
      predictedValue: 520000,
      behaviorScore: 87,
    },
    {
      id: "C002",
      name: "Beta Solutions",
      segment: "Mid-Market",
      value: 180000,
      satisfaction: 8.7,
      churnRisk: 35,
      interactions: 156,
      lastPurchase: "2024-01-08",
      predictedValue: 165000,
      behaviorScore: 72,
    },
    {
      id: "C003",
      name: "Gamma Tech",
      segment: "SMB",
      value: 85000,
      satisfaction: 9.5,
      churnRisk: 8,
      interactions: 89,
      lastPurchase: "2024-01-12",
      predictedValue: 95000,
      behaviorScore: 94,
    },
  ]

  const behaviorPatterns = [
    {
      pattern: "High-Value Early Adopters",
      customers: 156,
      characteristics: "Adotam novas funcionalidades rapidamente, alto valor de vida",
      revenue: 2400000,
      retention: 95,
      actions: ["Programa VIP", "Beta Testing", "Feedback Prioritário"],
    },
    {
      pattern: "Price-Sensitive Churners",
      customers: 89,
      characteristics: "Sensíveis a preço, risco alto de churn",
      revenue: 450000,
      retention: 65,
      actions: ["Desconto Retenção", "Plano Básico", "Suporte Proativo"],
    },
    {
      pattern: "Feature-Heavy Users",
      customers: 234,
      characteristics: "Usam muitas funcionalidades, alta satisfação",
      revenue: 1800000,
      retention: 92,
      actions: ["Upsell Premium", "Treinamento Avançado", "Consultoria"],
    },
    {
      pattern: "Seasonal Buyers",
      customers: 67,
      characteristics: "Compras sazonais, padrão previsível",
      revenue: 320000,
      retention: 78,
      actions: ["Campanhas Sazonais", "Estoque Antecipado", "Promoções"],
    },
  ]

  const fraudDetection = [
    {
      id: "F001",
      type: "Transação Suspeita",
      severity: "Alta",
      description: "Múltiplas transações de alto valor em horário atípico",
      customer: "Empresa Delta Corp",
      amount: 85000,
      confidence: 94,
      timestamp: "2024-01-15 23:45",
      status: "Investigando",
    },
    {
      id: "F002",
      type: "Padrão Anômalo",
      severity: "Média",
      description: "Mudança súbita no padrão de compras",
      customer: "Epsilon Industries",
      amount: 25000,
      confidence: 87,
      timestamp: "2024-01-15 14:20",
      status: "Resolvido",
    },
    {
      id: "F003",
      type: "Acesso Suspeito",
      severity: "Crítica",
      description: "Login de localização não usual",
      customer: "Zeta Solutions",
      amount: 0,
      confidence: 98,
      timestamp: "2024-01-15 02:15",
      status: "Bloqueado",
    },
  ]

  const mlModels = [
    {
      name: "Customer Lifetime Value",
      type: "Regression",
      accuracy: 94.2,
      status: "Active",
      lastTrained: "2024-01-14",
      predictions: 2847,
      algorithm: "XGBoost",
    },
    {
      name: "Churn Prediction",
      type: "Classification",
      accuracy: 91.8,
      status: "Active",
      lastTrained: "2024-01-13",
      predictions: 2847,
      algorithm: "Random Forest",
    },
    {
      name: "Fraud Detection",
      type: "Anomaly Detection",
      accuracy: 96.5,
      status: "Active",
      lastTrained: "2024-01-15",
      predictions: 15647,
      algorithm: "Isolation Forest",
    },
    {
      name: "Demand Forecasting",
      type: "Time Series",
      accuracy: 89.3,
      status: "Training",
      lastTrained: "2024-01-12",
      predictions: 0,
      algorithm: "LSTM",
    },
    {
      name: "Sentiment Analysis",
      type: "NLP",
      accuracy: 93.7,
      status: "Active",
      lastTrained: "2024-01-14",
      predictions: 5634,
      algorithm: "BERT",
    },
    {
      name: "Price Optimization",
      type: "Optimization",
      accuracy: 87.9,
      status: "Active",
      lastTrained: "2024-01-11",
      predictions: 1234,
      algorithm: "Genetic Algorithm",
    },
  ]

  const clusteringResults = [
    {
      cluster: "Champions",
      size: 234,
      characteristics: "Alto valor, alta frequência, recente",
      avgValue: 125000,
      retention: 96,
      color: "bg-green-500",
    },
    {
      cluster: "Loyal Customers",
      size: 456,
      characteristics: "Médio valor, alta frequência, recente",
      avgValue: 75000,
      retention: 89,
      color: "bg-blue-500",
    },
    {
      cluster: "Potential Loyalists",
      size: 678,
      characteristics: "Médio valor, baixa frequência, recente",
      avgValue: 45000,
      retention: 72,
      color: "bg-yellow-500",
    },
    {
      cluster: "At Risk",
      size: 234,
      characteristics: "Alto valor, baixa frequência, antigo",
      avgValue: 95000,
      retention: 45,
      color: "bg-orange-500",
    },
    {
      cluster: "Cannot Lose Them",
      size: 89,
      characteristics: "Alto valor, baixa frequência, muito antigo",
      avgValue: 180000,
      retention: 35,
      color: "bg-red-500",
    },
  ]

  const processOptimization = [
    {
      process: "Aprovação de Contratos",
      currentTime: 5.2,
      optimizedTime: 2.1,
      improvement: 60,
      savings: 45000,
      bottlenecks: ["Aprovação Manual", "Validação Jurídica"],
    },
    {
      process: "Onboarding de Clientes",
      currentTime: 8.5,
      optimizedTime: 4.2,
      improvement: 51,
      savings: 32000,
      bottlenecks: ["Documentação", "Configuração Sistema"],
    },
    {
      process: "Processamento de Faturas",
      currentTime: 3.8,
      optimizedTime: 1.5,
      improvement: 61,
      savings: 28000,
      bottlenecks: ["Validação Manual", "Reconciliação"],
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Crítica":
        return "bg-red-100 text-red-800 border-red-200"
      case "Alta":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Média":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getChurnRiskColor = (risk: number) => {
    if (risk < 20) return "text-green-600"
    if (risk < 50) return "text-yellow-600"
    return "text-red-600"
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics e Machine Learning Avançado</h1>
          <p className="text-muted-foreground">
            Customer 360°, análise comportamental, detecção de fraudes e otimização de processos
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Database className="h-4 w-4 mr-2" />
            Treinar Modelos
          </Button>
          <Button>
            <Brain className="h-4 w-4 mr-2" />
            Executar Análise
          </Button>
        </div>
      </div>

      {/* Analytics Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{analyticsMetrics.totalCustomers.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Clientes Analisados</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{analyticsMetrics.mlAccuracy}%</p>
                <p className="text-xs text-muted-foreground">Precisão ML</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-red-600" />
              <div>
                <p className="text-2xl font-bold">{analyticsMetrics.fraudDetected}</p>
                <p className="text-xs text-muted-foreground">Fraudes Detectadas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{analyticsMetrics.dataProcessed}</p>
                <p className="text-xs text-muted-foreground">Dados Processados</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="customer360">Customer 360°</TabsTrigger>
          <TabsTrigger value="comportamento">Comportamento</TabsTrigger>
          <TabsTrigger value="fraudes">Detecção Fraudes</TabsTrigger>
          <TabsTrigger value="modelos">Modelos ML</TabsTrigger>
          <TabsTrigger value="otimizacao">Otimização</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Modelos ML em Tempo Real
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Modelos Ativos</span>
                    <Badge className="bg-green-100 text-green-800">{mlModelsRunning}/12</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Predições Hoje</span>
                    <span className="font-bold">15,647</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Precisão Média</span>
                    <span className="font-bold text-green-600">{analyticsMetrics.mlAccuracy}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Alertas Gerados</span>
                    <Badge variant="destructive">{fraudAlerts}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="h-5 w-5" />
                  Clustering de Clientes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {clusteringResults.slice(0, 4).map((cluster, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${cluster.color}`} />
                        <div>
                          <div className="font-medium text-sm">{cluster.cluster}</div>
                          <div className="text-xs text-muted-foreground">{cluster.size} clientes</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-sm">{formatCurrency(cluster.avgValue)}</div>
                        <div className="text-xs text-muted-foreground">{cluster.retention}% retenção</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Alertas Críticos de IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {fraudDetection.slice(0, 3).map((alert) => (
                  <div key={alert.id} className={`p-4 border rounded-lg ${getSeverityColor(alert.severity)}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        <span className="font-medium">{alert.type}</span>
                      </div>
                      <Badge variant="outline">{alert.confidence}% confiança</Badge>
                    </div>
                    <p className="text-sm mb-2">{alert.description}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span>Cliente: {alert.customer}</span>
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customer360" className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Visão 360° dos Clientes</h3>
            <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Clientes</SelectItem>
                <SelectItem value="enterprise">Enterprise</SelectItem>
                <SelectItem value="mid-market">Mid-Market</SelectItem>
                <SelectItem value="smb">SMB</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {customer360Data.map((customer) => (
              <Card key={customer.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{customer.name}</CardTitle>
                      <CardDescription>
                        ID: {customer.id} • Segmento: {customer.segment}
                      </CardDescription>
                    </div>
                    <Badge variant="outline">{customer.segment}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Valor do Cliente</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Atual:</span>
                          <span className="font-bold">{formatCurrency(customer.value)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Previsto:</span>
                          <span className="font-bold text-green-600">{formatCurrency(customer.predictedValue)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Última compra:</span>
                          <span className="text-sm">{customer.lastPurchase}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">Satisfação</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-green-600">{customer.satisfaction}</span>
                          <span className="text-sm text-muted-foreground">/10</span>
                        </div>
                        <Progress value={customer.satisfaction * 10} className="h-2" />
                        <div className="text-xs text-muted-foreground">{customer.interactions} interações</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">Risco de Churn</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-2xl font-bold ${getChurnRiskColor(customer.churnRisk)}`}>
                            {customer.churnRisk}%
                          </span>
                        </div>
                        <Progress value={customer.churnRisk} className="h-2" />
                        <div className="text-xs text-muted-foreground">
                          {customer.churnRisk < 20
                            ? "Baixo risco"
                            : customer.churnRisk < 50
                              ? "Risco médio"
                              : "Alto risco"}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">Score Comportamental</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-blue-600">{customer.behaviorScore}</span>
                          <span className="text-sm text-muted-foreground">/100</span>
                        </div>
                        <Progress value={customer.behaviorScore} className="h-2" />
                        <div className="text-xs text-muted-foreground">
                          {customer.behaviorScore > 80 ? "Excelente" : customer.behaviorScore > 60 ? "Bom" : "Regular"}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-2">
                    <Button size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Ver Detalhes
                    </Button>
                    <Button size="sm" variant="outline">
                      <Target className="h-4 w-4 mr-2" />
                      Criar Campanha
                    </Button>
                    <Button size="sm" variant="outline">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Análise Preditiva
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="comportamento" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Padrões Comportamentais Identificados
              </CardTitle>
              <CardDescription>
                IA identificou {behaviorPatterns.length} padrões distintos de comportamento de clientes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {behaviorPatterns.map((pattern, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-lg">{pattern.pattern}</h4>
                          <Badge variant="outline">{pattern.customers} clientes</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{pattern.characteristics}</p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Receita Total:</span>
                            <div className="font-bold text-green-600">{formatCurrency(pattern.revenue)}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Retenção:</span>
                            <div className="font-bold">{pattern.retention}%</div>
                          </div>
                        </div>
                        <div>
                          <span className="text-sm font-medium">Ações Recomendadas:</span>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {pattern.actions.map((action, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {action}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fraudes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Sistema de Detecção de Fraudes
              </CardTitle>
              <CardDescription>IA monitora transações em tempo real e identifica padrões suspeitos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-red-600" />
                    <div className="text-2xl font-bold">{fraudDetection.length}</div>
                    <div className="text-xs text-muted-foreground">Alertas Ativos</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
                    <div className="text-2xl font-bold">99.2%</div>
                    <div className="text-xs text-muted-foreground">Precisão</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Eye className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <div className="text-2xl font-bold">24/7</div>
                    <div className="text-xs text-muted-foreground">Monitoramento</div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4">
                {fraudDetection.map((fraud) => (
                  <div key={fraud.id} className={`p-4 border rounded-lg ${getSeverityColor(fraud.severity)}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        <span className="font-semibold">{fraud.type}</span>
                        <Badge variant="outline">{fraud.severity}</Badge>
                      </div>
                      <Badge variant="outline">{fraud.confidence}% confiança</Badge>
                    </div>
                    <p className="text-sm mb-3">{fraud.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Cliente:</span>
                        <div className="font-medium">{fraud.customer}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Valor:</span>
                        <div className="font-medium">{fraud.amount > 0 ? formatCurrency(fraud.amount) : "N/A"}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Status:</span>
                        <div className="font-medium">{fraud.status}</div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm">Investigar</Button>
                      <Button size="sm" variant="outline">
                        Marcar como Falso Positivo
                      </Button>
                      <Button size="sm" variant="outline">
                        Bloquear
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="modelos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="h-5 w-5" />
                Modelos de Machine Learning
              </CardTitle>
              <CardDescription>{mlModels.length} modelos ativos processando dados em tempo real</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mlModels.map((model, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold">{model.name}</h4>
                        <Badge
                          className={
                            model.status === "Active" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                          }
                        >
                          {model.status}
                        </Badge>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Tipo:</span>
                          <span className="font-medium">{model.type}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Algoritmo:</span>
                          <span className="font-medium">{model.algorithm}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Precisão:</span>
                          <span className="font-bold text-green-600">{model.accuracy}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Predições:</span>
                          <span className="font-medium">{model.predictions.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Último Treino:</span>
                          <span className="font-medium">{model.lastTrained}</span>
                        </div>
                        <Progress value={model.accuracy} className="h-2" />
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          Detalhes
                        </Button>
                        <Button size="sm" variant="outline">
                          <Brain className="h-4 w-4 mr-2" />
                          Retreinar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="otimizacao" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Otimização de Processos com IA
              </CardTitle>
              <CardDescription>IA identifica gargalos e sugere melhorias para aumentar eficiência</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {processOptimization.map((process, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-lg">{process.process}</h4>
                        <Badge className="bg-green-100 text-green-800">{process.improvement}% melhoria</Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <h5 className="font-medium mb-2">Tempo Atual</h5>
                          <div className="text-2xl font-bold text-red-600">{process.currentTime}h</div>
                        </div>
                        <div>
                          <h5 className="font-medium mb-2">Tempo Otimizado</h5>
                          <div className="text-2xl font-bold text-green-600">{process.optimizedTime}h</div>
                        </div>
                        <div>
                          <h5 className="font-medium mb-2">Economia Mensal</h5>
                          <div className="text-2xl font-bold text-blue-600">{formatCurrency(process.savings)}</div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <h5 className="font-medium mb-2">Gargalos Identificados:</h5>
                        <div className="flex flex-wrap gap-2">
                          {process.bottlenecks.map((bottleneck, idx) => (
                            <Badge key={idx} variant="destructive" className="text-xs">
                              {bottleneck}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm">Implementar Otimização</Button>
                        <Button size="sm" variant="outline">
                          Ver Detalhes
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

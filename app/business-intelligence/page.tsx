"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  Database,
  BarChart3,
  Download,
  Upload,
  RefreshCw,
  Settings,
  Play,
  Pause,
  Eye,
  Clock,
  Zap,
  Target,
  Users,
  Activity,
  AlertTriangle,
  CheckCircle,
  Cpu,
  HardDrive,
  Network,
  Layers,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function BusinessIntelligencePage() {
  const [activeTab, setActiveTab] = useState("datawarehouse")
  const [selectedDataSource, setSelectedDataSource] = useState("todos")
  const [etlStatus, setEtlStatus] = useState("running")
  const [isProcessing, setIsProcessing] = useState(false)

  const dataWarehouseMetrics = {
    totalRecords: 15847293,
    storageUsed: 2.4, // TB
    storageTotal: 10, // TB
    dailyIngestion: 125000,
    queryPerformance: 0.85, // seconds average
    uptime: 99.97,
    activeConnections: 47,
    dataQuality: 96.8,
  }

  const dataSources = [
    {
      nome: "ERP Principal",
      tipo: "PostgreSQL",
      status: "conectado",
      registros: 8450000,
      ultimaSync: "2024-01-15 16:45:32",
      frequencia: "Tempo Real",
      qualidade: 98.5,
    },
    {
      nome: "CRM Vendas",
      tipo: "MySQL",
      status: "conectado",
      registros: 2340000,
      ultimaSync: "2024-01-15 16:44:15",
      frequencia: "5 minutos",
      qualidade: 97.2,
    },
    {
      nome: "Sistema Financeiro",
      tipo: "Oracle",
      status: "conectado",
      registros: 1890000,
      ultimaSync: "2024-01-15 16:43:28",
      frequencia: "Tempo Real",
      qualidade: 99.1,
    },
    {
      nome: "RH e Folha",
      tipo: "SQL Server",
      status: "conectado",
      registros: 567000,
      ultimaSync: "2024-01-15 16:42:10",
      frequencia: "Diário",
      qualidade: 96.8,
    },
    {
      nome: "E-commerce",
      tipo: "MongoDB",
      status: "sincronizando",
      registros: 3200000,
      ultimaSync: "2024-01-15 16:30:00",
      frequencia: "15 minutos",
      qualidade: 94.3,
    },
    {
      nome: "Logs de Sistema",
      tipo: "Elasticsearch",
      status: "conectado",
      registros: 45000000,
      ultimaSync: "2024-01-15 16:45:00",
      frequencia: "Streaming",
      qualidade: 92.7,
    },
  ]

  const etlPipelines = [
    {
      nome: "Vendas Consolidado",
      origem: "CRM + ERP + E-commerce",
      destino: "DW_Vendas",
      status: "executando",
      progresso: 78,
      tempoEstimado: "5 min",
      ultimaExecucao: "2024-01-15 16:30:00",
      registrosProcessados: 125000,
      erros: 0,
    },
    {
      nome: "Financeiro Diário",
      origem: "Sistema Financeiro",
      destino: "DW_Financeiro",
      status: "concluido",
      progresso: 100,
      tempoEstimado: "0 min",
      ultimaExecucao: "2024-01-15 16:00:00",
      registrosProcessados: 45000,
      erros: 0,
    },
    {
      nome: "RH Analytics",
      origem: "RH e Folha",
      destino: "DW_RH",
      status: "agendado",
      progresso: 0,
      tempoEstimado: "15 min",
      ultimaExecucao: "2024-01-15 06:00:00",
      registrosProcessados: 0,
      erros: 0,
    },
    {
      nome: "Logs Processamento",
      origem: "Logs de Sistema",
      destino: "DW_Logs",
      status: "executando",
      progresso: 45,
      tempoEstimado: "8 min",
      ultimaExecucao: "2024-01-15 16:40:00",
      registrosProcessados: 890000,
      erros: 3,
    },
  ]

  const selfServiceReports = [
    {
      nome: "Análise de Vendas por Região",
      criador: "João Silva - Comercial",
      dataModificacao: "2024-01-15",
      visualizacoes: 247,
      tipo: "Dashboard",
      status: "publicado",
      compartilhado: true,
    },
    {
      nome: "ROI Campanhas Marketing",
      criador: "Maria Santos - Marketing",
      dataModificacao: "2024-01-14",
      visualizacoes: 156,
      tipo: "Relatório",
      status: "rascunho",
      compartilhado: false,
    },
    {
      nome: "Performance Operacional",
      criador: "Carlos Lima - Operações",
      dataModificacao: "2024-01-13",
      visualizacoes: 89,
      tipo: "Dashboard",
      status: "publicado",
      compartilhado: true,
    },
    {
      nome: "Análise de Custos Departamental",
      criador: "Ana Costa - Financeiro",
      dataModificacao: "2024-01-12",
      visualizacoes: 203,
      tipo: "Relatório",
      status: "publicado",
      compartilhado: true,
    },
  ]

  const bigDataAnalytics = [
    {
      nome: "Análise de Comportamento do Cliente",
      dataset: "15.2M registros",
      algoritmo: "Machine Learning - Clustering",
      status: "processando",
      progresso: 67,
      insights: 23,
      confianca: 94,
      tempoProcessamento: "2h 15m",
    },
    {
      nome: "Previsão de Demanda",
      dataset: "8.7M registros",
      algoritmo: "Deep Learning - LSTM",
      status: "concluido",
      progresso: 100,
      insights: 45,
      confianca: 91,
      tempoProcessamento: "1h 32m",
    },
    {
      nome: "Detecção de Anomalias",
      dataset: "32.1M registros",
      algoritmo: "Isolation Forest",
      status: "executando",
      progresso: 34,
      insights: 12,
      confianca: 87,
      tempoProcessamento: "3h 45m",
    },
    {
      nome: "Análise de Sentimento",
      dataset: "5.4M registros",
      algoritmo: "NLP - Transformer",
      status: "agendado",
      progresso: 0,
      insights: 0,
      confianca: 0,
      tempoProcessamento: "45m",
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "conectado":
      case "concluido":
      case "publicado":
        return "bg-green-100 text-green-800"
      case "sincronizando":
      case "executando":
      case "processando":
        return "bg-blue-100 text-blue-800"
      case "agendado":
      case "rascunho":
        return "bg-yellow-100 text-yellow-800"
      case "erro":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "conectado":
      case "concluido":
      case "publicado":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "sincronizando":
      case "executando":
      case "processando":
        return <RefreshCw className="h-4 w-4 text-blue-600 animate-spin" />
      case "agendado":
      case "rascunho":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "erro":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const formatBytes = (bytes, decimals = 2) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i]
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Business Intelligence Completo</h1>
            <p className="text-muted-foreground">
              Data Warehouse integrado, ETL automatizado, relatórios self-service e análise de big data
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Importar Dados
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar BI
            </Button>
            <Button>
              <RefreshCw className="h-4 w-4 mr-2" />
              Sincronizar Tudo
            </Button>
          </div>
        </div>

        {/* Métricas do Data Warehouse */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Registros Totais</p>
                  <p className="text-2xl font-bold">{dataWarehouseMetrics.totalRecords.toLocaleString()}</p>
                </div>
                <Database className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Armazenamento</p>
                  <p className="text-2xl font-bold">
                    {dataWarehouseMetrics.storageUsed}TB / {dataWarehouseMetrics.storageTotal}TB
                  </p>
                  <Progress
                    value={(dataWarehouseMetrics.storageUsed / dataWarehouseMetrics.storageTotal) * 100}
                    className="mt-2"
                  />
                </div>
                <HardDrive className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ingestão Diária</p>
                  <p className="text-2xl font-bold">{dataWarehouseMetrics.dailyIngestion.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">registros/dia</p>
                </div>
                <Activity className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Performance Query</p>
                  <p className="text-2xl font-bold">{dataWarehouseMetrics.queryPerformance}s</p>
                  <p className="text-xs text-muted-foreground">tempo médio</p>
                </div>
                <Zap className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="datawarehouse">Data Warehouse</TabsTrigger>
            <TabsTrigger value="etl">ETL Pipelines</TabsTrigger>
            <TabsTrigger value="selfservice">Self-Service</TabsTrigger>
            <TabsTrigger value="bigdata">Big Data</TabsTrigger>
            <TabsTrigger value="olap">OLAP Cubes</TabsTrigger>
            <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="datawarehouse" className="space-y-6">
            {/* Status Geral do DW */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cpu className="h-5 w-5" />
                    Performance do Sistema
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>CPU</span>
                      <div className="flex items-center gap-2">
                        <Progress value={67} className="w-20" />
                        <span className="text-sm">67%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Memória</span>
                      <div className="flex items-center gap-2">
                        <Progress value={54} className="w-20" />
                        <span className="text-sm">54%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>I/O Disco</span>
                      <div className="flex items-center gap-2">
                        <Progress value={32} className="w-20" />
                        <span className="text-sm">32%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Rede</span>
                      <div className="flex items-center gap-2">
                        <Progress value={28} className="w-20" />
                        <span className="text-sm">28%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Network className="h-5 w-5" />
                    Conexões Ativas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600">{dataWarehouseMetrics.activeConnections}</div>
                    <p className="text-muted-foreground">conexões simultâneas</p>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Aplicações</span>
                        <span>23</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Usuários</span>
                        <span>18</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>ETL</span>
                        <span>6</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Qualidade dos Dados
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600">{dataWarehouseMetrics.dataQuality}%</div>
                    <p className="text-muted-foreground">qualidade geral</p>
                    <Progress value={dataWarehouseMetrics.dataQuality} className="mt-4" />
                    <div className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Completude</span>
                        <span className="text-green-600">98.2%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Consistência</span>
                        <span className="text-green-600">96.8%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Precisão</span>
                        <span className="text-green-600">95.4%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Fontes de Dados */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Fontes de Dados Conectadas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dataSources.map((source, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Database className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{source.nome}</h4>
                          <p className="text-sm text-muted-foreground">{source.tipo}</p>
                          <p className="text-xs text-muted-foreground">{source.registros.toLocaleString()} registros</p>
                        </div>
                      </div>
                      <div className="text-right space-y-2">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(source.status)}
                          <Badge className={getStatusColor(source.status)}>{source.status}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">Última sync: {source.ultimaSync}</p>
                        <p className="text-xs">Qualidade: {source.qualidade}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="etl" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {etlPipelines.map((pipeline, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {pipeline.nome}
                      <div className="flex items-center gap-2">
                        {getStatusIcon(pipeline.status)}
                        <Badge className={getStatusColor(pipeline.status)}>{pipeline.status}</Badge>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm space-y-1">
                        <div className="flex justify-between">
                          <span>Origem:</span>
                          <span className="font-medium">{pipeline.origem}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Destino:</span>
                          <span className="font-medium">{pipeline.destino}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Registros:</span>
                          <span className="font-medium">{pipeline.registrosProcessados.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Erros:</span>
                          <span className={`font-medium ${pipeline.erros > 0 ? "text-red-600" : "text-green-600"}`}>
                            {pipeline.erros}
                          </span>
                        </div>
                      </div>

                      {pipeline.status === "executando" && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progresso</span>
                            <span>{pipeline.progresso}%</span>
                          </div>
                          <Progress value={pipeline.progresso} />
                          <p className="text-xs text-muted-foreground">Tempo estimado: {pipeline.tempoEstimado}</p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          Logs
                        </Button>
                        <Button size="sm" variant="outline">
                          <Settings className="h-4 w-4 mr-2" />
                          Configurar
                        </Button>
                        {pipeline.status === "executando" ? (
                          <Button size="sm" variant="outline">
                            <Pause className="h-4 w-4 mr-2" />
                            Pausar
                          </Button>
                        ) : (
                          <Button size="sm">
                            <Play className="h-4 w-4 mr-2" />
                            Executar
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="selfservice" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Relatórios Self-Service</h3>
                <p className="text-muted-foreground">Relatórios criados pelos usuários</p>
              </div>
              <Button>
                <BarChart3 className="h-4 w-4 mr-2" />
                Criar Novo Relatório
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {selfServiceReports.map((report, idx) => (
                <Card key={idx}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-medium">{report.nome}</h4>
                        <p className="text-sm text-muted-foreground">{report.criador}</p>
                        <p className="text-xs text-muted-foreground">
                          Modificado em {new Date(report.dataModificacao).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                        <Badge variant="outline">{report.tipo}</Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          <span>{report.visualizacoes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{report.compartilhado ? "Compartilhado" : "Privado"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        Visualizar
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Exportar
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Editar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bigdata" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {bigDataAnalytics.map((analysis, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {analysis.nome}
                      <Badge className={getStatusColor(analysis.status)}>{analysis.status}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm space-y-2">
                        <div className="flex justify-between">
                          <span>Dataset:</span>
                          <span className="font-medium">{analysis.dataset}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Algoritmo:</span>
                          <span className="font-medium">{analysis.algoritmo}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Insights:</span>
                          <span className="font-medium">{analysis.insights}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Confiança:</span>
                          <span className="font-medium">{analysis.confianca}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tempo:</span>
                          <span className="font-medium">{analysis.tempoProcessamento}</span>
                        </div>
                      </div>

                      {(analysis.status === "processando" || analysis.status === "executando") && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progresso</span>
                            <span>{analysis.progresso}%</span>
                          </div>
                          <Progress value={analysis.progresso} />
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          Resultados
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Exportar
                        </Button>
                        {analysis.status === "agendado" && (
                          <Button size="sm">
                            <Play className="h-4 w-4 mr-2" />
                            Executar
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="olap" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="h-5 w-5" />
                    Cubos OLAP Disponíveis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { nome: "Vendas", dimensoes: 8, medidas: 15, tamanho: "2.3 GB" },
                      { nome: "Financeiro", dimensoes: 6, medidas: 12, tamanho: "1.8 GB" },
                      { nome: "RH", dimensoes: 5, medidas: 9, tamanho: "0.9 GB" },
                      { nome: "Operacional", dimensoes: 7, medidas: 11, tamanho: "1.5 GB" },
                    ].map((cube, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{cube.nome}</h4>
                          <p className="text-sm text-muted-foreground">
                            {cube.dimensoes} dimensões, {cube.medidas} medidas
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{cube.tamanho}</p>
                          <Button size="sm" variant="outline">
                            Explorar
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance OLAP</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Queries/min</span>
                      <span className="font-bold">247</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Tempo médio resposta</span>
                      <span className="font-bold">0.85s</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Cache hit ratio</span>
                      <span className="font-bold">94.2%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Usuários ativos</span>
                      <span className="font-bold">23</span>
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
                  <CardTitle>Configurações do Data Warehouse</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Retenção de Dados (dias)</label>
                    <Input type="number" defaultValue="2555" className="mt-2" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Backup Automático</label>
                    <div className="flex items-center gap-2 mt-2">
                      <Switch defaultChecked />
                      <span className="text-sm">Diário às 02:00</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Compressão de Dados</label>
                    <Select defaultValue="lz4">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Sem compressão</SelectItem>
                        <SelectItem value="lz4">LZ4 (Rápida)</SelectItem>
                        <SelectItem value="gzip">GZIP (Balanceada)</SelectItem>
                        <SelectItem value="bzip2">BZIP2 (Máxima)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Configurações ETL</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Paralelismo Máximo</label>
                    <Input type="number" defaultValue="8" className="mt-2" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Retry em Falhas</label>
                    <div className="flex items-center gap-2 mt-2">
                      <Switch defaultChecked />
                      <span className="text-sm">Até 3 tentativas</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Notificações</label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center gap-2">
                        <Switch defaultChecked />
                        <span className="text-sm">Email em falhas</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch />
                        <span className="text-sm">Slack em sucessos</span>
                      </div>
                    </div>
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

"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Calendar,
  Clock,
  DollarSign,
  Car,
  Utensils,
  Plus,
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
  Upload,
  User,
  Building,
  Zap,
  Brain,
  Send,
  Eye,
  Edit,
  Trash2,
} from "lucide-react"

export default function SolicitacoesPage() {
  const [activeTab, setActiveTab] = useState("nova")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [tipoSolicitacao, setTipoSolicitacao] = useState("")
  const [urgencia, setUrgencia] = useState("normal")
  const [aprovacaoAutomatica, setAprovacaoAutomatica] = useState(false)

  const tiposSolicitacao = [
    // Categoria: Tempo e Presença
    {
      value: "ferias",
      label: "Férias",
      icon: Calendar,
      color: "text-blue-600",
      categoria: "Tempo e Presença",
      limite: "30 dias/ano",
    },
    {
      value: "licenca-medica",
      label: "Licença Médica",
      icon: FileText,
      color: "text-red-600",
      categoria: "Tempo e Presença",
      limite: "Conforme atestado",
    },
    {
      value: "licenca-maternidade",
      label: "Licença Maternidade",
      icon: User,
      color: "text-pink-600",
      categoria: "Tempo e Presença",
      limite: "120 dias",
    },
    {
      value: "home-office",
      label: "Home Office",
      icon: Building,
      color: "text-green-600",
      categoria: "Tempo e Presença",
      limite: "3 dias/semana",
    },
    {
      value: "banco-horas",
      label: "Compensação Banco de Horas",
      icon: Clock,
      color: "text-purple-600",
      categoria: "Tempo e Presença",
      limite: "Conforme saldo",
    },

    // Categoria: Financeiro
    {
      value: "adiantamento",
      label: "Adiantamento Salarial",
      icon: DollarSign,
      color: "text-green-600",
      categoria: "Financeiro",
      limite: "40% do salário",
    },
    {
      value: "vale-transporte",
      label: "Vale Transporte",
      icon: Car,
      color: "text-purple-600",
      categoria: "Financeiro",
      limite: "R$ 200/mês",
    },
    {
      value: "vale-refeicao",
      label: "Vale Refeição",
      icon: Utensils,
      color: "text-orange-600",
      categoria: "Financeiro",
      limite: "R$ 600/mês",
    },
    {
      value: "reembolso",
      label: "Reembolso de Despesas",
      icon: DollarSign,
      color: "text-blue-600",
      categoria: "Financeiro",
      limite: "Conforme política",
    },

    // Categoria: Desenvolvimento
    {
      value: "treinamento",
      label: "Treinamento/Curso",
      icon: FileText,
      color: "text-indigo-600",
      categoria: "Desenvolvimento",
      limite: "R$ 2.000/ano",
    },
    {
      value: "certificacao",
      label: "Certificação Profissional",
      icon: FileText,
      color: "text-yellow-600",
      categoria: "Desenvolvimento",
      limite: "1 por ano",
    },

    // Categoria: Equipamentos
    {
      value: "equipamento",
      label: "Equipamento de Trabalho",
      icon: Building,
      color: "text-gray-600",
      categoria: "Equipamentos",
      limite: "Conforme necessidade",
    },
    {
      value: "manutencao",
      label: "Manutenção de Equipamento",
      icon: Building,
      color: "text-red-600",
      categoria: "Equipamentos",
      limite: "Ilimitado",
    },

    // Categoria: Outros
    {
      value: "declaracao",
      label: "Declaração/Documento",
      icon: FileText,
      color: "text-teal-600",
      categoria: "Outros",
      limite: "Ilimitado",
    },
    {
      value: "mudanca-dados",
      label: "Alteração de Dados",
      icon: User,
      color: "text-cyan-600",
      categoria: "Outros",
      limite: "Ilimitado",
    },
  ]

  const solicitacoes = [
    {
      id: 1,
      tipo: "Férias",
      descricao: "Férias de final de ano - viagem em família",
      dataInicio: "2024-12-20",
      dataFim: "2024-01-05",
      status: "Aprovado",
      dataSolicitacao: "2024-11-15",
      aprovadoPor: "Maria Silva",
      valor: null,
      urgencia: "normal",
      workflow: "Funcionário → Gestor → RH → Aprovado",
      tempoAprovacao: "2 dias",
      observacoes: "Aprovado conforme planejamento anual de férias",
      anexos: ["atestado-medico.pdf"],
      categoria: "Tempo e Presença",
    },
    {
      id: 2,
      tipo: "Adiantamento",
      descricao: "Adiantamento para despesas médicas urgentes",
      valor: "R$ 1.500,00",
      status: "Pendente",
      dataSolicitacao: "2024-11-20",
      aprovadoPor: null,
      urgencia: "alta",
      workflow: "Funcionário → Gestor → Financeiro → Pendente",
      tempoAprovacao: "Em análise",
      observacoes: "Aguardando aprovação do departamento financeiro",
      anexos: ["orcamento-medico.pdf", "receita-medica.jpg"],
      categoria: "Financeiro",
    },
    {
      id: 3,
      tipo: "Treinamento",
      descricao: "Curso de Excel Avançado - Certificação Microsoft",
      valor: "R$ 800,00",
      status: "Aprovado",
      dataSolicitacao: "2024-11-18",
      aprovadoPor: "João Santos",
      urgencia: "normal",
      workflow: "Funcionário → Gestor → RH → Aprovado",
      tempoAprovacao: "1 dia",
      observacoes: "Aprovado - curso alinhado com necessidades do cargo",
      anexos: ["programa-curso.pdf"],
      categoria: "Desenvolvimento",
    },
    {
      id: 4,
      tipo: "Home Office",
      descricao: "Trabalho remoto 2x por semana - projeto especial",
      dataInicio: "2024-12-01",
      dataFim: "2024-12-31",
      status: "Rejeitado",
      dataSolicitacao: "2024-11-10",
      aprovadoPor: "Maria Silva",
      urgencia: "baixa",
      workflow: "Funcionário → Gestor → Rejeitado",
      tempoAprovacao: "3 horas",
      observacoes: "Rejeitado - necessidade de presença física no projeto atual",
      motivo: "Projeto requer colaboração presencial constante",
      categoria: "Tempo e Presença",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Aprovado":
        return "bg-green-100 text-green-800"
      case "Pendente":
        return "bg-yellow-100 text-yellow-800"
      case "Rejeitado":
        return "bg-red-100 text-red-800"
      case "Em Análise":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getUrgenciaColor = (urgencia: string) => {
    switch (urgencia) {
      case "alta":
        return "bg-red-100 text-red-800"
      case "media":
        return "bg-yellow-100 text-yellow-800"
      case "baixa":
        return "bg-green-100 text-green-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Aprovado":
        return <CheckCircle className="h-4 w-4" />
      case "Pendente":
        return <AlertCircle className="h-4 w-4" />
      case "Rejeitado":
        return <XCircle className="h-4 w-4" />
      case "Em Análise":
        return <Eye className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const categorias = [...new Set(tiposSolicitacao.map((t) => t.categoria))]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Portal de Solicitações Avançado</h1>
            <p className="text-muted-foreground">Sistema inteligente de solicitações com workflow automatizado</p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Plus className="h-4 w-4 mr-2" />
                Nova Solicitação
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-emerald-600" />
                  Nova Solicitação Inteligente
                </DialogTitle>
                <DialogDescription>
                  Sistema avançado com IA para aprovação automática e workflow inteligente
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Seleção de Categoria e Tipo */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="categoria">Categoria</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        {categorias.map((categoria) => (
                          <SelectItem key={categoria} value={categoria}>
                            {categoria}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="tipo">Tipo de Solicitação</Label>
                    <Select value={tipoSolicitacao} onValueChange={setTipoSolicitacao}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        {tiposSolicitacao.map((tipo) => (
                          <SelectItem key={tipo.value} value={tipo.value}>
                            <div className="flex items-center gap-2">
                              <tipo.icon className={`h-4 w-4 ${tipo.color}`} />
                              <div>
                                <p className="font-medium">{tipo.label}</p>
                                <p className="text-xs text-muted-foreground">Limite: {tipo.limite}</p>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Configurações Avançadas */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="urgencia">Nível de Urgência</Label>
                    <Select value={urgencia} onValueChange={setUrgencia}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="baixa">🟢 Baixa - Até 5 dias</SelectItem>
                        <SelectItem value="normal">🟡 Normal - Até 3 dias</SelectItem>
                        <SelectItem value="media">🟠 Média - Até 1 dia</SelectItem>
                        <SelectItem value="alta">🔴 Alta - Até 4 horas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2 pt-6">
                    <Switch
                      id="aprovacao-automatica"
                      checked={aprovacaoAutomatica}
                      onCheckedChange={setAprovacaoAutomatica}
                    />
                    <Label htmlFor="aprovacao-automatica" className="flex items-center gap-2">
                      <Brain className="h-4 w-4 text-purple-600" />
                      Aprovação Automática por IA
                    </Label>
                  </div>
                </div>

                {/* Campos Dinâmicos baseados no tipo */}
                {tipoSolicitacao === "ferias" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="dataInicio">Data Início</Label>
                        <Input type="date" id="dataInicio" />
                      </div>
                      <div>
                        <Label htmlFor="dataFim">Data Fim</Label>
                        <Input type="date" id="dataFim" />
                      </div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-700">
                        <strong>Saldo disponível:</strong> 22 dias | <strong>Período aquisitivo:</strong> 2024/2025
                      </p>
                    </div>
                  </div>
                )}

                {(tipoSolicitacao === "adiantamento" ||
                  tipoSolicitacao === "vale-transporte" ||
                  tipoSolicitacao === "vale-refeicao" ||
                  tipoSolicitacao === "reembolso" ||
                  tipoSolicitacao === "treinamento") && (
                  <div>
                    <Label htmlFor="valor">Valor Solicitado</Label>
                    <Input type="text" id="valor" placeholder="R$ 0,00" />
                  </div>
                )}

                {tipoSolicitacao === "home-office" && (
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="dataInicio">Data Início</Label>
                      <Input type="date" id="dataInicio" />
                    </div>
                    <div>
                      <Label htmlFor="dataFim">Data Fim</Label>
                      <Input type="date" id="dataFim" />
                    </div>
                    <div>
                      <Label htmlFor="frequencia">Frequência</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1x">1x por semana</SelectItem>
                          <SelectItem value="2x">2x por semana</SelectItem>
                          <SelectItem value="3x">3x por semana</SelectItem>
                          <SelectItem value="integral">Integral</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                <div>
                  <Label htmlFor="descricao">Descrição/Justificativa</Label>
                  <Textarea id="descricao" placeholder="Descreva detalhadamente o motivo da solicitação..." rows={4} />
                </div>

                {/* Upload de Anexos */}
                <div>
                  <Label htmlFor="anexos">Anexos (Opcional)</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      Arraste arquivos aqui ou{" "}
                      <span className="text-blue-600 cursor-pointer">clique para selecionar</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG até 10MB</p>
                  </div>
                </div>

                {/* Preview do Workflow */}
                {tipoSolicitacao && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Zap className="h-4 w-4 text-blue-600" />
                      Workflow de Aprovação
                    </h4>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">Você</span>
                      <span>→</span>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded">Gestor Direto</span>
                      {tipoSolicitacao === "adiantamento" && (
                        <>
                          <span>→</span>
                          <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded">Financeiro</span>
                        </>
                      )}
                      {tipoSolicitacao === "ferias" && (
                        <>
                          <span>→</span>
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded">RH</span>
                        </>
                      )}
                      <span>→</span>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded">Aprovado</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">
                      Tempo estimado: {urgencia === "alta" ? "4 horas" : urgencia === "media" ? "1 dia" : "2-3 dias"}
                    </p>
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar Solicitação
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* KPIs de Solicitações */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total</p>
                  <p className="text-2xl font-bold">24</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Aprovadas</p>
                  <p className="text-2xl font-bold text-green-600">18</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pendentes</p>
                  <p className="text-2xl font-bold text-yellow-600">3</p>
                </div>
                <AlertCircle className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Rejeitadas</p>
                  <p className="text-2xl font-bold text-red-600">2</p>
                </div>
                <XCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tempo Médio</p>
                  <p className="text-2xl font-bold text-purple-600">1.8d</p>
                </div>
                <Clock className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="nova">Tipos de Solicitação</TabsTrigger>
            <TabsTrigger value="historico">Minhas Solicitações</TabsTrigger>
            <TabsTrigger value="estatisticas">Analytics</TabsTrigger>
            <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="nova" className="space-y-6">
            {categorias.map((categoria) => (
              <Card key={categoria}>
                <CardHeader>
                  <CardTitle className="text-lg">{categoria}</CardTitle>
                  <CardDescription>Solicitações relacionadas a {categoria.toLowerCase()}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tiposSolicitacao
                      .filter((tipo) => tipo.categoria === categoria)
                      .map((tipo) => (
                        <Card
                          key={tipo.value}
                          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500"
                          onClick={() => {
                            setTipoSolicitacao(tipo.value)
                            setIsDialogOpen(true)
                          }}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-lg bg-gray-100`}>
                                <tipo.icon className={`h-5 w-5 ${tipo.color}`} />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-medium">{tipo.label}</h3>
                                <p className="text-sm text-muted-foreground mb-2">Limite: {tipo.limite}</p>
                                <Badge variant="outline" className="text-xs">
                                  {tipo.categoria}
                                </Badge>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="historico" className="space-y-6">
            <div className="space-y-4">
              {solicitacoes.map((solicitacao) => (
                <Card key={solicitacao.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(solicitacao.status)}
                          <h3 className="font-semibold text-lg">{solicitacao.tipo}</h3>
                        </div>
                        <Badge className={getStatusColor(solicitacao.status)}>{solicitacao.status}</Badge>
                        <Badge className={getUrgenciaColor(solicitacao.urgencia)}>{solicitacao.urgencia}</Badge>
                        <Badge variant="outline">{solicitacao.categoria}</Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          Ver
                        </Button>
                        {solicitacao.status === "Pendente" && (
                          <>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4 mr-1" />
                              Editar
                            </Button>
                            <Button variant="destructive" size="sm">
                              <Trash2 className="h-4 w-4 mr-1" />
                              Cancelar
                            </Button>
                          </>
                        )}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{solicitacao.descricao}</p>

                    {/* Workflow Visual */}
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium mb-2">Workflow:</p>
                      <p className="text-sm text-muted-foreground">{solicitacao.workflow}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">Tempo de aprovação: {solicitacao.tempoAprovacao}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div>
                        <span className="font-medium text-muted-foreground">Solicitado em:</span>
                        <p>{new Date(solicitacao.dataSolicitacao).toLocaleDateString("pt-BR")}</p>
                      </div>
                      {solicitacao.dataInicio && (
                        <div>
                          <span className="font-medium text-muted-foreground">Período:</span>
                          <p>
                            {new Date(solicitacao.dataInicio).toLocaleDateString("pt-BR")} -{" "}
                            {new Date(solicitacao.dataFim!).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                      )}
                      {solicitacao.valor && (
                        <div>
                          <span className="font-medium text-muted-foreground">Valor:</span>
                          <p className="font-semibold">{solicitacao.valor}</p>
                        </div>
                      )}
                      {solicitacao.aprovadoPor && (
                        <div>
                          <span className="font-medium text-muted-foreground">Aprovado por:</span>
                          <p>{solicitacao.aprovadoPor}</p>
                        </div>
                      )}
                    </div>

                    {solicitacao.observacoes && (
                      <div className="p-3 bg-blue-50 rounded-lg mb-3">
                        <p className="text-sm font-medium text-blue-800">Observações:</p>
                        <p className="text-sm text-blue-700">{solicitacao.observacoes}</p>
                      </div>
                    )}

                    {solicitacao.motivo && (
                      <div className="p-3 bg-red-50 rounded-lg mb-3">
                        <p className="text-sm font-medium text-red-800">Motivo da rejeição:</p>
                        <p className="text-sm text-red-700">{solicitacao.motivo}</p>
                      </div>
                    )}

                    {solicitacao.anexos && solicitacao.anexos.length > 0 && (
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-muted-foreground">{solicitacao.anexos.length} anexo(s)</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="estatisticas" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance por Categoria</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {categorias.map((categoria, index) => {
                    const valores = [85, 92, 78, 88, 95]
                    const valor = valores[index] || 80
                    return (
                      <div key={categoria}>
                        <div className="flex justify-between text-sm mb-2">
                          <span>{categoria}</span>
                          <span className="font-medium">{valor}%</span>
                        </div>
                        <Progress value={valor} className="h-2" />
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tempo Médio de Aprovação</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-blue-600">1.8 dias</p>
                    <p className="text-sm text-muted-foreground">Média geral</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Urgência Alta</span>
                      <span className="font-medium">4 horas</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Urgência Normal</span>
                      <span className="font-medium">2.1 dias</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Urgência Baixa</span>
                      <span className="font-medium">3.5 dias</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="configuracoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações de Solicitação</CardTitle>
                <CardDescription>Personalize suas preferências de solicitação</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notificações por Email</Label>
                    <p className="text-sm text-muted-foreground">Receber atualizações sobre suas solicitações</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Aprovação Automática IA</Label>
                    <p className="text-sm text-muted-foreground">
                      Permitir aprovação automática por IA quando possível
                    </p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Lembretes de Prazo</Label>
                    <p className="text-sm text-muted-foreground">Receber lembretes sobre prazos importantes</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

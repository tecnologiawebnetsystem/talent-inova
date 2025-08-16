"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Target,
  TrendingUp,
  Award,
  DollarSign,
  Calendar,
  CheckCircle,
  XCircle,
  Plus,
  Edit,
  Download,
  BarChart3,
} from "lucide-react"

export default function PLRBonificacoesPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState("")

  // Mock data para PLR
  const plrData = {
    periodo: "2024",
    status: "Em Andamento",
    metaFaturamento: 50000000,
    faturamentoAtual: 42500000,
    metaLucro: 8000000,
    lucroAtual: 7200000,
    metaSatisfacao: 85,
    satisfacaoAtual: 88,
    percentualCumprimento: 85,
    valorTotalPLR: 1200000,
    funcionariosElegiveis: 45,
  }

  const metasPLR = [
    {
      id: 1,
      nome: "Faturamento Anual",
      tipo: "Financeiro",
      meta: 50000000,
      atual: 42500000,
      peso: 40,
      status: "Em Andamento",
      percentual: 85,
    },
    {
      id: 2,
      nome: "Margem de Lucro",
      tipo: "Financeiro",
      meta: 16,
      atual: 14.4,
      peso: 30,
      status: "Em Andamento",
      percentual: 90,
      unidade: "%",
    },
    {
      id: 3,
      nome: "Satisfação do Cliente",
      tipo: "Qualidade",
      meta: 85,
      atual: 88,
      peso: 20,
      status: "Atingida",
      percentual: 103,
      unidade: "%",
    },
    {
      id: 4,
      nome: "Redução de Custos",
      tipo: "Operacional",
      meta: 500000,
      atual: 420000,
      peso: 10,
      status: "Atingida",
      percentual: 84,
    },
  ]

  const bonificacoes = [
    {
      id: 1,
      funcionario: "João Silva",
      cargo: "Desenvolvedor Senior",
      tipo: "Performance Individual",
      motivo: "Entrega excepcional do projeto X",
      valor: 2500.0,
      status: "Aprovado",
      dataAprovacao: "2024-11-15",
      aprovadoPor: "Maria Santos",
    },
    {
      id: 2,
      funcionario: "Ana Costa",
      cargo: "Analista de Marketing",
      tipo: "Inovação",
      motivo: "Implementação de nova estratégia digital",
      valor: 1800.0,
      status: "Pendente",
      dataAprovacao: null,
      aprovadoPor: null,
    },
    {
      id: 3,
      funcionario: "Carlos Oliveira",
      cargo: "Gerente Comercial",
      tipo: "Superação de Meta",
      motivo: "150% da meta de vendas no trimestre",
      valor: 5000.0,
      status: "Aprovado",
      dataAprovacao: "2024-11-10",
      aprovadoPor: "Roberto Lima",
    },
    {
      id: 4,
      funcionario: "Equipe Desenvolvimento",
      cargo: "Equipe",
      tipo: "Projeto Especial",
      motivo: "Entrega antecipada do sistema ERP",
      valor: 15000.0,
      status: "Aprovado",
      dataAprovacao: "2024-11-20",
      aprovadoPor: "Diretoria",
    },
  ]

  const funcionariosPLR = [
    {
      id: 1,
      nome: "João Silva",
      cargo: "Desenvolvedor Senior",
      salario: 8000.0,
      tempoEmpresa: "2 anos",
      fatorMultiplicador: 1.2,
      valorPLR: 2400.0,
      elegivel: true,
    },
    {
      id: 2,
      nome: "Maria Santos",
      cargo: "Analista de RH",
      salario: 5500.0,
      tempoEmpresa: "3 anos",
      fatorMultiplicador: 1.5,
      valorPLR: 2062.5,
      elegivel: true,
    },
    {
      id: 3,
      nome: "Carlos Oliveira",
      cargo: "Gerente Comercial",
      salario: 12000.0,
      tempoEmpresa: "5 anos",
      fatorMultiplicador: 2.0,
      valorPLR: 6000.0,
      elegivel: true,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Atingida":
      case "Aprovado":
        return "bg-green-100 text-green-800"
      case "Em Andamento":
      case "Pendente":
        return "bg-yellow-100 text-yellow-800"
      case "Não Atingida":
      case "Rejeitado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  const openDialog = (type: string) => {
    setDialogType(type)
    setIsDialogOpen(true)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">PLR e Bonificações</h1>
          <p className="text-muted-foreground">Gestão de participação nos lucros e sistema de bonificações</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => openDialog("meta")}>
            <Plus className="w-4 h-4 mr-2" />
            Nova Meta
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => openDialog("bonificacao")}>
            <Award className="w-4 h-4 mr-2" />
            Nova Bonificação
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">PLR Total Estimado</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{formatCurrency(plrData.valorTotalPLR)}</div>
            <p className="text-xs text-muted-foreground">Para {plrData.funcionariosElegiveis} funcionários</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cumprimento de Metas</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{plrData.percentualCumprimento}%</div>
            <p className="text-xs text-muted-foreground">Média ponderada das metas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bonificações Pendentes</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {bonificacoes.filter((b) => b.status === "Pendente").length}
            </div>
            <p className="text-xs text-muted-foreground">Aguardando aprovação</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Bonificações</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {formatCurrency(bonificacoes.reduce((acc, b) => acc + b.valor, 0))}
            </div>
            <p className="text-xs text-muted-foreground">Total do período</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Principal */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="plr">PLR</TabsTrigger>
          <TabsTrigger value="bonificacoes">Bonificações</TabsTrigger>
          <TabsTrigger value="metas">Metas</TabsTrigger>
          <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Status PLR */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Status PLR 2024
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Progresso Geral</span>
                    <span className="text-sm font-bold">{plrData.percentualCumprimento}%</span>
                  </div>
                  <Progress value={plrData.percentualCumprimento} className="h-3" />

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Período</p>
                      <p className="font-semibold">{plrData.periodo}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Status</p>
                      <Badge className={getStatusColor(plrData.status)}>{plrData.status}</Badge>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-2">Principais Indicadores</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Faturamento:</span>
                        <span className="font-medium">
                          {formatCurrency(plrData.faturamentoAtual)} / {formatCurrency(plrData.metaFaturamento)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lucro:</span>
                        <span className="font-medium">
                          {formatCurrency(plrData.lucroAtual)} / {formatCurrency(plrData.metaLucro)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Satisfação:</span>
                        <span className="font-medium">
                          {plrData.satisfacaoAtual}% / {plrData.metaSatisfacao}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bonificações Recentes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  Bonificações Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bonificacoes.slice(0, 4).map((bonificacao) => (
                    <div key={bonificacao.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-semibold text-sm">{bonificacao.funcionario}</h4>
                        <p className="text-xs text-muted-foreground">{bonificacao.tipo}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm">{formatCurrency(bonificacao.valor)}</p>
                        <Badge className={getStatusColor(bonificacao.status)} size="sm">
                          {bonificacao.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="plr" className="space-y-4">
          <div className="space-y-4">
            {funcionariosPLR.map((funcionario) => (
              <Card key={funcionario.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{funcionario.nome}</h3>
                      <p className="text-sm text-muted-foreground">{funcionario.cargo}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-emerald-600">{formatCurrency(funcionario.valorPLR)}</p>
                      <p className="text-sm text-muted-foreground">PLR Estimado</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Salário Base</p>
                      <p className="font-semibold">{formatCurrency(funcionario.salario)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Tempo de Empresa</p>
                      <p className="font-semibold">{funcionario.tempoEmpresa}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Fator Multiplicador</p>
                      <p className="font-semibold">{funcionario.fatorMultiplicador}x</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Elegibilidade</p>
                      <Badge
                        className={funcionario.elegivel ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                      >
                        {funcionario.elegivel ? "Elegível" : "Não Elegível"}
                      </Badge>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Cálculo PLR</h4>
                    <div className="text-sm space-y-1">
                      <p>
                        Base de Cálculo: {formatCurrency(funcionario.salario)} × {funcionario.fatorMultiplicador}
                      </p>
                      <p>Percentual de Cumprimento: {plrData.percentualCumprimento}%</p>
                      <p className="font-semibold">
                        Valor Final: {formatCurrency(funcionario.valorPLR)} ({plrData.percentualCumprimento}% de{" "}
                        {formatCurrency(funcionario.salario * funcionario.fatorMultiplicador)})
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="bonificacoes" className="space-y-4">
          <div className="space-y-4">
            {bonificacoes.map((bonificacao) => (
              <Card key={bonificacao.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{bonificacao.funcionario}</h3>
                      <p className="text-sm text-muted-foreground">{bonificacao.cargo}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(bonificacao.status)}>{bonificacao.status}</Badge>
                      {bonificacao.status === "Pendente" && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-red-600 border-red-600 bg-transparent">
                            <XCircle className="w-4 h-4 mr-1" />
                            Rejeitar
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Aprovar
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Tipo</p>
                      <p className="font-semibold">{bonificacao.tipo}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Valor</p>
                      <p className="font-semibold text-emerald-600">{formatCurrency(bonificacao.valor)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Data Aprovação</p>
                      <p className="font-semibold">
                        {bonificacao.dataAprovacao
                          ? new Date(bonificacao.dataAprovacao).toLocaleDateString("pt-BR")
                          : "Pendente"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Aprovado Por</p>
                      <p className="font-semibold">{bonificacao.aprovadoPor || "Pendente"}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Justificativa</h4>
                    <p className="text-sm text-blue-700">{bonificacao.motivo}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="metas" className="space-y-4">
          <div className="space-y-4">
            {metasPLR.map((meta) => (
              <Card key={meta.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{meta.nome}</h3>
                      <p className="text-sm text-muted-foreground">
                        {meta.tipo} • Peso: {meta.peso}%
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(meta.status)}>{meta.status}</Badge>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progresso</span>
                      <span className="text-sm font-bold">{meta.percentual}%</span>
                    </div>
                    <Progress value={meta.percentual} className="h-3" />

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Meta</p>
                        <p className="font-semibold">
                          {meta.unidade === "%" ? `${meta.meta}%` : formatCurrency(meta.meta)}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Atual</p>
                        <p className="font-semibold">
                          {meta.unidade === "%" ? `${meta.atual}%` : formatCurrency(meta.atual)}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Faltam</p>
                        <p className="font-semibold">
                          {meta.unidade === "%"
                            ? `${Math.max(0, meta.meta - meta.atual).toFixed(1)}%`
                            : formatCurrency(Math.max(0, meta.meta - meta.atual))}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="relatorios" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Relatório PLR</CardTitle>
                <CardDescription>Análise completa da participação nos lucros</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Bonificações Pagas</CardTitle>
                <CardDescription>Histórico de bonificações por período</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Excel
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Cumprimento de Metas</CardTitle>
                <CardDescription>Performance vs metas estabelecidas</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Gráfico
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Simulação PLR</CardTitle>
                <CardDescription>Projeções baseadas em cenários</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Simular Cenários
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Análise de ROI</CardTitle>
                <CardDescription>Retorno sobre investimento em bonificações</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Gerar Análise
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Comparativo Anual</CardTitle>
                <CardDescription>Evolução de PLR e bonificações</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Calendar className="w-4 h-4 mr-2" />
                  Gerar Comparativo
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialog para Nova Meta/Bonificação */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{dialogType === "meta" ? "Nova Meta PLR" : "Nova Bonificação"}</DialogTitle>
            <DialogDescription>
              {dialogType === "meta"
                ? "Configure uma nova meta para o programa de PLR"
                : "Registre uma nova bonificação para funcionário"}
            </DialogDescription>
          </DialogHeader>

          {dialogType === "meta" ? (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nomeMeta">Nome da Meta</Label>
                  <Input id="nomeMeta" placeholder="Ex: Faturamento Trimestral" />
                </div>
                <div>
                  <Label htmlFor="tipoMeta">Tipo</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="financeiro">Financeiro</SelectItem>
                      <SelectItem value="qualidade">Qualidade</SelectItem>
                      <SelectItem value="operacional">Operacional</SelectItem>
                      <SelectItem value="satisfacao">Satisfação</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="valorMeta">Valor da Meta</Label>
                  <Input id="valorMeta" type="number" placeholder="0" />
                </div>
                <div>
                  <Label htmlFor="pesoMeta">Peso (%)</Label>
                  <Input id="pesoMeta" type="number" placeholder="0" max="100" />
                </div>
                <div>
                  <Label htmlFor="unidadeMeta">Unidade</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reais">Reais (R$)</SelectItem>
                      <SelectItem value="percentual">Percentual (%)</SelectItem>
                      <SelectItem value="unidades">Unidades</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="descricaoMeta">Descrição</Label>
                <Textarea id="descricaoMeta" placeholder="Descreva como a meta será medida..." />
              </div>
            </div>
          ) : (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="funcionarioBonif">Funcionário</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="joao">João Silva</SelectItem>
                      <SelectItem value="maria">Maria Santos</SelectItem>
                      <SelectItem value="carlos">Carlos Oliveira</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="tipoBonif">Tipo de Bonificação</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="performance">Performance Individual</SelectItem>
                      <SelectItem value="equipe">Performance de Equipe</SelectItem>
                      <SelectItem value="inovacao">Inovação</SelectItem>
                      <SelectItem value="meta">Superação de Meta</SelectItem>
                      <SelectItem value="especial">Projeto Especial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="valorBonif">Valor da Bonificação</Label>
                <Input id="valorBonif" type="number" placeholder="0,00" />
              </div>
              <div>
                <Label htmlFor="motivoBonif">Justificativa</Label>
                <Textarea id="motivoBonif" placeholder="Descreva o motivo da bonificação..." />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancelar
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              {dialogType === "meta" ? "Criar Meta" : "Registrar Bonificação"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
  DollarSign,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Download,
  Plus,
  Edit,
} from "lucide-react"

export default function FeriasDecimoPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)

  // Mock data para funcionários e férias
  const funcionarios = [
    {
      id: 1,
      nome: "João Silva",
      cargo: "Desenvolvedor Senior",
      admissao: "2022-03-15",
      salario: 8000.0,
      periodoAquisitivo: {
        inicio: "2023-03-15",
        fim: "2024-03-14",
        diasDisponiveis: 30,
        diasUsados: 15,
        diasVencidos: 0,
      },
      proximasFerias: {
        solicitada: true,
        dataInicio: "2024-12-20",
        dataFim: "2024-01-05",
        dias: 15,
        abonoPecuniario: 5,
        status: "Aprovado",
      },
      decimoTerceiro: {
        valorAnual: 8000.0,
        primeiraParcela: 4000.0,
        segundaParcela: 4000.0,
        pagoPrimeira: true,
        pagoSegunda: false,
        mesReferencia: 12,
      },
    },
    {
      id: 2,
      nome: "Maria Santos",
      cargo: "Analista de RH",
      admissao: "2021-08-10",
      salario: 5500.0,
      periodoAquisitivo: {
        inicio: "2023-08-10",
        fim: "2024-08-09",
        diasDisponiveis: 30,
        diasUsados: 20,
        diasVencidos: 5,
      },
      proximasFerias: {
        solicitada: false,
        dataInicio: null,
        dataFim: null,
        dias: 0,
        abonoPecuniario: 0,
        status: "Pendente",
      },
      decimoTerceiro: {
        valorAnual: 5500.0,
        primeiraParcela: 2750.0,
        segundaParcela: 2750.0,
        pagoPrimeira: true,
        pagoSegunda: false,
        mesReferencia: 12,
      },
    },
    {
      id: 3,
      nome: "Carlos Oliveira",
      cargo: "Gerente Comercial",
      admissao: "2020-01-20",
      salario: 12000.0,
      periodoAquisitivo: {
        inicio: "2024-01-20",
        fim: "2025-01-19",
        diasDisponiveis: 30,
        diasUsados: 0,
        diasVencidos: 0,
      },
      proximasFerias: {
        solicitada: true,
        dataInicio: "2024-07-01",
        dataFim: "2024-07-30",
        dias: 30,
        abonoPecuniario: 0,
        status: "Pendente",
      },
      decimoTerceiro: {
        valorAnual: 12000.0,
        primeiraParcela: 6000.0,
        segundaParcela: 6000.0,
        pagoPrimeira: false,
        pagoSegunda: false,
        mesReferencia: 12,
      },
    },
  ]

  const solicitacoesFerias = [
    {
      id: 1,
      funcionario: "João Silva",
      dataInicio: "2024-12-20",
      dataFim: "2024-01-05",
      dias: 15,
      abonoPecuniario: 5,
      valorFerias: 4000.0,
      valorAbono: 1333.33,
      status: "Aprovado",
      dataSolicitacao: "2024-11-15",
    },
    {
      id: 2,
      funcionario: "Carlos Oliveira",
      dataInicio: "2024-07-01",
      dataFim: "2024-07-30",
      dias: 30,
      abonoPecuniario: 0,
      valorFerias: 16000.0,
      valorAbono: 0,
      status: "Pendente",
      dataSolicitacao: "2024-11-20",
    },
  ]

  const totalFuncionarios = funcionarios.length
  const feriasVencidas = funcionarios.filter((f) => f.periodoAquisitivo.diasVencidos > 0).length
  const solicitacoesPendentes = solicitacoesFerias.filter((s) => s.status === "Pendente").length
  const valorTotalDecimo = funcionarios.reduce((acc, f) => acc + f.decimoTerceiro.valorAnual, 0)

  const calcularFeriasValor = (salario: number, dias: number) => {
    const valorDiario = salario / 30
    const valorFerias = valorDiario * dias
    const tercoConstitucional = valorFerias / 3
    return valorFerias + tercoConstitucional
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Aprovado":
        return "bg-green-100 text-green-800"
      case "Pendente":
        return "bg-yellow-100 text-yellow-800"
      case "Rejeitado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Férias e 13º Salário</h1>
          <p className="text-muted-foreground">Gestão completa de férias e décimo terceiro salário</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="w-4 h-4 mr-2" />
              Processar 13º Salário
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Processar 13º Salário</DialogTitle>
              <DialogDescription>Configure o processamento do décimo terceiro salário</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="anoReferencia">Ano de Referência</Label>
                  <Select defaultValue="2024">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="parcela">Parcela</Label>
                  <Select defaultValue="primeira">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="primeira">Primeira Parcela</SelectItem>
                      <SelectItem value="segunda">Segunda Parcela</SelectItem>
                      <SelectItem value="integral">Pagamento Integral</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="dataVencimento">Data de Pagamento</Label>
                <Input type="date" id="dataVencimento" />
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="incluirInativos" />
                <Label htmlFor="incluirInativos">Incluir funcionários demitidos no período</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">Cancelar</Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700">Processar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* KPIs */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Funcionários</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalFuncionarios}</div>
            <p className="text-xs text-muted-foreground">Ativos no sistema</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Férias Vencidas</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{feriasVencidas}</div>
            <p className="text-xs text-muted-foreground">Requerem atenção urgente</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solicitações Pendentes</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{solicitacoesPendentes}</div>
            <p className="text-xs text-muted-foreground">Aguardando aprovação</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">13º Salário Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              R$ {valorTotalDecimo.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">Valor anual estimado</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Principal */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="ferias">Gestão de Férias</TabsTrigger>
          <TabsTrigger value="decimo">13º Salário</TabsTrigger>
          <TabsTrigger value="solicitacoes">Solicitações</TabsTrigger>
          <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Situação de Férias */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Situação de Férias por Funcionário
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {funcionarios.map((funcionario) => (
                    <div key={funcionario.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{funcionario.nome}</h4>
                        {funcionario.periodoAquisitivo.diasVencidos > 0 && (
                          <Badge variant="destructive">Férias Vencidas</Badge>
                        )}
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Período:</span>
                          <span>
                            {new Date(funcionario.periodoAquisitivo.inicio).toLocaleDateString("pt-BR")} -{" "}
                            {new Date(funcionario.periodoAquisitivo.fim).toLocaleDateString("pt-BR")}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Dias disponíveis:</span>
                          <span className="font-medium">
                            {funcionario.periodoAquisitivo.diasDisponiveis - funcionario.periodoAquisitivo.diasUsados}
                          </span>
                        </div>
                        <Progress
                          value={
                            (funcionario.periodoAquisitivo.diasUsados / funcionario.periodoAquisitivo.diasDisponiveis) *
                            100
                          }
                          className="h-2"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Status do 13º Salário */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  Status do 13º Salário 2024
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {funcionarios.map((funcionario) => (
                    <div key={funcionario.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{funcionario.nome}</h4>
                        <span className="text-sm font-medium">
                          R${" "}
                          {funcionario.decimoTerceiro.valorAnual.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          {funcionario.decimoTerceiro.pagoPrimeira ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                          <span>1ª Parcela</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {funcionario.decimoTerceiro.pagoSegunda ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                          <span>2ª Parcela</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="ferias" className="space-y-4">
          <div className="space-y-4">
            {funcionarios.map((funcionario) => (
              <Card key={funcionario.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{funcionario.nome}</h3>
                      <p className="text-sm text-muted-foreground">{funcionario.cargo}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {funcionario.periodoAquisitivo.diasVencidos > 0 && (
                        <Badge variant="destructive">{funcionario.periodoAquisitivo.diasVencidos} dias vencidos</Badge>
                      )}
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Admissão</p>
                      <p className="font-semibold">{new Date(funcionario.admissao).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Período Atual</p>
                      <p className="font-semibold">
                        {new Date(funcionario.periodoAquisitivo.inicio).toLocaleDateString("pt-BR")} -{" "}
                        {new Date(funcionario.periodoAquisitivo.fim).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Dias Disponíveis</p>
                      <p className="font-semibold">
                        {funcionario.periodoAquisitivo.diasDisponiveis - funcionario.periodoAquisitivo.diasUsados} de{" "}
                        {funcionario.periodoAquisitivo.diasDisponiveis}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Valor Estimado</p>
                      <p className="font-semibold text-emerald-600">
                        R${" "}
                        {calcularFeriasValor(
                          funcionario.salario,
                          funcionario.periodoAquisitivo.diasDisponiveis - funcionario.periodoAquisitivo.diasUsados,
                        ).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>

                  {funcionario.proximasFerias.solicitada && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">Próximas Férias Solicitadas</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-blue-600">Período:</span>
                          <p>
                            {new Date(funcionario.proximasFerias.dataInicio).toLocaleDateString("pt-BR")} -{" "}
                            {new Date(funcionario.proximasFerias.dataFim).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                        <div>
                          <span className="text-blue-600">Dias:</span>
                          <p>{funcionario.proximasFerias.dias} dias</p>
                        </div>
                        <div>
                          <span className="text-blue-600">Abono:</span>
                          <p>{funcionario.proximasFerias.abonoPecuniario} dias</p>
                        </div>
                        <div>
                          <span className="text-blue-600">Status:</span>
                          <Badge className={getStatusColor(funcionario.proximasFerias.status)}>
                            {funcionario.proximasFerias.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="decimo" className="space-y-4">
          <div className="space-y-4">
            {funcionarios.map((funcionario) => (
              <Card key={funcionario.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{funcionario.nome}</h3>
                      <p className="text-sm text-muted-foreground">
                        Salário: R$ {funcionario.salario.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-emerald-600">
                        R$ {funcionario.decimoTerceiro.valorAnual.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </p>
                      <p className="text-sm text-muted-foreground">13º Salário 2024</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        {funcionario.decimoTerceiro.pagoPrimeira ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                        <h4 className="font-semibold">1ª Parcela</h4>
                      </div>
                      <p className="text-lg font-bold">
                        R${" "}
                        {funcionario.decimoTerceiro.primeiraParcela.toLocaleString("pt-BR", {
                          minimumFractionDigits: 2,
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {funcionario.decimoTerceiro.pagoPrimeira ? "Pago em Nov/2024" : "Vencimento: 30/11/2024"}
                      </p>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        {funcionario.decimoTerceiro.pagoSegunda ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                        <h4 className="font-semibold">2ª Parcela</h4>
                      </div>
                      <p className="text-lg font-bold">
                        R${" "}
                        {funcionario.decimoTerceiro.segundaParcela.toLocaleString("pt-BR", {
                          minimumFractionDigits: 2,
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {funcionario.decimoTerceiro.pagoSegunda ? "Pago em Dez/2024" : "Vencimento: 20/12/2024"}
                      </p>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">Meses Trabalhados</h4>
                      <p className="text-lg font-bold">{funcionario.decimoTerceiro.mesReferencia}</p>
                      <p className="text-sm text-muted-foreground">Base de cálculo</p>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">Descontos</h4>
                      <p className="text-lg font-bold text-red-600">R$ 1.200,00</p>
                      <p className="text-sm text-muted-foreground">INSS + IRRF</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="solicitacoes" className="space-y-4">
          <div className="space-y-4">
            {solicitacoesFerias.map((solicitacao) => (
              <Card key={solicitacao.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{solicitacao.funcionario}</h3>
                      <p className="text-sm text-muted-foreground">
                        Solicitado em {new Date(solicitacao.dataSolicitacao).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(solicitacao.status)}>{solicitacao.status}</Badge>
                      {solicitacao.status === "Pendente" && (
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
                      <p className="text-sm text-muted-foreground">Período</p>
                      <p className="font-semibold">
                        {new Date(solicitacao.dataInicio).toLocaleDateString("pt-BR")} -{" "}
                        {new Date(solicitacao.dataFim).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Dias de Férias</p>
                      <p className="font-semibold">{solicitacao.dias} dias</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Abono Pecuniário</p>
                      <p className="font-semibold">{solicitacao.abonoPecuniario} dias</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Valor Total</p>
                      <p className="font-semibold text-emerald-600">
                        R${" "}
                        {(solicitacao.valorFerias + solicitacao.valorAbono).toLocaleString("pt-BR", {
                          minimumFractionDigits: 2,
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Valor das Férias (+ 1/3)</p>
                      <p className="font-semibold">
                        R$ {solicitacao.valorFerias.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Valor do Abono</p>
                      <p className="font-semibold">
                        R$ {solicitacao.valorAbono.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </p>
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
                <CardTitle className="text-lg">Relatório de Férias</CardTitle>
                <CardDescription>Situação completa de férias por funcionário</CardDescription>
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
                <CardTitle className="text-lg">Férias Vencidas</CardTitle>
                <CardDescription>Funcionários com férias em atraso</CardDescription>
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
                <CardTitle className="text-lg">13º Salário</CardTitle>
                <CardDescription>Relatório completo do décimo terceiro</CardDescription>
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
                <CardTitle className="text-lg">Provisão de Férias</CardTitle>
                <CardDescription>Cálculo de provisão contábil</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Relatório
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Cronograma de Férias</CardTitle>
                <CardDescription>Planejamento anual de férias</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Cronograma
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Análise Financeira</CardTitle>
                <CardDescription>Impacto financeiro de férias e 13º</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Análise
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

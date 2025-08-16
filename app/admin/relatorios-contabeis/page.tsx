"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  FileText,
  Download,
  Calendar,
  Calculator,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  DollarSign,
  Building2,
  Users,
  FileSpreadsheet,
  Printer,
} from "lucide-react"

export default function RelatoriosContabeisPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024-01")
  const [isGenerating, setIsGenerating] = useState(false)

  // Mock data para relatórios
  const relatoriosFiscais = [
    {
      nome: "SEFIP",
      descricao: "Sistema Empresa de Recolhimento do FGTS e Informações à Previdência Social",
      status: "Gerado",
      ultimaGeracao: "2024-01-20",
      proximoVencimento: "2024-02-07",
      valor: "R$ 15.847,32",
      tipo: "Obrigatório",
      categoria: "Trabalhista",
    },
    {
      nome: "DIRF",
      descricao: "Declaração do Imposto de Renda Retido na Fonte",
      status: "Pendente",
      ultimaGeracao: "2023-12-31",
      proximoVencimento: "2024-02-29",
      valor: "R$ 8.234,56",
      tipo: "Obrigatório",
      categoria: "Fiscal",
    },
    {
      nome: "RAIS",
      descricao: "Relação Anual de Informações Sociais",
      status: "Em Processamento",
      ultimaGeracao: "2024-01-15",
      proximoVencimento: "2024-03-31",
      valor: "N/A",
      tipo: "Obrigatório",
      categoria: "Trabalhista",
    },
    {
      nome: "CAGED",
      descricao: "Cadastro Geral de Empregados e Desempregados",
      status: "Gerado",
      ultimaGeracao: "2024-01-20",
      proximoVencimento: "2024-02-07",
      valor: "N/A",
      tipo: "Obrigatório",
      categoria: "Trabalhista",
    },
  ]

  const relatoriosContabeis = [
    {
      nome: "DRE",
      descricao: "Demonstração do Resultado do Exercício",
      status: "Atualizado",
      periodo: "Janeiro 2024",
      receita: "R$ 847.230,00",
      despesa: "R$ 523.840,00",
      lucro: "R$ 323.390,00",
      margem: "38.2%",
    },
    {
      nome: "Balancete de Verificação",
      descricao: "Posição patrimonial e financeira",
      status: "Atualizado",
      periodo: "Janeiro 2024",
      ativo: "R$ 2.847.230,00",
      passivo: "R$ 1.523.840,00",
      patrimonio: "R$ 1.323.390,00",
      equilibrio: "Balanceado",
    },
    {
      nome: "Fluxo de Caixa",
      descricao: "Movimentação financeira detalhada",
      status: "Atualizado",
      periodo: "Janeiro 2024",
      entradas: "R$ 1.247.890,00",
      saidas: "R$ 823.450,00",
      saldo: "R$ 424.440,00",
      variacao: "+15.2%",
    },
    {
      nome: "Balanço Patrimonial",
      descricao: "Demonstração da situação patrimonial",
      status: "Em Elaboração",
      periodo: "Janeiro 2024",
      totalAtivo: "R$ 3.247.890,00",
      totalPassivo: "R$ 1.823.450,00",
      patrimonioLiquido: "R$ 1.424.440,00",
      roi: "22.8%",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Gerado":
      case "Atualizado":
        return "bg-green-100 text-green-800"
      case "Pendente":
      case "Em Elaboração":
        return "bg-yellow-100 text-yellow-800"
      case "Em Processamento":
        return "bg-blue-100 text-blue-800"
      case "Vencido":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Gerado":
      case "Atualizado":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Pendente":
      case "Em Elaboração":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "Em Processamento":
        return <Calculator className="h-4 w-4 text-blue-600" />
      case "Vencido":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <FileText className="h-4 w-4 text-gray-600" />
    }
  }

  const handleGenerateReport = (reportName: string) => {
    setIsGenerating(true)
    // Simular geração de relatório
    setTimeout(() => {
      setIsGenerating(false)
      alert(`Relatório ${reportName} gerado com sucesso!`)
    }, 2000)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Relatórios Contábeis e Fiscais</h1>
          <p className="text-muted-foreground">
            Geração automática de relatórios obrigatórios e demonstrativos contábeis
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Selecione o período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024-01">Janeiro 2024</SelectItem>
              <SelectItem value="2023-12">Dezembro 2023</SelectItem>
              <SelectItem value="2023-11">Novembro 2023</SelectItem>
              <SelectItem value="2023-anual">Anual 2023</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <FileText className="w-4 h-4 mr-2" />
            Gerar Todos
          </Button>
        </div>
      </div>

      {/* KPIs Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Relatórios Pendentes</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">3</div>
            <p className="text-xs text-muted-foreground">Vencimento próximo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Impostos a Recolher</CardTitle>
            <DollarSign className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">R$ 24.1K</div>
            <p className="text-xs text-muted-foreground">Vencimento em 7 dias</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Margem Líquida</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">38.2%</div>
            <p className="text-xs text-muted-foreground">+2.1% vs mês anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conformidade</CardTitle>
            <CheckCircle className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">97.5%</div>
            <p className="text-xs text-muted-foreground">Relatórios em dia</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Principal */}
      <Tabs defaultValue="fiscais" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="fiscais">Relatórios Fiscais</TabsTrigger>
          <TabsTrigger value="contabeis">Demonstrativos Contábeis</TabsTrigger>
          <TabsTrigger value="trabalhistas">Obrigações Trabalhistas</TabsTrigger>
          <TabsTrigger value="calendario">Calendário Fiscal</TabsTrigger>
          <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
        </TabsList>

        {/* Relatórios Fiscais */}
        <TabsContent value="fiscais" className="space-y-6">
          <div className="grid gap-6">
            {relatoriosFiscais.map((relatorio, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <FileText className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{relatorio.nome}</h3>
                        <p className="text-muted-foreground text-sm">{relatorio.descricao}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={getStatusColor(relatorio.status)}>{relatorio.status}</Badge>
                      <Badge variant="outline">{relatorio.categoria}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                    <div>
                      <span className="font-medium text-muted-foreground">Última Geração:</span>
                      <p className="mt-1">{new Date(relatorio.ultimaGeracao).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Próximo Vencimento:</span>
                      <p className="mt-1 font-semibold text-red-600">
                        {new Date(relatorio.proximoVencimento).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Valor:</span>
                      <p className="mt-1 font-semibold">{relatorio.valor}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Tipo:</span>
                      <p className="mt-1">{relatorio.tipo}</p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      <Calendar className="h-4 w-4 mr-2" />
                      Histórico
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button
                      size="sm"
                      className="bg-emerald-600 hover:bg-emerald-700"
                      onClick={() => handleGenerateReport(relatorio.nome)}
                      disabled={isGenerating}
                    >
                      <Calculator className="h-4 w-4 mr-2" />
                      {isGenerating ? "Gerando..." : "Gerar"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Demonstrativos Contábeis */}
        <TabsContent value="contabeis" className="space-y-6">
          <div className="grid gap-6">
            {relatoriosContabeis.map((demo, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                        <BarChart3 className="h-6 w-6 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{demo.nome}</h3>
                        <p className="text-muted-foreground text-sm">{demo.descricao}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(demo.status)}
                      <Badge className={getStatusColor(demo.status)}>{demo.status}</Badge>
                    </div>
                  </div>

                  {/* Métricas específicas por tipo de demonstrativo */}
                  {demo.nome === "DRE" && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div className="p-3 bg-emerald-50 rounded-lg">
                        <span className="font-medium text-emerald-700">Receita Total:</span>
                        <p className="text-lg font-bold text-emerald-600">{demo.receita}</p>
                      </div>
                      <div className="p-3 bg-red-50 rounded-lg">
                        <span className="font-medium text-red-700">Despesas:</span>
                        <p className="text-lg font-bold text-red-600">{demo.despesa}</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <span className="font-medium text-blue-700">Lucro Líquido:</span>
                        <p className="text-lg font-bold text-blue-600">{demo.lucro}</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <span className="font-medium text-purple-700">Margem:</span>
                        <p className="text-lg font-bold text-purple-600">{demo.margem}</p>
                      </div>
                    </div>
                  )}

                  {demo.nome === "Balancete de Verificação" && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <span className="font-medium text-blue-700">Ativo Total:</span>
                        <p className="text-lg font-bold text-blue-600">{demo.ativo}</p>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <span className="font-medium text-orange-700">Passivo Total:</span>
                        <p className="text-lg font-bold text-orange-600">{demo.passivo}</p>
                      </div>
                      <div className="p-3 bg-emerald-50 rounded-lg">
                        <span className="font-medium text-emerald-700">Patrimônio:</span>
                        <p className="text-lg font-bold text-emerald-600">{demo.patrimonio}</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <span className="font-medium text-green-700">Status:</span>
                        <p className="text-lg font-bold text-green-600">{demo.equilibrio}</p>
                      </div>
                    </div>
                  )}

                  {demo.nome === "Fluxo de Caixa" && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div className="p-3 bg-emerald-50 rounded-lg">
                        <span className="font-medium text-emerald-700">Entradas:</span>
                        <p className="text-lg font-bold text-emerald-600">{demo.entradas}</p>
                      </div>
                      <div className="p-3 bg-red-50 rounded-lg">
                        <span className="font-medium text-red-700">Saídas:</span>
                        <p className="text-lg font-bold text-red-600">{demo.saidas}</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <span className="font-medium text-blue-700">Saldo Final:</span>
                        <p className="text-lg font-bold text-blue-600">{demo.saldo}</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <span className="font-medium text-purple-700">Variação:</span>
                        <p className="text-lg font-bold text-purple-600">{demo.variacao}</p>
                      </div>
                    </div>
                  )}

                  {demo.nome === "Balanço Patrimonial" && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <span className="font-medium text-blue-700">Total Ativo:</span>
                        <p className="text-lg font-bold text-blue-600">{demo.totalAtivo}</p>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <span className="font-medium text-orange-700">Total Passivo:</span>
                        <p className="text-lg font-bold text-orange-600">{demo.totalPassivo}</p>
                      </div>
                      <div className="p-3 bg-emerald-50 rounded-lg">
                        <span className="font-medium text-emerald-700">Patrimônio Líq.:</span>
                        <p className="text-lg font-bold text-emerald-600">{demo.patrimonioLiquido}</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <span className="font-medium text-purple-700">ROI:</span>
                        <p className="text-lg font-bold text-purple-600">{demo.roi}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Análise
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileSpreadsheet className="h-4 w-4 mr-2" />
                      Excel
                    </Button>
                    <Button variant="outline" size="sm">
                      <Printer className="h-4 w-4 mr-2" />
                      PDF
                    </Button>
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      <Calculator className="h-4 w-4 mr-2" />
                      Atualizar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Obrigações Trabalhistas */}
        <TabsContent value="trabalhistas" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  GPS - Guia da Previdência
                </CardTitle>
                <CardDescription>Recolhimento INSS e contribuições</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Valor:</span>
                    <span className="font-semibold">R$ 12.847,32</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Vencimento:</span>
                    <span className="font-semibold text-red-600">20/02/2024</span>
                  </div>
                </div>
                <Button className="w-full mt-4" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar GPS
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-emerald-600" />
                  DARF - IRRF
                </CardTitle>
                <CardDescription>Imposto de Renda Retido na Fonte</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Valor:</span>
                    <span className="font-semibold">R$ 8.234,56</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Vencimento:</span>
                    <span className="font-semibold text-red-600">20/02/2024</span>
                  </div>
                </div>
                <Button className="w-full mt-4" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar DARF
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5 text-purple-600" />
                  GFIP
                </CardTitle>
                <CardDescription>Guia de Recolhimento do FGTS</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Valor:</span>
                    <span className="font-semibold">R$ 5.640,00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Vencimento:</span>
                    <span className="font-semibold text-red-600">07/02/2024</span>
                  </div>
                </div>
                <Button className="w-full mt-4" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar GFIP
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Calendário Fiscal */}
        <TabsContent value="calendario" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Calendário de Obrigações - Fevereiro 2024
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { data: "07/02", obrigacao: "FGTS", descricao: "Recolhimento FGTS", valor: "R$ 5.640,00" },
                  {
                    data: "15/02",
                    obrigacao: "COFINS",
                    descricao: "Contribuição para Financiamento da Seguridade Social",
                    valor: "R$ 3.240,00",
                  },
                  { data: "20/02", obrigacao: "GPS", descricao: "Guia da Previdência Social", valor: "R$ 12.847,32" },
                  {
                    data: "20/02",
                    obrigacao: "IRRF",
                    descricao: "Imposto de Renda Retido na Fonte",
                    valor: "R$ 8.234,56",
                  },
                  { data: "25/02", obrigacao: "PIS", descricao: "Programa de Integração Social", valor: "R$ 1.580,00" },
                  {
                    data: "29/02",
                    obrigacao: "DIRF",
                    descricao: "Declaração do Imposto de Renda Retido na Fonte",
                    valor: "N/A",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-sm">{item.data.split("/")[0]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">{item.obrigacao}</h4>
                        <p className="text-sm text-muted-foreground">{item.descricao}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{item.valor}</div>
                      <div className="text-sm text-muted-foreground">Venc: {item.data}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Configurações */}
        <TabsContent value="configuracoes" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Configurações de Geração</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Formato Padrão de Exportação</Label>
                  <Select defaultValue="pdf">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="txt">Texto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Geração Automática</Label>
                  <Select defaultValue="mensal">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mensal">Mensal</SelectItem>
                      <SelectItem value="quinzenal">Quinzenal</SelectItem>
                      <SelectItem value="manual">Manual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dados da Empresa</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>CNPJ</Label>
                  <Input defaultValue="12.345.678/0001-90" />
                </div>
                <div>
                  <Label>Inscrição Estadual</Label>
                  <Input defaultValue="123.456.789.012" />
                </div>
                <div>
                  <Label>Código FPAS</Label>
                  <Input defaultValue="515" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import DashboardLayout from "@/components/dashboard-layout"
import {
  Download,
  Eye,
  DollarSign,
  Calendar,
  TrendingUp,
  FileText,
  BarChart3,
  Calculator,
  Shield,
  Share2,
  Printer,
  Mail,
  ArrowUpDown,
  PieChart,
} from "lucide-react"

export default function HoleritePage() {
  const { user } = useAuth()
  const [selectedMonth, setSelectedMonth] = useState("2024-01")
  const [activeTab, setActiveTab] = useState("holerite")
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false)
  const [simulatorSalary, setSimulatorSalary] = useState("5000")

  const holerites = [
    {
      mes: "2024-01",
      periodo: "Janeiro 2024",
      salarioBase: 5000.0,
      horasExtras: 200.0,
      adicionalNoturno: 300.0,
      comissoes: 0.0,
      bonificacoes: 0.0,
      salarioBruto: 5500.0,
      inss: 550.0,
      irrf: 350.0,
      valeTransporte: 120.0,
      planoSaude: 80.0,
      totalDescontos: 1100.0,
      salarioLiquido: 4400.0,
      fgts: 440.0,
      inssPatronal: 1100.0,
      status: "Pago",
      dataPagamento: "2024-01-05",
      diasTrabalhados: 22,
      diasUteis: 22,
      horasTrabalhadasMes: 176,
    },
    {
      mes: "2023-12",
      periodo: "Dezembro 2023",
      salarioBase: 5000.0,
      horasExtras: 150.0,
      adicionalNoturno: 300.0,
      comissoes: 0.0,
      bonificacoes: 500.0,
      salarioBruto: 5950.0,
      inss: 595.0,
      irrf: 380.0,
      valeTransporte: 120.0,
      planoSaude: 80.0,
      totalDescontos: 1175.0,
      salarioLiquido: 4775.0,
      fgts: 476.0,
      inssPatronal: 1190.0,
      status: "Pago",
      dataPagamento: "2023-12-05",
      diasTrabalhados: 21,
      diasUteis: 21,
      horasTrabalhadasMes: 168,
    },
    {
      mes: "2023-11",
      periodo: "Novembro 2023",
      salarioBase: 5000.0,
      horasExtras: 180.0,
      adicionalNoturno: 300.0,
      comissoes: 0.0,
      bonificacoes: 0.0,
      salarioBruto: 5480.0,
      inss: 548.0,
      irrf: 345.0,
      valeTransporte: 120.0,
      planoSaude: 80.0,
      totalDescontos: 1093.0,
      salarioLiquido: 4387.0,
      fgts: 438.4,
      inssPatronal: 1096.0,
      status: "Pago",
      dataPagamento: "2023-11-05",
      diasTrabalhados: 22,
      diasUteis: 22,
      horasTrabalhadasMes: 176,
    },
  ]

  const currentHolerite = holerites.find((h) => h.mes === selectedMonth) || holerites[0]

  const calculateINSS = (salary: number) => {
    if (salary <= 1320) return salary * 0.075
    if (salary <= 2571.29) return salary * 0.09
    if (salary <= 3856.94) return salary * 0.12
    if (salary <= 7507.49) return salary * 0.14
    return 1051.05
  }

  const calculateIRRF = (salary: number, inss: number) => {
    const base = salary - inss - 564.8 // Dedução padrão
    if (base <= 2112) return 0
    if (base <= 2826.65) return base * 0.075 - 158.4
    if (base <= 3751.05) return base * 0.15 - 370.4
    if (base <= 4664.68) return base * 0.225 - 651.73
    return base * 0.275 - 884.96
  }

  const simulatePayroll = (baseSalary: number) => {
    const inss = calculateINSS(baseSalary)
    const irrf = Math.max(0, calculateIRRF(baseSalary, inss))
    const valeTransporte = baseSalary * 0.06 > 220 ? 220 : baseSalary * 0.06
    const planoSaude = 80
    const totalDescontos = inss + irrf + valeTransporte + planoSaude
    const liquido = baseSalary - totalDescontos

    return {
      bruto: baseSalary,
      inss,
      irrf,
      valeTransporte,
      planoSaude,
      totalDescontos,
      liquido,
      fgts: baseSalary * 0.08,
    }
  }

  const getEvolutionData = () => {
    return holerites.map((h) => ({
      mes: h.periodo,
      bruto: h.salarioBruto,
      liquido: h.salarioLiquido,
      descontos: h.totalDescontos,
    }))
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Holerite Digital Avançado</h1>
            <p className="text-gray-600">Análise completa e detalhada dos seus comprovantes de pagamento</p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Selecione o período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024-01">Janeiro 2024</SelectItem>
                <SelectItem value="2023-12">Dezembro 2023</SelectItem>
                <SelectItem value="2023-11">Novembro 2023</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => setIsSimulatorOpen(true)}>
              <Calculator className="w-4 h-4 mr-2" />
              Simulador
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          <Card className="border-l-4 border-l-accent">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Salário Bruto</CardTitle>
              <DollarSign className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{formatCurrency(currentHolerite.salarioBruto)}</div>
              <p className="text-xs text-muted-foreground">{currentHolerite.diasTrabalhados} dias trabalhados</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-destructive">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Descontos</CardTitle>
              <TrendingUp className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                {formatCurrency(currentHolerite.totalDescontos)}
              </div>
              <p className="text-xs text-muted-foreground">
                {((currentHolerite.totalDescontos / currentHolerite.salarioBruto) * 100).toFixed(1)}% do bruto
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Salário Líquido</CardTitle>
              <Calendar className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{formatCurrency(currentHolerite.salarioLiquido)}</div>
              <p className="text-xs text-muted-foreground">
                Pago em {new Date(currentHolerite.dataPagamento).toLocaleDateString("pt-BR")}
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-secondary">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">FGTS Depositado</CardTitle>
              <Shield className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">{formatCurrency(currentHolerite.fgts)}</div>
              <p className="text-xs text-muted-foreground">8% do salário bruto</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="holerite">Holerite</TabsTrigger>
            <TabsTrigger value="analise">Análise</TabsTrigger>
            <TabsTrigger value="comparativo">Comparativo</TabsTrigger>
            <TabsTrigger value="evolucao">Evolução</TabsTrigger>
            <TabsTrigger value="certificado">Certificado</TabsTrigger>
          </TabsList>

          <TabsContent value="holerite" className="space-y-6">
            {/* Enhanced detailed breakdown */}
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Detalhamento Completo - {currentHolerite.periodo}
                    </CardTitle>
                    <CardDescription>
                      Discriminação detalhada de proventos, descontos e informações legais
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-accent flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            Proventos
                          </h4>
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center p-2 bg-accent/10 rounded">
                              <span>Salário Base</span>
                              <span className="font-semibold">{formatCurrency(currentHolerite.salarioBase)}</span>
                            </div>
                            {currentHolerite.horasExtras > 0 && (
                              <div className="flex justify-between items-center p-2 bg-accent/10 rounded">
                                <span>Horas Extras</span>
                                <span className="font-semibold">{formatCurrency(currentHolerite.horasExtras)}</span>
                              </div>
                            )}
                            {currentHolerite.adicionalNoturno > 0 && (
                              <div className="flex justify-between items-center p-2 bg-accent/10 rounded">
                                <span>Adicional Noturno</span>
                                <span className="font-semibold">
                                  {formatCurrency(currentHolerite.adicionalNoturno)}
                                </span>
                              </div>
                            )}
                            {currentHolerite.bonificacoes > 0 && (
                              <div className="flex justify-between items-center p-2 bg-accent/10 rounded">
                                <span>Bonificações</span>
                                <span className="font-semibold">{formatCurrency(currentHolerite.bonificacoes)}</span>
                              </div>
                            )}
                            <div className="flex justify-between font-semibold border-t pt-3 text-base">
                              <span>Total Proventos</span>
                              <span className="text-accent">{formatCurrency(currentHolerite.salarioBruto)}</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-semibold text-destructive flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            Descontos
                          </h4>
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center p-2 bg-destructive/10 rounded">
                              <div>
                                <span>INSS</span>
                                <p className="text-xs text-muted-foreground">Previdência Social</p>
                              </div>
                              <span className="font-semibold">{formatCurrency(currentHolerite.inss)}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-destructive/10 rounded">
                              <div>
                                <span>IRRF</span>
                                <p className="text-xs text-muted-foreground">Imposto de Renda</p>
                              </div>
                              <span className="font-semibold">{formatCurrency(currentHolerite.irrf)}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-destructive/10 rounded">
                              <div>
                                <span>Vale Transporte</span>
                                <p className="text-xs text-muted-foreground">6% do salário</p>
                              </div>
                              <span className="font-semibold">{formatCurrency(currentHolerite.valeTransporte)}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-destructive/10 rounded">
                              <div>
                                <span>Plano de Saúde</span>
                                <p className="text-xs text-muted-foreground">Contribuição mensal</p>
                              </div>
                              <span className="font-semibold">{formatCurrency(currentHolerite.planoSaude)}</span>
                            </div>
                            <div className="flex justify-between font-semibold border-t pt-3 text-base">
                              <span>Total Descontos</span>
                              <span className="text-destructive">{formatCurrency(currentHolerite.totalDescontos)}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-4">
                        <div className="flex justify-between items-center p-4 bg-primary/10 rounded-lg">
                          <div>
                            <h3 className="font-bold text-lg">Valor Líquido a Receber</h3>
                            <p className="text-sm text-muted-foreground">Salário Bruto - Total de Descontos</p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-primary">
                              {formatCurrency(currentHolerite.salarioLiquido)}
                            </p>
                            <Badge className="bg-accent/20 text-accent border-accent/30">
                              {currentHolerite.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                {/* Informações Adicionais */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Informações do Período</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Dias Úteis</p>
                        <p className="font-semibold">{currentHolerite.diasUteis}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Dias Trabalhados</p>
                        <p className="font-semibold">{currentHolerite.diasTrabalhados}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Horas Mensais</p>
                        <p className="font-semibold">{currentHolerite.horasTrabalhadasMes}h</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Data Pagamento</p>
                        <p className="font-semibold">
                          {new Date(currentHolerite.dataPagamento).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Encargos Patronais */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Encargos Patronais</CardTitle>
                    <CardDescription>Valores pagos pela empresa</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>FGTS (8%)</span>
                      <span className="font-semibold">{formatCurrency(currentHolerite.fgts)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>INSS Patronal (20%)</span>
                      <span className="font-semibold">{formatCurrency(currentHolerite.inssPatronal)}</span>
                    </div>
                    <div className="flex justify-between font-semibold border-t pt-2">
                      <span>Total Encargos</span>
                      <span>{formatCurrency(currentHolerite.fgts + currentHolerite.inssPatronal)}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Ações</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full bg-transparent" variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      Visualizar Completo
                    </Button>
                    <Button className="w-full bg-accent hover:bg-accent/90">
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <Printer className="w-4 h-4 mr-2" />
                      Imprimir
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <Mail className="w-4 h-4 mr-2" />
                      Enviar por Email
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <Share2 className="w-4 h-4 mr-2" />
                      Compartilhar
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analise" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Distribuição de Descontos */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Distribuição de Descontos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-destructive rounded-full"></div>
                          <span className="text-sm">INSS</span>
                        </div>
                        <span className="text-sm font-semibold">
                          {((currentHolerite.inss / currentHolerite.totalDescontos) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={(currentHolerite.inss / currentHolerite.totalDescontos) * 100} className="h-2" />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-chart-4 rounded-full"></div>
                          <span className="text-sm">IRRF</span>
                        </div>
                        <span className="text-sm font-semibold">
                          {((currentHolerite.irrf / currentHolerite.totalDescontos) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={(currentHolerite.irrf / currentHolerite.totalDescontos) * 100} className="h-2" />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="text-sm">Vale Transporte</span>
                        </div>
                        <span className="text-sm font-semibold">
                          {((currentHolerite.valeTransporte / currentHolerite.totalDescontos) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <Progress
                        value={(currentHolerite.valeTransporte / currentHolerite.totalDescontos) * 100}
                        className="h-2"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-accent rounded-full"></div>
                          <span className="text-sm">Plano de Saúde</span>
                        </div>
                        <span className="text-sm font-semibold">
                          {((currentHolerite.planoSaude / currentHolerite.totalDescontos) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <Progress
                        value={(currentHolerite.planoSaude / currentHolerite.totalDescontos) * 100}
                        className="h-2"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Análise de Eficiência */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Análise de Eficiência
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-primary/10 rounded-lg">
                      <h4 className="font-semibold text-primary">Taxa de Retenção</h4>
                      <p className="text-2xl font-bold text-primary">
                        {((currentHolerite.totalDescontos / currentHolerite.salarioBruto) * 100).toFixed(1)}%
                      </p>
                      <p className="text-sm text-primary/80">Do salário bruto é descontado</p>
                    </div>

                    <div className="p-4 bg-accent/10 rounded-lg">
                      <h4 className="font-semibold text-accent">Valor por Hora</h4>
                      <p className="text-2xl font-bold text-accent">
                        {formatCurrency(currentHolerite.salarioLiquido / currentHolerite.horasTrabalhadasMes)}
                      </p>
                      <p className="text-sm text-accent/80">Valor líquido por hora trabalhada</p>
                    </div>

                    <div className="p-4 bg-secondary/10 rounded-lg">
                      <h4 className="font-semibold text-secondary">Custo Total Empresa</h4>
                      <p className="text-2xl font-bold text-secondary">
                        {formatCurrency(
                          currentHolerite.salarioBruto + currentHolerite.fgts + currentHolerite.inssPatronal,
                        )}
                      </p>
                      <p className="text-sm text-secondary/80">Salário + encargos patronais</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="comparativo" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowUpDown className="w-5 h-5" />
                  Comparativo entre Períodos
                </CardTitle>
                <CardDescription>Compare os valores entre diferentes meses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {holerites.map((holerite, index) => (
                    <div key={holerite.mes} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-lg">{holerite.periodo}</h4>
                        <Badge
                          className={
                            holerite.mes === selectedMonth ? "bg-primary/20 text-primary border-primary/30" : ""
                          }
                        >
                          {holerite.mes === selectedMonth ? "Selecionado" : ""}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Salário Bruto</p>
                          <p className="font-semibold text-accent">{formatCurrency(holerite.salarioBruto)}</p>
                          {index > 0 && (
                            <p className="text-xs text-muted-foreground">
                              {holerite.salarioBruto > holerites[index - 1].salarioBruto ? "↗" : "↘"}{" "}
                              {formatCurrency(Math.abs(holerite.salarioBruto - holerites[index - 1].salarioBruto))}
                            </p>
                          )}
                        </div>
                        <div>
                          <p className="text-muted-foreground">Descontos</p>
                          <p className="font-semibold text-destructive">{formatCurrency(holerite.totalDescontos)}</p>
                          {index > 0 && (
                            <p className="text-xs text-muted-foreground">
                              {holerite.totalDescontos > holerites[index - 1].totalDescontos ? "↗" : "↘"}{" "}
                              {formatCurrency(Math.abs(holerite.totalDescontos - holerites[index - 1].totalDescontos))}
                            </p>
                          )}
                        </div>
                        <div>
                          <p className="text-muted-foreground">Salário Líquido</p>
                          <p className="font-semibold text-primary">{formatCurrency(holerite.salarioLiquido)}</p>
                          {index > 0 && (
                            <p className="text-xs text-muted-foreground">
                              {holerite.salarioLiquido > holerites[index - 1].salarioLiquido ? "↗" : "↘"}{" "}
                              {formatCurrency(Math.abs(holerite.salarioLiquido - holerites[index - 1].salarioLiquido))}
                            </p>
                          )}
                        </div>
                        <div>
                          <p className="text-muted-foreground">Taxa Desconto</p>
                          <p className="font-semibold">
                            {((holerite.totalDescontos / holerite.salarioBruto) * 100).toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="evolucao" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Evolução Salarial
                </CardTitle>
                <CardDescription>Acompanhe a evolução dos seus rendimentos ao longo do tempo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="p-4 bg-accent/10 rounded-lg text-center">
                      <h4 className="font-semibold text-accent">Média Salarial</h4>
                      <p className="text-2xl font-bold text-accent">
                        {formatCurrency(holerites.reduce((acc, h) => acc + h.salarioBruto, 0) / holerites.length)}
                      </p>
                      <p className="text-sm text-accent/80">Últimos 3 meses</p>
                    </div>
                    <div className="p-4 bg-primary/10 rounded-lg text-center">
                      <h4 className="font-semibold text-primary">Maior Salário</h4>
                      <p className="text-2xl font-bold text-primary">
                        {formatCurrency(Math.max(...holerites.map((h) => h.salarioBruto)))}
                      </p>
                      <p className="text-sm text-primary/80">Dezembro 2023</p>
                    </div>
                    <div className="p-4 bg-secondary/10 rounded-lg text-center">
                      <h4 className="font-semibold text-secondary">Crescimento</h4>
                      <p className="text-2xl font-bold text-secondary">
                        {(
                          ((holerites[0].salarioBruto - holerites[holerites.length - 1].salarioBruto) /
                            holerites[holerites.length - 1].salarioBruto) *
                          100
                        ).toFixed(1)}
                        %
                      </p>
                      <p className="text-sm text-secondary/80">Últimos 3 meses</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Histórico Detalhado</h4>
                    {getEvolutionData().map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="font-medium">{item.mes}</span>
                        <div className="flex items-center gap-4 text-sm">
                          <span>Bruto: {formatCurrency(item.bruto)}</span>
                          <span>Líquido: {formatCurrency(item.liquido)}</span>
                          <span>Descontos: {formatCurrency(item.descontos)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificado" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Certificado Digital
                </CardTitle>
                <CardDescription>Holerite com validade jurídica e assinatura digital</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="p-6 border-2 border-dashed border-gray-300 rounded-lg text-center">
                    <Shield className="w-12 h-12 text-accent mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Documento Certificado</h3>
                    <p className="text-muted-foreground mb-4">
                      Este holerite possui certificação digital e validade jurídica
                    </p>
                    <div className="grid gap-2 text-sm">
                      <div className="flex justify-between">
                        <span>Hash do Documento:</span>
                        <span className="font-mono">SHA256:a1b2c3d4e5f6...</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Assinado em:</span>
                        <span>{new Date(currentHolerite.dataPagamento).toLocaleString("pt-BR")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Certificado por:</span>
                        <span>InovaERP</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      <Download className="w-4 h-4 mr-2" />
                      Download Certificado
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Eye className="w-4 h-4 mr-2" />
                      Verificar Autenticidade
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Dialog open={isSimulatorOpen} onOpenChange={setIsSimulatorOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Simulador de Salário</DialogTitle>
              <DialogDescription>
                Simule diferentes cenários salariais e veja o impacto nos descontos e valor líquido
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="simulatorSalary">Salário Bruto (R$)</Label>
                <Input
                  id="simulatorSalary"
                  type="number"
                  value={simulatorSalary}
                  onChange={(e) => setSimulatorSalary(e.target.value)}
                  placeholder="Digite o salário bruto"
                />
              </div>

              {simulatorSalary && (
                <div className="space-y-4">
                  <h4 className="font-semibold">Resultado da Simulação</h4>
                  {(() => {
                    const simulation = simulatePayroll(Number.parseFloat(simulatorSalary))
                    return (
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <h5 className="font-medium text-emerald-600">Salário Bruto</h5>
                          <p className="text-2xl font-bold">{formatCurrency(simulation.bruto)}</p>
                        </div>
                        <div className="space-y-2">
                          <h5 className="font-medium text-blue-600">Salário Líquido</h5>
                          <p className="text-2xl font-bold">{formatCurrency(simulation.liquido)}</p>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p>INSS: {formatCurrency(simulation.inss)}</p>
                          <p>IRRF: {formatCurrency(simulation.irrf)}</p>
                          <p>Vale Transporte: {formatCurrency(simulation.valeTransporte)}</p>
                          <p>Plano de Saúde: {formatCurrency(simulation.planoSaude)}</p>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p>Total Descontos: {formatCurrency(simulation.totalDescontos)}</p>
                          <p>FGTS: {formatCurrency(simulation.fgts)}</p>
                          <p>Taxa de Desconto: {((simulation.totalDescontos / simulation.bruto) * 100).toFixed(1)}%</p>
                        </div>
                      </div>
                    )
                  })()}
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}

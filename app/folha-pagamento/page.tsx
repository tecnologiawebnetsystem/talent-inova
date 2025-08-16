"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Calculator,
  DollarSign,
  Users,
  FileText,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Settings,
  Plus,
  Edit,
} from "lucide-react"

export default function FolhaPagamentoPage() {
  const [selectedMonth, setSelectedMonth] = useState("2024-01")
  const [processingStatus, setProcessingStatus] = useState("processed") // draft, processing, processed, approved

  // Mock data para funcionários
  const funcionarios = [
    {
      id: 1,
      nome: "João Silva",
      cargo: "Desenvolvedor Senior",
      salarioBase: 8000.0,
      horasExtras: 10,
      valorHoraExtra: 45.45,
      valeTransporte: 220.0,
      valeRefeicao: 600.0,
      planoSaude: 150.0,
      inss: 908.0,
      irrf: 505.64,
      fgts: 640.0,
      salarioLiquido: 7301.81,
      status: "Processado",
    },
    {
      id: 2,
      nome: "Maria Santos",
      cargo: "Analista de RH",
      salarioBase: 5500.0,
      horasExtras: 5,
      valorHoraExtra: 31.25,
      valeTransporte: 180.0,
      valeRefeicao: 600.0,
      planoSaude: 120.0,
      inss: 605.0,
      irrf: 201.32,
      fgts: 440.0,
      salarioLiquido: 4729.93,
      status: "Processado",
    },
    {
      id: 3,
      nome: "Carlos Oliveira",
      cargo: "Gerente Comercial",
      salarioBase: 12000.0,
      horasExtras: 0,
      valorHoraExtra: 0,
      valeTransporte: 0.0,
      valeRefeicao: 800.0,
      planoSaude: 200.0,
      inss: 908.0,
      irrf: 1890.73,
      fgts: 960.0,
      salarioLiquido: 9001.27,
      status: "Pendente",
    },
  ]

  const totalFolha = funcionarios.reduce(
    (acc, func) => acc + func.salarioBase + func.horasExtras * func.valorHoraExtra,
    0,
  )
  const totalDescontos = funcionarios.reduce((acc, func) => acc + func.inss + func.irrf, 0)
  const totalLiquido = funcionarios.reduce((acc, func) => acc + func.salarioLiquido, 0)
  const totalEncargos = funcionarios.reduce((acc, func) => acc + func.fgts + func.salarioBase * 0.08, 0) // FGTS + outros encargos

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Folha de Pagamento</h1>
          <p className="text-muted-foreground">Processamento e gestão da folha salarial</p>
        </div>
        <div className="flex items-center gap-4">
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
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Calculator className="w-4 h-4 mr-2" />
            Processar Folha
          </Button>
        </div>
      </div>

      {/* Status da Folha */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Status da Folha - {selectedMonth}
              </CardTitle>
              <CardDescription>Acompanhe o processamento da folha de pagamento</CardDescription>
            </div>
            <Badge
              variant={processingStatus === "processed" ? "default" : "secondary"}
              className={processingStatus === "processed" ? "bg-emerald-600" : ""}
            >
              {processingStatus === "processed" ? "Processada" : "Em Processamento"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-sm">Cálculos realizados</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-sm">Impostos calculados</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-yellow-600" />
                <span className="text-sm">Aguardando aprovação</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Aprovar Folha
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resumo Financeiro */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bruto</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              R$ {totalFolha.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">+12% em relação ao mês anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Descontos</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              R$ {totalDescontos.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">INSS + IRRF + Outros</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Líquido</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              R$ {totalLiquido.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">Valor a ser pago</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Encargos Patronais</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              R$ {totalEncargos.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">FGTS + INSS Patronal</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Principal */}
      <Tabs defaultValue="funcionarios" className="space-y-4">
        <TabsList>
          <TabsTrigger value="funcionarios">Funcionários</TabsTrigger>
          <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
          <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
          <TabsTrigger value="impostos">Impostos</TabsTrigger>
        </TabsList>

        <TabsContent value="funcionarios" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Lista de Funcionários</CardTitle>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Adicionar Funcionário
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Adicionar Novo Funcionário</DialogTitle>
                      <DialogDescription>Cadastre um novo funcionário na folha de pagamento</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="nome">Nome Completo</Label>
                          <Input id="nome" placeholder="Digite o nome completo" />
                        </div>
                        <div>
                          <Label htmlFor="cargo">Cargo</Label>
                          <Input id="cargo" placeholder="Digite o cargo" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="salario">Salário Base</Label>
                          <Input id="salario" type="number" placeholder="0,00" />
                        </div>
                        <div>
                          <Label htmlFor="departamento">Departamento</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ti">Tecnologia</SelectItem>
                              <SelectItem value="rh">Recursos Humanos</SelectItem>
                              <SelectItem value="comercial">Comercial</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancelar</Button>
                      <Button className="bg-emerald-600 hover:bg-emerald-700">Salvar</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {funcionarios.map((funcionario) => (
                  <div key={funcionario.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{funcionario.nome}</h4>
                        <p className="text-sm text-muted-foreground">{funcionario.cargo}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={funcionario.status === "Processado" ? "default" : "secondary"}>
                          {funcionario.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Salário Base:</span>
                        <p className="font-medium">
                          R$ {funcionario.salarioBase.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Horas Extras:</span>
                        <p className="font-medium">
                          {funcionario.horasExtras}h (R${" "}
                          {(funcionario.horasExtras * funcionario.valorHoraExtra).toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                          })}
                          )
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Total Descontos:</span>
                        <p className="font-medium text-red-600">
                          R${" "}
                          {(funcionario.inss + funcionario.irrf).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Salário Líquido:</span>
                        <p className="font-medium text-emerald-600">
                          R$ {funcionario.salarioLiquido.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t">
                      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-xs">
                        <div>
                          <span className="text-muted-foreground">V. Transporte:</span>
                          <p>R$ {funcionario.valeTransporte.toFixed(2)}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">V. Refeição:</span>
                          <p>R$ {funcionario.valeRefeicao.toFixed(2)}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Plano Saúde:</span>
                          <p>R$ {funcionario.planoSaude.toFixed(2)}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">INSS:</span>
                          <p>R$ {funcionario.inss.toFixed(2)}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">IRRF:</span>
                          <p>R$ {funcionario.irrf.toFixed(2)}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">FGTS:</span>
                          <p>R$ {funcionario.fgts.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="configuracoes" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Configurações de Benefícios
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Vale Transporte (%)</Label>
                  <Input type="number" defaultValue="6" />
                  <p className="text-xs text-muted-foreground mt-1">Percentual descontado do salário</p>
                </div>
                <div>
                  <Label>Vale Refeição (R$)</Label>
                  <Input type="number" defaultValue="25" />
                  <p className="text-xs text-muted-foreground mt-1">Valor por dia útil</p>
                </div>
                <div>
                  <Label>Auxílio Home Office (R$)</Label>
                  <Input type="number" defaultValue="200" />
                  <p className="text-xs text-muted-foreground mt-1">Valor mensal fixo</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Configurações de Impostos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>FGTS (%)</Label>
                  <Input type="number" defaultValue="8" disabled />
                  <p className="text-xs text-muted-foreground mt-1">Percentual fixo por lei</p>
                </div>
                <div>
                  <Label>INSS Patronal (%)</Label>
                  <Input type="number" defaultValue="20" disabled />
                  <p className="text-xs text-muted-foreground mt-1">Percentual fixo por lei</p>
                </div>
                <div>
                  <Label>Salário Família (R$)</Label>
                  <Input type="number" defaultValue="56.47" />
                  <p className="text-xs text-muted-foreground mt-1">Valor por dependente</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="relatorios" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Relatório de Folha</CardTitle>
                <CardDescription>Resumo completo da folha de pagamento</CardDescription>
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
                <CardTitle className="text-lg">SEFIP</CardTitle>
                <CardDescription>Arquivo para envio ao governo</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Arquivo
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">DIRF</CardTitle>
                <CardDescription>Declaração do Imposto de Renda</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Arquivo
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="impostos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Resumo de Impostos e Encargos</CardTitle>
              <CardDescription>Valores a serem recolhidos ao governo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold text-sm text-muted-foreground">INSS Funcionários</h4>
                  <p className="text-2xl font-bold text-blue-600">R$ 2.018,00</p>
                  <p className="text-xs text-muted-foreground">Vencimento: 20/02</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold text-sm text-muted-foreground">INSS Patronal</h4>
                  <p className="text-2xl font-bold text-orange-600">R$ 5.100,00</p>
                  <p className="text-xs text-muted-foreground">Vencimento: 20/02</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold text-sm text-muted-foreground">FGTS</h4>
                  <p className="text-2xl font-bold text-green-600">R$ 2.040,00</p>
                  <p className="text-xs text-muted-foreground">Vencimento: 07/02</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold text-sm text-muted-foreground">IRRF</h4>
                  <p className="text-2xl font-bold text-red-600">R$ 2.597,69</p>
                  <p className="text-xs text-muted-foreground">Vencimento: 20/02</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

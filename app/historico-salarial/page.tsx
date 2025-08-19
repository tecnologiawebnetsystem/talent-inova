"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Download, DollarSign, Percent } from "lucide-react"

export default function HistoricoSalarialPage() {
  const [selectedYear, setSelectedYear] = useState("2024")

  const historicoSalarial = [
    {
      mes: "Janeiro 2024",
      salarioBruto: 6000.0,
      salarioLiquido: 4680.0,
      descontos: 1320.0,
      beneficios: 450.0,
      horasExtras: 120.0,
      bonificacoes: 0,
      inss: 720.0,
      irrf: 450.0,
      valeTransporte: 150.0,
    },
    {
      mes: "Dezembro 2023",
      salarioBruto: 6000.0,
      salarioLiquido: 5180.0,
      descontos: 1320.0,
      beneficios: 450.0,
      horasExtras: 80.0,
      bonificacoes: 500.0,
      inss: 720.0,
      irrf: 450.0,
      valeTransporte: 150.0,
    },
    {
      mes: "Novembro 2023",
      salarioBruto: 5500.0,
      salarioLiquido: 4290.0,
      descontos: 1210.0,
      beneficios: 450.0,
      horasExtras: 0,
      bonificacoes: 0,
      inss: 660.0,
      irrf: 400.0,
      valeTransporte: 150.0,
    },
    {
      mes: "Outubro 2023",
      salarioBruto: 5500.0,
      salarioLiquido: 4290.0,
      descontos: 1210.0,
      beneficios: 450.0,
      horasExtras: 150.0,
      bonificacoes: 0,
      inss: 660.0,
      irrf: 400.0,
      valeTransporte: 150.0,
    },
  ]

  const estatisticas = {
    salarioMedio: 5750.0,
    maiorSalario: 6000.0,
    menorSalario: 5500.0,
    crescimentoAnual: 8.5,
    totalBeneficios: 1800.0,
    totalDescontos: 5060.0,
  }

  const beneficiosDetalhados = [
    { nome: "Vale Refeição", valor: 600.0, tipo: "mensal" },
    { nome: "Vale Transporte", valor: 150.0, tipo: "mensal" },
    { nome: "Plano de Saúde", valor: 280.0, tipo: "mensal" },
    { nome: "Seguro de Vida", valor: 45.0, tipo: "mensal" },
  ]

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Histórico Salarial</h1>
            <p className="text-muted-foreground">Acompanhe a evolução do seu salário e benefícios</p>
          </div>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Exportar Relatório
          </Button>
        </div>

        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Salário Médio</p>
                  <p className="text-2xl font-bold">{formatCurrency(estatisticas.salarioMedio)}</p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Maior Salário</p>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(estatisticas.maiorSalario)}</p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Crescimento Anual</p>
                  <p className="text-2xl font-bold text-purple-600">+{estatisticas.crescimentoAnual}%</p>
                </div>
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Percent className="h-4 w-4 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Benefícios</p>
                  <p className="text-2xl font-bold text-orange-600">{formatCurrency(estatisticas.totalBeneficios)}</p>
                </div>
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="historico" className="space-y-6">
          <TabsList>
            <TabsTrigger value="historico">Histórico Mensal</TabsTrigger>
            <TabsTrigger value="beneficios">Benefícios</TabsTrigger>
            <TabsTrigger value="descontos">Descontos</TabsTrigger>
            <TabsTrigger value="evolucao">Evolução Salarial</TabsTrigger>
          </TabsList>

          <TabsContent value="historico" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Histórico Mensal Detalhado</CardTitle>
                <CardDescription>Visualize seus salários mês a mês</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {historicoSalarial.map((item, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold text-lg">{item.mes}</h3>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          {formatCurrency(item.salarioLiquido)}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Salário Bruto</p>
                          <p className="font-medium">{formatCurrency(item.salarioBruto)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Benefícios</p>
                          <p className="font-medium text-green-600">+{formatCurrency(item.beneficios)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Horas Extras</p>
                          <p className="font-medium text-blue-600">+{formatCurrency(item.horasExtras)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Descontos</p>
                          <p className="font-medium text-red-600">-{formatCurrency(item.descontos)}</p>
                        </div>
                      </div>

                      {item.bonificacoes > 0 && (
                        <div className="mt-2 p-2 bg-yellow-50 rounded border-l-4 border-yellow-400">
                          <p className="text-sm">
                            <span className="font-medium">Bonificação:</span> +{formatCurrency(item.bonificacoes)}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="beneficios" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Benefícios Recebidos</CardTitle>
                <CardDescription>Detalhamento dos seus benefícios mensais</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {beneficiosDetalhados.map((beneficio, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{beneficio.nome}</h3>
                        <p className="text-sm text-muted-foreground">Benefício {beneficio.tipo}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">{formatCurrency(beneficio.valor)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="descontos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Descontos Aplicados</CardTitle>
                <CardDescription>Detalhamento dos descontos em folha</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {historicoSalarial.slice(0, 1).map((item, index) => (
                    <div key={index} className="space-y-3">
                      <h3 className="font-semibold">{item.mes}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <span>INSS</span>
                          <span className="font-medium text-red-600">-{formatCurrency(item.inss)}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <span>IRRF</span>
                          <span className="font-medium text-red-600">-{formatCurrency(item.irrf)}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <span>Vale Transporte</span>
                          <span className="font-medium text-red-600">-{formatCurrency(item.valeTransporte)}</span>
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
                <CardTitle>Evolução Salarial</CardTitle>
                <CardDescription>Acompanhe o crescimento do seu salário ao longo do tempo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Gráfico de evolução salarial seria exibido aqui</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <p className="text-2xl font-bold text-green-600">+{estatisticas.crescimentoAnual}%</p>
                      <p className="text-sm text-muted-foreground">Crescimento no último ano</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">
                        {formatCurrency(estatisticas.maiorSalario - estatisticas.menorSalario)}
                      </p>
                      <p className="text-sm text-muted-foreground">Maior aumento recebido</p>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">4</p>
                      <p className="text-sm text-muted-foreground">Meses analisados</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

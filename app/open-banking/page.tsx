"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowUpRight,
  ArrowDownLeft,
  Zap,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Download,
  Settings,
  PiggyBank,
  Receipt,
  Clock,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function OpenBankingPage() {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const bancos = [
    {
      id: "bb",
      nome: "Banco do Brasil",
      logo: "🏛️",
      status: "conectado",
      contas: 3,
      saldo: "R$ 125.847,32",
      ultimaSync: "há 2 minutos",
      transacoes: 156,
      pix: 89,
    },
    {
      id: "itau",
      nome: "Itaú Unibanco",
      logo: "🏦",
      status: "conectado",
      contas: 2,
      saldo: "R$ 89.234,18",
      ultimaSync: "há 5 minutos",
      transacoes: 234,
      pix: 145,
    },
    {
      id: "bradesco",
      nome: "Bradesco",
      logo: "🏪",
      status: "pendente",
      contas: 1,
      saldo: "R$ 45.123,67",
      ultimaSync: "há 1 hora",
      transacoes: 78,
      pix: 34,
    },
    {
      id: "santander",
      nome: "Santander",
      logo: "🏢",
      status: "erro",
      contas: 2,
      saldo: "R$ 67.890,45",
      ultimaSync: "há 3 horas",
      transacoes: 123,
      pix: 67,
    },
  ]

  const transacoesRecentes = [
    {
      id: "1",
      tipo: "entrada",
      descricao: "Pagamento Cliente ABC Ltda",
      valor: "R$ 15.000,00",
      data: "2024-01-15 14:30",
      banco: "Banco do Brasil",
      categoria: "Receita",
      status: "conciliado",
    },
    {
      id: "2",
      tipo: "saida",
      descricao: "Pagamento Fornecedor XYZ",
      valor: "R$ 8.500,00",
      data: "2024-01-15 13:45",
      banco: "Itaú",
      categoria: "Despesa",
      status: "conciliado",
    },
    {
      id: "3",
      tipo: "entrada",
      descricao: "PIX Recebido - Venda Online",
      valor: "R$ 2.350,00",
      data: "2024-01-15 12:15",
      banco: "Banco do Brasil",
      categoria: "Vendas",
      status: "pendente",
    },
    {
      id: "4",
      tipo: "saida",
      descricao: "TED Pagamento Salários",
      valor: "R$ 45.000,00",
      data: "2024-01-15 11:30",
      banco: "Bradesco",
      categoria: "Folha",
      status: "conciliado",
    },
  ]

  const estatisticas = [
    {
      label: "Saldo Total",
      valor: "R$ 328.095,62",
      mudanca: "+12.5%",
      icon: PiggyBank,
      cor: "text-green-600",
    },
    {
      label: "Entradas Hoje",
      valor: "R$ 45.230,00",
      mudanca: "+8.3%",
      icon: ArrowUpRight,
      cor: "text-blue-600",
    },
    {
      label: "Saídas Hoje",
      valor: "R$ 23.150,00",
      mudanca: "-5.2%",
      icon: ArrowDownLeft,
      cor: "text-red-600",
    },
    {
      label: "PIX Hoje",
      valor: "89",
      mudanca: "+15.7%",
      icon: Zap,
      cor: "text-purple-600",
    },
  ]

  const handleRefresh = async () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
    }, 3000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "conectado":
        return "bg-green-100 text-green-800"
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "erro":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "conectado":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pendente":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "erro":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Open Banking</h1>
            <p className="text-muted-foreground">
              Integração completa com bancos brasileiros - PIX, saldos, extratos e conciliação automática
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              {isRefreshing ? "Sincronizando..." : "Sincronizar"}
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
            <Button>
              <Settings className="h-4 w-4 mr-2" />
              Configurar
            </Button>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {estatisticas.map((stat, idx) => {
            const IconComponent = stat.icon
            return (
              <Card key={idx}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.valor}</p>
                      <p className={`text-sm font-medium ${stat.cor}`}>{stat.mudanca}</p>
                    </div>
                    <IconComponent className={`h-8 w-8 ${stat.cor}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Tabs defaultValue="visao-geral">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="visao-geral">Visão Geral</TabsTrigger>
            <TabsTrigger value="bancos">Bancos Conectados</TabsTrigger>
            <TabsTrigger value="transacoes">Transações</TabsTrigger>
            <TabsTrigger value="conciliacao">Conciliação</TabsTrigger>
          </TabsList>

          <TabsContent value="visao-geral" className="space-y-6">
            {/* Resumo dos Bancos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {bancos.map((banco) => (
                <Card key={banco.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{banco.logo}</span>
                        <div>
                          <h4 className="font-medium text-sm">{banco.nome}</h4>
                          <p className="text-xs text-muted-foreground">{banco.contas} contas</p>
                        </div>
                      </div>
                      {getStatusIcon(banco.status)}
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Saldo Total</p>
                        <p className="font-bold text-lg">{banco.saldo}</p>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Última sync: {banco.ultimaSync}</span>
                        <Badge className={getStatusColor(banco.status)}>{banco.status}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Transações Recentes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5" />
                  Transações Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transacoesRecentes.slice(0, 5).map((transacao) => (
                    <div key={transacao.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${transacao.tipo === "entrada" ? "bg-green-100" : "bg-red-100"}`}
                        >
                          {transacao.tipo === "entrada" ? (
                            <ArrowUpRight className="h-4 w-4 text-green-600" />
                          ) : (
                            <ArrowDownLeft className="h-4 w-4 text-red-600" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium">{transacao.descricao}</h4>
                          <p className="text-sm text-muted-foreground">
                            {transacao.banco} • {transacao.categoria}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${transacao.tipo === "entrada" ? "text-green-600" : "text-red-600"}`}>
                          {transacao.tipo === "entrada" ? "+" : "-"}
                          {transacao.valor}
                        </p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-muted-foreground">{transacao.data}</p>
                          <Badge
                            className={
                              transacao.status === "conciliado"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }
                          >
                            {transacao.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bancos" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {bancos.map((banco) => (
                <Card key={banco.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{banco.logo}</span>
                        <div>
                          <h3 className="font-bold">{banco.nome}</h3>
                          <p className="text-sm text-muted-foreground">{banco.contas} contas conectadas</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(banco.status)}>{banco.status}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Saldo Total</p>
                          <p className="text-xl font-bold">{banco.saldo}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Última Sincronização</p>
                          <p className="text-sm font-medium">{banco.ultimaSync}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Transações</p>
                          <p className="text-lg font-bold">{banco.transacoes}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">PIX</p>
                          <p className="text-lg font-bold">{banco.pix}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          Configurar
                        </Button>
                        <Button size="sm" className="flex-1">
                          Sincronizar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="transacoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Todas as Transações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transacoesRecentes.map((transacao) => (
                    <div key={transacao.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-3 rounded-lg ${transacao.tipo === "entrada" ? "bg-green-100" : "bg-red-100"}`}
                        >
                          {transacao.tipo === "entrada" ? (
                            <ArrowUpRight className="h-5 w-5 text-green-600" />
                          ) : (
                            <ArrowDownLeft className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-lg">{transacao.descricao}</h4>
                          <p className="text-muted-foreground">
                            {transacao.banco} • {transacao.categoria} • {transacao.data}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`text-xl font-bold ${
                            transacao.tipo === "entrada" ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {transacao.tipo === "entrada" ? "+" : "-"}
                          {transacao.valor}
                        </p>
                        <Badge
                          className={
                            transacao.status === "conciliado"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }
                        >
                          {transacao.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="conciliacao" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Conciliação Bancária</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Funcionalidade de conciliação em desenvolvimento</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

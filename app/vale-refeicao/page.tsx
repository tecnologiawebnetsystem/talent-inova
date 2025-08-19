"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Smartphone, CreditCard, MapPin, Clock, Receipt, Download, RefreshCw } from "lucide-react"

export default function ValeRefeicaoPage() {
  const [activeTab, setActiveTab] = useState("saldo")

  const valeRefeicao = {
    saldo: "R$ 450,00",
    limite: "R$ 500,00",
    ultimaRecarga: "01/12/2024",
    proximaRecarga: "01/01/2025",
    percentualUtilizado: 90,
    cartao: "5432 **** **** 1234",
    validade: "12/2026",
  }

  const transacoes = [
    {
      data: "15/12/2024",
      local: "Restaurante Sabor & Arte",
      valor: "R$ 35,00",
      tipo: "Débito",
      saldo: "R$ 415,00",
    },
    {
      data: "14/12/2024",
      local: "Padaria Central",
      valor: "R$ 12,50",
      tipo: "Débito",
      saldo: "R$ 450,00",
    },
    {
      data: "13/12/2024",
      local: "Lanchonete do João",
      valor: "R$ 28,00",
      tipo: "Débito",
      saldo: "R$ 462,50",
    },
  ]

  const estabelecimentos = [
    {
      nome: "Restaurante Sabor & Arte",
      categoria: "Restaurante",
      distancia: "200m",
      avaliacao: 4.8,
      endereco: "Rua das Flores, 123",
    },
    {
      nome: "Padaria Central",
      categoria: "Padaria",
      distancia: "350m",
      avaliacao: 4.5,
      endereco: "Av. Principal, 456",
    },
    {
      nome: "Lanchonete do João",
      categoria: "Lanchonete",
      distancia: "500m",
      avaliacao: 4.2,
      endereco: "Rua do Comércio, 789",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Vale Refeição</h1>
            <p className="text-muted-foreground">Gerencie seu cartão alimentação</p>
          </div>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Extrato PDF
          </Button>
        </div>

        {/* Cartão Virtual */}
        <Card className="bg-gradient-to-br from-orange-500 to-orange-700 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Smartphone className="h-6 w-6" />
                <span className="font-bold text-lg">VALE REFEIÇÃO</span>
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white">
                Ativo
              </Badge>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-orange-100 text-sm">Saldo Disponível</p>
                <p className="text-3xl font-bold">{valeRefeicao.saldo}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-orange-100 text-sm">Número do Cartão</p>
                  <p className="font-mono font-bold">{valeRefeicao.cartao}</p>
                </div>
                <div>
                  <p className="text-orange-100 text-sm">Validade</p>
                  <p className="font-bold">{valeRefeicao.validade}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="saldo">Saldo & Limite</TabsTrigger>
            <TabsTrigger value="transacoes">Transações</TabsTrigger>
            <TabsTrigger value="estabelecimentos">Estabelecimentos</TabsTrigger>
            <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="saldo" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-orange-600" />
                    Utilização Mensal
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Utilizado:</span>
                      <span className="font-semibold">R$ {(500 - 450).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Disponível:</span>
                      <span className="font-semibold text-orange-600">{valeRefeicao.saldo}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Limite mensal:</span>
                      <span className="font-semibold">{valeRefeicao.limite}</span>
                    </div>
                  </div>

                  <Progress value={valeRefeicao.percentualUtilizado} className="h-3" />
                  <p className="text-xs text-center text-muted-foreground">
                    {valeRefeicao.percentualUtilizado}% do limite utilizado
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    Próximas Recargas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Última recarga:</span>
                      <span className="font-semibold">{valeRefeicao.ultimaRecarga}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Próxima recarga:</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {valeRefeicao.proximaRecarga}
                      </Badge>
                    </div>
                  </div>

                  <Button className="w-full bg-transparent" variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Solicitar Recarga Antecipada
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="transacoes" className="space-y-6">
            <div className="space-y-4">
              {transacoes.map((transacao, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                          <Receipt className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{transacao.local}</h4>
                          <p className="text-sm text-muted-foreground">{transacao.data}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-red-600">-{transacao.valor}</p>
                        <p className="text-sm text-muted-foreground">Saldo: {transacao.saldo}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="estabelecimentos" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {estabelecimentos.map((estabelecimento, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{estabelecimento.nome}</CardTitle>
                      <Badge variant="secondary">{estabelecimento.categoria}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {estabelecimento.endereco}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Distância: {estabelecimento.distancia}</span>
                        <div className="flex items-center gap-1">
                          <span className="text-sm">⭐ {estabelecimento.avaliacao}</span>
                        </div>
                      </div>
                    </div>
                    <Button size="sm" className="w-full mt-4 bg-transparent" variant="outline">
                      <MapPin className="h-4 w-4 mr-2" />
                      Ver no Mapa
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="configuracoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações do Cartão</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Notificações de Transação</h4>
                      <p className="text-sm text-muted-foreground">Receba alertas por email/SMS</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Ativar
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Limite de Gasto Diário</h4>
                      <p className="text-sm text-muted-foreground">Defina um limite máximo por dia</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Configurar
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Bloquear Cartão</h4>
                      <p className="text-sm text-muted-foreground">Bloqueie temporariamente o cartão</p>
                    </div>
                    <Button variant="destructive" size="sm">
                      Bloquear
                    </Button>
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

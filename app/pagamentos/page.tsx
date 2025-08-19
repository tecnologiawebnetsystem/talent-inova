"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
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
  CreditCard,
  DollarSign,
  Receipt,
  Clock,
  CheckCircle,
  XCircle,
  Download,
  Eye,
  RefreshCw,
  Shield,
  Building,
  QrCode,
  Plus,
  Search,
} from "lucide-react"

export default function PagamentosPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("")

  // Sample payment data
  const paymentStats = {
    totalReceived: 45750,
    pendingPayments: 8950,
    thisMonth: 15200,
    successRate: 98.5,
  }

  const recentTransactions = [
    {
      id: "TXN-2024-001",
      service: "Consultoria Empresarial",
      client: "Tech Corp",
      amount: 450,
      method: "credit_card",
      status: "completed",
      date: "2024-01-15 14:30",
      fee: 13.5,
    },
    {
      id: "TXN-2024-002",
      service: "Análise Financeira",
      client: "Startup Inc",
      amount: 320,
      method: "pix",
      status: "completed",
      date: "2024-01-15 13:45",
      fee: 0,
    },
    {
      id: "TXN-2024-003",
      service: "Workshop de Inovação",
      client: "Inovação Ltda",
      amount: 1200,
      method: "bank_transfer",
      status: "pending",
      date: "2024-01-15 12:15",
      fee: 5.0,
    },
    {
      id: "TXN-2024-004",
      service: "Consultoria Estratégica",
      client: "Digital Solutions",
      amount: 680,
      method: "credit_card",
      status: "failed",
      date: "2024-01-15 11:30",
      fee: 20.4,
    },
  ]

  const invoices = [
    {
      id: "INV-2024-001",
      client: "Tech Corp",
      service: "Consultoria Empresarial",
      amount: 450,
      status: "paid",
      dueDate: "2024-01-20",
      paidDate: "2024-01-15",
      paymentMethod: "credit_card",
    },
    {
      id: "INV-2024-002",
      client: "Startup Inc",
      service: "Análise Financeira",
      amount: 320,
      status: "paid",
      dueDate: "2024-01-18",
      paidDate: "2024-01-15",
      paymentMethod: "pix",
    },
    {
      id: "INV-2024-003",
      client: "Inovação Ltda",
      service: "Workshop de Inovação",
      amount: 1200,
      status: "pending",
      dueDate: "2024-01-25",
      paidDate: null,
      paymentMethod: null,
    },
    {
      id: "INV-2024-004",
      client: "Digital Solutions",
      service: "Consultoria Estratégica",
      amount: 680,
      status: "overdue",
      dueDate: "2024-01-10",
      paidDate: null,
      paymentMethod: null,
    },
  ]

  const paymentMethods = [
    {
      id: "credit_card",
      name: "Cartão de Crédito",
      icon: CreditCard,
      fee: "2.99%",
      processing: "Instantâneo",
      enabled: true,
    },
    {
      id: "pix",
      name: "PIX",
      icon: QrCode,
      fee: "Grátis",
      processing: "Instantâneo",
      enabled: true,
    },
    {
      id: "bank_transfer",
      name: "Transferência Bancária",
      icon: Building,
      fee: "R$ 5,00",
      processing: "1-2 dias úteis",
      enabled: true,
    },
    {
      id: "boleto",
      name: "Boleto Bancário",
      icon: Receipt,
      fee: "R$ 3,50",
      processing: "1-3 dias úteis",
      enabled: false,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
      case "paid":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "failed":
      case "overdue":
        return "bg-red-100 text-red-800"
      case "refunded":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
      case "paid":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "failed":
      case "overdue":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "refunded":
        return <RefreshCw className="h-4 w-4 text-blue-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "credit_card":
        return <CreditCard className="h-4 w-4" />
      case "pix":
        return <QrCode className="h-4 w-4" />
      case "bank_transfer":
        return <Building className="h-4 w-4" />
      case "boleto":
        return <Receipt className="h-4 w-4" />
      default:
        return <DollarSign className="h-4 w-4" />
    }
  }

  const getMethodName = (method: string) => {
    const methodObj = paymentMethods.find((m) => m.id === method)
    return methodObj ? methodObj.name : method
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Sistema de Pagamentos</h1>
            <p className="text-muted-foreground">Gerencie pagamentos, faturas e transações de forma segura</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
            <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Cobrança
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Criar Nova Cobrança</DialogTitle>
                  <DialogDescription>Gere uma cobrança para um cliente ou serviço</DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="client">Cliente</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o cliente" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tech-corp">Tech Corp</SelectItem>
                          <SelectItem value="startup-inc">Startup Inc</SelectItem>
                          <SelectItem value="inovacao-ltda">Inovação Ltda</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="service">Serviço</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o serviço" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="consultoria">Consultoria Empresarial</SelectItem>
                          <SelectItem value="analise">Análise Financeira</SelectItem>
                          <SelectItem value="workshop">Workshop de Inovação</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="amount">Valor (R$)</Label>
                      <Input id="amount" type="number" placeholder="0,00" />
                    </div>
                    <div>
                      <Label htmlFor="due-date">Data de Vencimento</Label>
                      <Input id="due-date" type="date" />
                    </div>
                  </div>

                  <div>
                    <Label>Métodos de Pagamento Aceitos</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {paymentMethods
                        .filter((method) => method.enabled)
                        .map((method) => {
                          const IconComponent = method.icon
                          return (
                            <div
                              key={method.id}
                              className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                                selectedPaymentMethod === method.id ? "border-blue-500 bg-blue-50" : "hover:bg-muted/50"
                              }`}
                              onClick={() => setSelectedPaymentMethod(method.id)}
                            >
                              <div className="flex items-center gap-2">
                                <IconComponent className="h-4 w-4" />
                                <span className="text-sm font-medium">{method.name}</span>
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                Taxa: {method.fee} • {method.processing}
                              </div>
                            </div>
                          )
                        })}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Descrição (Opcional)</Label>
                    <Input id="description" placeholder="Descrição do serviço ou observações..." />
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsPaymentOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsPaymentOpen(false)}>Criar Cobrança</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Recebido</p>
                  <p className="text-2xl font-bold">R$ {paymentStats.totalReceived.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pendente</p>
                  <p className="text-2xl font-bold">R$ {paymentStats.pendingPayments.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Receipt className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Este Mês</p>
                  <p className="text-2xl font-bold">R$ {paymentStats.thisMonth.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Shield className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Taxa de Sucesso</p>
                  <p className="text-2xl font-bold">{paymentStats.successRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="transactions">Transações</TabsTrigger>
            <TabsTrigger value="invoices">Faturas</TabsTrigger>
            <TabsTrigger value="methods">Métodos</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5" />
                  Transações Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-muted rounded-lg">{getMethodIcon(transaction.method)}</div>
                        <div>
                          <h4 className="font-medium">{transaction.service}</h4>
                          <p className="text-sm text-muted-foreground">
                            {transaction.client} • {transaction.id}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(transaction.date).toLocaleString("pt-BR")}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-1">
                          {getStatusIcon(transaction.status)}
                          <Badge className={getStatusColor(transaction.status)}>
                            {transaction.status === "completed"
                              ? "Concluído"
                              : transaction.status === "pending"
                                ? "Pendente"
                                : "Falhou"}
                          </Badge>
                        </div>
                        <p className="font-bold text-lg">R$ {transaction.amount}</p>
                        <p className="text-xs text-muted-foreground">Taxa: R$ {transaction.fee.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Métodos de Pagamento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {paymentMethods.map((method) => {
                    const IconComponent = method.icon
                    return (
                      <div key={method.id} className={`p-4 border rounded-lg ${method.enabled ? "" : "opacity-50"}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <IconComponent className="h-5 w-5" />
                          <span className="font-medium">{method.name}</span>
                          {method.enabled ? (
                            <Badge variant="default" className="ml-auto">
                              Ativo
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="ml-auto">
                              Inativo
                            </Badge>
                          )}
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>Taxa: {method.fee}</p>
                          <p>Processamento: {method.processing}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar transações..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="completed">Concluídos</SelectItem>
                  <SelectItem value="pending">Pendentes</SelectItem>
                  <SelectItem value="failed">Falharam</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Método" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="credit_card">Cartão de Crédito</SelectItem>
                  <SelectItem value="pix">PIX</SelectItem>
                  <SelectItem value="bank_transfer">Transferência</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Transactions Table */}
            <Card>
              <CardHeader>
                <CardTitle>Todas as Transações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-muted rounded-lg">{getMethodIcon(transaction.method)}</div>
                        <div>
                          <h4 className="font-medium">{transaction.service}</h4>
                          <p className="text-sm text-muted-foreground">
                            {transaction.client} • {getMethodName(transaction.method)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(transaction.date).toLocaleString("pt-BR")}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-bold">R$ {transaction.amount}</p>
                          <p className="text-xs text-muted-foreground">Taxa: R$ {transaction.fee.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(transaction.status)}
                          <Badge className={getStatusColor(transaction.status)}>
                            {transaction.status === "completed"
                              ? "Concluído"
                              : transaction.status === "pending"
                                ? "Pendente"
                                : "Falhou"}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {transaction.status === "failed" && (
                            <Button size="sm" variant="outline">
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="invoices" className="space-y-6">
            {/* Invoices List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5" />
                  Faturas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {invoices.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Receipt className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{invoice.id}</h4>
                          <p className="text-sm text-muted-foreground">
                            {invoice.client} • {invoice.service}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Vencimento: {new Date(invoice.dueDate).toLocaleDateString("pt-BR")}
                            {invoice.paidDate &&
                              ` • Pago em: ${new Date(invoice.paidDate).toLocaleDateString("pt-BR")}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-bold text-lg">R$ {invoice.amount}</p>
                          {invoice.paymentMethod && (
                            <p className="text-xs text-muted-foreground">{getMethodName(invoice.paymentMethod)}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(invoice.status)}
                          <Badge className={getStatusColor(invoice.status)}>
                            {invoice.status === "paid" ? "Pago" : invoice.status === "pending" ? "Pendente" : "Vencido"}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4" />
                          </Button>
                          {invoice.status === "pending" && <Button size="sm">Cobrar</Button>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="methods" className="space-y-6">
            {/* Payment Methods Configuration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paymentMethods.map((method) => {
                const IconComponent = method.icon
                return (
                  <Card key={method.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <IconComponent className="h-5 w-5" />
                          <CardTitle className="text-lg">{method.name}</CardTitle>
                        </div>
                        <Badge variant={method.enabled ? "default" : "secondary"}>
                          {method.enabled ? "Ativo" : "Inativo"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Taxa</p>
                          <p className="font-medium">{method.fee}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Processamento</p>
                          <p className="font-medium">{method.processing}</p>
                        </div>
                      </div>
                      <Separator />
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          Configurar
                        </Button>
                        <Button size="sm" variant={method.enabled ? "destructive" : "default"} className="flex-1">
                          {method.enabled ? "Desativar" : "Ativar"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            {/* Payment Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Configurações de Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Autenticação 2FA</h4>
                    <p className="text-sm text-muted-foreground">Proteção adicional para transações</p>
                  </div>
                  <Badge variant="default">Ativo</Badge>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Notificações de Pagamento</h4>
                    <p className="text-sm text-muted-foreground">Receba alertas por email e SMS</p>
                  </div>
                  <Badge variant="default">Ativo</Badge>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Detecção de Fraude</h4>
                    <p className="text-sm text-muted-foreground">Análise automática de transações suspeitas</p>
                  </div>
                  <Badge variant="default">Ativo</Badge>
                </div>
              </CardContent>
            </Card>

            {/* API Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Configurações da API</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="webhook-url">URL do Webhook</Label>
                  <Input id="webhook-url" placeholder="https://sua-api.com/webhook" />
                </div>
                <div>
                  <Label htmlFor="api-key">Chave da API</Label>
                  <div className="flex gap-2">
                    <Input id="api-key" type="password" value="sk_live_••••••••••••••••" readOnly />
                    <Button variant="outline">Regenerar</Button>
                  </div>
                </div>
                <Button>Salvar Configurações</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

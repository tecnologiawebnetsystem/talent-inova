"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DollarSign, CheckCircle, Clock, AlertCircle, Eye, Download, Search, Calendar, FileText } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export default function PagamentosPrestadoresPage() {
  const { user } = useAuth()
  const [selectedPayments, setSelectedPayments] = useState<number[]>([])
  const [filterStatus, setFilterStatus] = useState("todos")
  const [searchTerm, setSearchTerm] = useState("")

  // Mock data - em produção viria da API
  const pagamentosPrestadores = [
    {
      id: 1,
      prestador: "João Silva Consultoria ME",
      cnpj: "12.345.678/0001-90",
      mes: "Janeiro 2024",
      totalHoras: 120,
      valorHora: 150,
      valorTotal: 18000,
      status: "aprovado",
      dataAprovacao: "2024-02-02",
      dataPagamento: null,
      notaFiscal: "NF-001-2024.pdf",
      observacoes: "Horas aprovadas conforme cronograma.",
      metodoPagamento: null,
      comprovantePagamento: null,
    },
    {
      id: 2,
      prestador: "Maria Santos Tech LTDA",
      cnpj: "98.765.432/0001-10",
      mes: "Janeiro 2024",
      totalHoras: 115,
      valorHora: 180,
      valorTotal: 20700,
      status: "pago",
      dataAprovacao: "2024-01-30",
      dataPagamento: "2024-02-05",
      notaFiscal: "NF-002-2024.pdf",
      observacoes: "",
      metodoPagamento: "transferencia",
      comprovantePagamento: "COMP-002-2024.pdf",
    },
    {
      id: 3,
      prestador: "Carlos Lima Desenvolvimento",
      cnpj: "11.222.333/0001-44",
      mes: "Dezembro 2023",
      totalHoras: 98,
      valorHora: 200,
      valorTotal: 19600,
      status: "pago",
      dataAprovacao: "2024-01-05",
      dataPagamento: "2024-01-10",
      notaFiscal: "NF-003-2023.pdf",
      observacoes: "",
      metodoPagamento: "pix",
      comprovantePagamento: "COMP-003-2024.pdf",
    },
    {
      id: 4,
      prestador: "Ana Costa Sistemas EIRELI",
      cnpj: "55.666.777/0001-88",
      mes: "Janeiro 2024",
      totalHoras: 140,
      valorHora: 160,
      valorTotal: 22400,
      status: "aprovado",
      dataAprovacao: "2024-02-01",
      dataPagamento: null,
      notaFiscal: "NF-004-2024.pdf",
      observacoes: "Pagamento programado para 15/02",
      metodoPagamento: null,
      comprovantePagamento: null,
    },
  ]

  const totalAprovado = pagamentosPrestadores
    .filter((p) => p.status === "aprovado")
    .reduce((acc, p) => acc + p.valorTotal, 0)
  const totalPago = pagamentosPrestadores.filter((p) => p.status === "pago").reduce((acc, p) => acc + p.valorTotal, 0)
  const totalPendente = totalAprovado

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pago":
        return "bg-green-100 text-green-800 border-green-200"
      case "aprovado":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "pendente":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pago":
        return <CheckCircle className="h-4 w-4" />
      case "aprovado":
        return <Clock className="h-4 w-4" />
      case "pendente":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const handleSelectPayment = (id: number) => {
    setSelectedPayments((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }

  const handleSelectAll = () => {
    const aprovados = pagamentosPrestadores.filter((p) => p.status === "aprovado").map((p) => p.id)
    setSelectedPayments(selectedPayments.length === aprovados.length ? [] : aprovados)
  }

  const handleMarcarComoPago = () => {
    // Lógica para marcar pagamentos como pago
    alert(`${selectedPayments.length} pagamento(s) marcado(s) como pago!`)
    setSelectedPayments([])
  }

  const filteredPayments = pagamentosPrestadores.filter((payment) => {
    const matchesStatus = filterStatus === "todos" || payment.status === filterStatus
    const matchesSearch =
      payment.prestador.toLowerCase().includes(searchTerm.toLowerCase()) || payment.cnpj.includes(searchTerm)
    return matchesStatus && matchesSearch
  })

  // Se for prestador, mostrar apenas seus próprios pagamentos
  const isContractor = user?.role === "contractor"
  const userPayments = isContractor
    ? pagamentosPrestadores.filter((p) => p.prestador.includes("João Silva")) // Mock - em produção filtrar pelo ID do usuário
    : filteredPayments

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {isContractor ? "Meus Pagamentos" : "Pagamentos de Prestadores"}
            </h1>
            <p className="text-muted-foreground">
              {isContractor
                ? "Acompanhe o status dos seus pagamentos"
                : "Gerencie pagamentos de prestadores de serviço"}
            </p>
          </div>
          {!isContractor && (
            <div className="flex gap-3">
              <Button
                onClick={handleMarcarComoPago}
                disabled={selectedPayments.length === 0}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Marcar como Pago ({selectedPayments.length})
              </Button>
            </div>
          )}
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pendente de Pagamento</p>
                  <p className="text-2xl font-bold text-yellow-600">R$ {totalPendente.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pago este Mês</p>
                  <p className="text-2xl font-bold text-green-600">R$ {totalPago.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Geral</p>
                  <p className="text-2xl font-bold text-blue-600">R$ {(totalPago + totalPendente).toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtros */}
        {!isContractor && (
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-4 items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por prestador ou CNPJ..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="aprovado">Aprovado</SelectItem>
                    <SelectItem value="pago">Pago</SelectItem>
                  </SelectContent>
                </Select>
                {selectedPayments.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={
                        selectedPayments.length === pagamentosPrestadores.filter((p) => p.status === "aprovado").length
                      }
                      onCheckedChange={handleSelectAll}
                    />
                    <Label className="text-sm">Selecionar todos aprovados</Label>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Lista de Pagamentos */}
        <Card>
          <CardHeader>
            <CardTitle>{isContractor ? "Histórico de Pagamentos" : "Pagamentos de Prestadores"}</CardTitle>
            <CardDescription>
              {isContractor
                ? "Visualize o status e histórico dos seus pagamentos"
                : "Gerencie e processe pagamentos de prestadores de serviço"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userPayments.map((pagamento) => (
                <div
                  key={pagamento.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {!isContractor && pagamento.status === "aprovado" && (
                      <Checkbox
                        checked={selectedPayments.includes(pagamento.id)}
                        onCheckedChange={() => handleSelectPayment(pagamento.id)}
                      />
                    )}
                    <div className="text-center">
                      <Calendar className="h-8 w-8 text-primary mx-auto mb-1" />
                      <div className="text-xs text-muted-foreground">{pagamento.mes.split(" ")[0].substring(0, 3)}</div>
                    </div>
                    <div>
                      <p className="font-medium">{pagamento.prestador}</p>
                      <p className="text-sm text-muted-foreground">
                        CNPJ: {pagamento.cnpj} • {pagamento.totalHoras}h × R$ {pagamento.valorHora}
                      </p>
                      {pagamento.dataPagamento && (
                        <p className="text-xs text-muted-foreground">
                          Pago em: {new Date(pagamento.dataPagamento).toLocaleDateString("pt-BR")}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-lg font-bold">R$ {pagamento.valorTotal.toLocaleString()}</p>
                      {pagamento.metodoPagamento && (
                        <p className="text-xs text-muted-foreground">
                          {pagamento.metodoPagamento === "pix" ? "PIX" : "Transferência"}
                        </p>
                      )}
                    </div>
                    <Badge className={getStatusColor(pagamento.status)}>
                      {getStatusIcon(pagamento.status)}
                      <span className="ml-1 capitalize">{pagamento.status === "pago" ? "Pago" : "Aprovado"}</span>
                    </Badge>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Detalhes do Pagamento - {pagamento.mes}</DialogTitle>
                          <DialogDescription>{pagamento.prestador}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-sm font-medium">CNPJ</Label>
                              <p>{pagamento.cnpj}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Período</Label>
                              <p>{pagamento.mes}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Total de Horas</Label>
                              <p>{pagamento.totalHoras}h</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Valor por Hora</Label>
                              <p>R$ {pagamento.valorHora}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Valor Total</Label>
                              <p className="text-lg font-bold">R$ {pagamento.valorTotal.toLocaleString()}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Status</Label>
                              <Badge className={getStatusColor(pagamento.status)}>
                                {getStatusIcon(pagamento.status)}
                                <span className="ml-1 capitalize">
                                  {pagamento.status === "pago" ? "Pago" : "Aprovado"}
                                </span>
                              </Badge>
                            </div>
                          </div>

                          {pagamento.notaFiscal && (
                            <div>
                              <Label className="text-sm font-medium">Nota Fiscal</Label>
                              <div className="flex items-center gap-2 mt-1">
                                <FileText className="h-4 w-4 text-red-500" />
                                <span className="text-sm">{pagamento.notaFiscal}</span>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          )}

                          {pagamento.comprovantePagamento && (
                            <div>
                              <Label className="text-sm font-medium">Comprovante de Pagamento</Label>
                              <div className="flex items-center gap-2 mt-1">
                                <FileText className="h-4 w-4 text-green-500" />
                                <span className="text-sm">{pagamento.comprovantePagamento}</span>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          )}

                          {pagamento.observacoes && (
                            <div>
                              <Label className="text-sm font-medium">Observações</Label>
                              <p className="text-sm text-muted-foreground mt-1">{pagamento.observacoes}</p>
                            </div>
                          )}

                          {!isContractor && pagamento.status === "aprovado" && (
                            <div className="pt-4 border-t">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="metodo-pagamento">Método de Pagamento</Label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Selecione" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="pix">PIX</SelectItem>
                                      <SelectItem value="transferencia">Transferência Bancária</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label htmlFor="data-pagamento">Data do Pagamento</Label>
                                  <Input type="date" />
                                </div>
                              </div>
                              <div className="mt-4">
                                <Label htmlFor="comprovante">Comprovante de Pagamento</Label>
                                <Input type="file" accept=".pdf,.jpg,.png" className="mt-1" />
                              </div>
                              <div className="flex justify-end gap-2 mt-4">
                                <Button variant="outline">Cancelar</Button>
                                <Button className="bg-green-600 hover:bg-green-700">
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Confirmar Pagamento
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Upload, FileText, Clock, CheckCircle, XCircle, Eye, Calendar, DollarSign } from "lucide-react"

export default function AprovacaoHorasPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [observacoes, setObservacoes] = useState("")

  // Mock data - em produção viria da API
  const solicitacoesAprovacao = [
    {
      id: 1,
      mes: "Janeiro 2024",
      totalHoras: 120,
      valorTotal: 18000,
      status: "aprovado",
      dataEnvio: "2024-01-31",
      dataAprovacao: "2024-02-02",
      aprovadoPor: "Maria Silva - Gerente",
      notaFiscal: "NF-001-2024.pdf",
      observacoes: "Aprovado conforme cronograma do projeto.",
    },
    {
      id: 2,
      mes: "Fevereiro 2024",
      totalHoras: 115,
      valorTotal: 17250,
      status: "pendente",
      dataEnvio: "2024-02-29",
      dataAprovacao: null,
      aprovadoPor: null,
      notaFiscal: "NF-002-2024.pdf",
      observacoes: "",
    },
    {
      id: 3,
      mes: "Março 2024",
      totalHoras: 98,
      valorTotal: 14700,
      status: "rejeitado",
      dataEnvio: "2024-03-31",
      dataAprovacao: "2024-04-01",
      aprovadoPor: "Carlos Lima - Coordenador",
      notaFiscal: "NF-003-2024.pdf",
      observacoes: "Necessário ajuste nas horas do projeto Mobile App. Favor reenviar com correções.",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "aprovado":
        return "bg-green-100 text-green-800 border-green-200"
      case "pendente":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "rejeitado":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "aprovado":
        return <CheckCircle className="h-4 w-4" />
      case "pendente":
        return <Clock className="h-4 w-4" />
      case "rejeitado":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type === "application/pdf") {
      setSelectedFile(file)
    } else {
      alert("Por favor, selecione apenas arquivos PDF.")
    }
  }

  const handleEnviarSolicitacao = () => {
    if (!selectedFile) {
      alert("Por favor, anexe a nota fiscal em PDF.")
      return
    }
    // Lógica para enviar solicitação
    alert("Solicitação enviada com sucesso!")
    setSelectedFile(null)
    setObservacoes("")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Aprovação de Horas</h1>
            <p className="text-muted-foreground">Envie suas horas para aprovação e acompanhe o status</p>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Aprovadas</p>
                  <p className="text-2xl font-bold text-green-600">
                    {solicitacoesAprovacao.filter((s) => s.status === "aprovado").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pendentes</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {solicitacoesAprovacao.filter((s) => s.status === "pendente").length}
                  </p>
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
                  <p className="text-sm text-muted-foreground">Valor Total</p>
                  <p className="text-2xl font-bold text-blue-600">
                    R$ {solicitacoesAprovacao.reduce((acc, s) => acc + s.valorTotal, 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="historico" className="space-y-4">
          <TabsList>
            <TabsTrigger value="historico">Histórico de Solicitações</TabsTrigger>
            <TabsTrigger value="nova">Nova Solicitação</TabsTrigger>
          </TabsList>

          <TabsContent value="historico" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Histórico de Aprovações</CardTitle>
                <CardDescription>Acompanhe o status de todas as suas solicitações de aprovação</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {solicitacoesAprovacao.map((solicitacao) => (
                    <div
                      key={solicitacao.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <Calendar className="h-8 w-8 text-primary mx-auto mb-1" />
                          <div className="text-xs text-muted-foreground">
                            {new Date(solicitacao.dataEnvio).toLocaleDateString("pt-BR", { month: "short" })}
                          </div>
                        </div>
                        <div>
                          <p className="font-medium">{solicitacao.mes}</p>
                          <p className="text-sm text-muted-foreground">
                            {solicitacao.totalHoras}h • R$ {solicitacao.valorTotal.toLocaleString()}
                          </p>
                          {solicitacao.aprovadoPor && (
                            <p className="text-xs text-muted-foreground">Aprovado por: {solicitacao.aprovadoPor}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(solicitacao.status)}>
                          {getStatusIcon(solicitacao.status)}
                          <span className="ml-1 capitalize">{solicitacao.status}</span>
                        </Badge>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Detalhes da Solicitação - {solicitacao.mes}</DialogTitle>
                              <DialogDescription>Informações completas da solicitação de aprovação</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-sm font-medium">Total de Horas</Label>
                                  <p className="text-lg font-semibold">{solicitacao.totalHoras}h</p>
                                </div>
                                <div>
                                  <Label className="text-sm font-medium">Valor Total</Label>
                                  <p className="text-lg font-semibold">R$ {solicitacao.valorTotal.toLocaleString()}</p>
                                </div>
                                <div>
                                  <Label className="text-sm font-medium">Data de Envio</Label>
                                  <p>{new Date(solicitacao.dataEnvio).toLocaleDateString("pt-BR")}</p>
                                </div>
                                <div>
                                  <Label className="text-sm font-medium">Status</Label>
                                  <Badge className={getStatusColor(solicitacao.status)}>
                                    {getStatusIcon(solicitacao.status)}
                                    <span className="ml-1 capitalize">{solicitacao.status}</span>
                                  </Badge>
                                </div>
                              </div>
                              {solicitacao.notaFiscal && (
                                <div>
                                  <Label className="text-sm font-medium">Nota Fiscal</Label>
                                  <div className="flex items-center gap-2 mt-1">
                                    <FileText className="h-4 w-4 text-red-500" />
                                    <span className="text-sm">{solicitacao.notaFiscal}</span>
                                    <Button variant="ghost" size="sm">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              )}
                              {solicitacao.observacoes && (
                                <div>
                                  <Label className="text-sm font-medium">Observações</Label>
                                  <p className="text-sm text-muted-foreground mt-1">{solicitacao.observacoes}</p>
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
          </TabsContent>

          <TabsContent value="nova" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Nova Solicitação de Aprovação</CardTitle>
                <CardDescription>Envie suas horas do mês atual para aprovação anexando a nota fiscal</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Resumo das Horas */}
                <div className="p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-3">Resumo das Horas - Março 2024</h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">118h</p>
                      <p className="text-sm text-muted-foreground">Total de Horas</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">R$ 17.700</p>
                      <p className="text-sm text-muted-foreground">Valor Total</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-600">22</p>
                      <p className="text-sm text-muted-foreground">Dias Trabalhados</p>
                    </div>
                  </div>
                </div>

                {/* Upload da Nota Fiscal */}
                <div className="space-y-3">
                  <Label htmlFor="nota-fiscal">Nota Fiscal (PDF) *</Label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    {selectedFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <FileText className="h-8 w-8 text-red-500" />
                        <div>
                          <p className="font-medium">{selectedFile.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedFile(null)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Remover
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Clique para selecionar ou arraste o arquivo PDF aqui
                        </p>
                        <Input
                          id="nota-fiscal"
                          type="file"
                          accept=".pdf"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                        <Button variant="outline" onClick={() => document.getElementById("nota-fiscal")?.click()}>
                          Selecionar Arquivo
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Observações */}
                <div className="space-y-3">
                  <Label htmlFor="observacoes">Observações (Opcional)</Label>
                  <Textarea
                    id="observacoes"
                    placeholder="Adicione observações sobre as horas trabalhadas..."
                    value={observacoes}
                    onChange={(e) => setObservacoes(e.target.value)}
                    rows={4}
                  />
                </div>

                {/* Botão de Envio */}
                <div className="flex justify-end">
                  <Button onClick={handleEnviarSolicitacao} className="bg-orange-500 hover:bg-orange-600">
                    <Upload className="h-4 w-4 mr-2" />
                    Enviar para Aprovação
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

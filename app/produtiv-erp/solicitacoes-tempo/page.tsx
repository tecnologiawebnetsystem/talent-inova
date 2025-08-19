"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Plus, Clock, AlertCircle, CheckCircle, XCircle, Calendar } from "lucide-react"

export default function SolicitacoesTempo() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    tipo: "",
    data: "",
    horaInicio: "",
    horaFim: "",
    motivo: "",
    justificativa: "",
  })

  const solicitacoes = [
    {
      id: "1",
      tipo: "Correção de Ponto",
      data: "2024-01-15",
      horaOriginal: "08:00 - 17:00",
      horaSolicitada: "08:30 - 17:30",
      motivo: "Trânsito",
      status: "Pendente",
      dataSolicitacao: "2024-01-16",
    },
    {
      id: "2",
      tipo: "Horas Extra",
      data: "2024-01-14",
      horaOriginal: "08:00 - 17:00",
      horaSolicitada: "08:00 - 19:00",
      motivo: "Projeto Urgente",
      status: "Aprovada",
      dataSolicitacao: "2024-01-15",
    },
    {
      id: "3",
      tipo: "Abono de Falta",
      data: "2024-01-12",
      horaOriginal: "Ausente",
      horaSolicitada: "Presente",
      motivo: "Consulta Médica",
      status: "Rejeitada",
      dataSolicitacao: "2024-01-13",
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui integraria com o sistema de chamados
    console.log("Solicitação enviada:", formData)
    setShowForm(false)
    setFormData({
      tipo: "",
      data: "",
      horaInicio: "",
      horaFim: "",
      motivo: "",
      justificativa: "",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pendente":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "Aprovada":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "Rejeitada":
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pendente":
        return "bg-yellow-100 text-yellow-800"
      case "Aprovada":
        return "bg-green-100 text-green-800"
      case "Rejeitada":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Solicitações de Tempo</h1>
            <p className="text-gray-600">Gerencie suas solicitações de alteração de tempo</p>
          </div>
          <Button onClick={() => setShowForm(true)} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Nova Solicitação
          </Button>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-sm text-gray-600">Pendentes</p>
                  <p className="text-2xl font-bold">1</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">Aprovadas</p>
                  <p className="text-2xl font-bold">1</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-500" />
                <div>
                  <p className="text-sm text-gray-600">Rejeitadas</p>
                  <p className="text-2xl font-bold">1</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">Este Mês</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Formulário de Nova Solicitação */}
        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle>Nova Solicitação de Tempo</CardTitle>
              <CardDescription>Preencha os dados para solicitar alteração no seu registro de tempo</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="tipo">Tipo de Solicitação</Label>
                    <Select value={formData.tipo} onValueChange={(value) => setFormData({ ...formData, tipo: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="correcao">Correção de Ponto</SelectItem>
                        <SelectItem value="horas-extra">Horas Extra</SelectItem>
                        <SelectItem value="abono">Abono de Falta</SelectItem>
                        <SelectItem value="banco-horas">Banco de Horas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="data">Data</Label>
                    <Input
                      id="data"
                      type="date"
                      value={formData.data}
                      onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="horaInicio">Hora Início</Label>
                    <Input
                      id="horaInicio"
                      type="time"
                      value={formData.horaInicio}
                      onChange={(e) => setFormData({ ...formData, horaInicio: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="horaFim">Hora Fim</Label>
                    <Input
                      id="horaFim"
                      type="time"
                      value={formData.horaFim}
                      onChange={(e) => setFormData({ ...formData, horaFim: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="motivo">Motivo</Label>
                  <Input
                    id="motivo"
                    placeholder="Ex: Consulta médica, trânsito, projeto urgente..."
                    value={formData.motivo}
                    onChange={(e) => setFormData({ ...formData, motivo: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="justificativa">Justificativa Detalhada</Label>
                  <Textarea
                    id="justificativa"
                    placeholder="Descreva detalhadamente o motivo da solicitação..."
                    value={formData.justificativa}
                    onChange={(e) => setFormData({ ...formData, justificativa: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    Enviar Solicitação
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Lista de Solicitações */}
        <Card>
          <CardHeader>
            <CardTitle>Histórico de Solicitações</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {solicitacoes.map((solicitacao) => (
                <div key={solicitacao.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{solicitacao.tipo}</h3>
                      <Badge className={getStatusColor(solicitacao.status)}>
                        {getStatusIcon(solicitacao.status)}
                        <span className="ml-1">{solicitacao.status}</span>
                      </Badge>
                    </div>
                    <span className="text-sm text-gray-500">
                      Solicitado em {new Date(solicitacao.dataSolicitacao).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Data:</p>
                      <p className="font-medium">{new Date(solicitacao.data).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Horário Original:</p>
                      <p className="font-medium">{solicitacao.horaOriginal}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Horário Solicitado:</p>
                      <p className="font-medium">{solicitacao.horaSolicitada}</p>
                    </div>
                  </div>
                  <div className="mt-2">
                    <p className="text-gray-600 text-sm">Motivo:</p>
                    <p className="text-sm">{solicitacao.motivo}</p>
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

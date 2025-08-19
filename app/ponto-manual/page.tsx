"use client"

import type React from "react"

import { useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Clock, CalendarIcon, AlertTriangle, CheckCircle, XCircle, FileText, Send } from "lucide-react"

export default function PontoManualPage() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [tipoSolicitacao, setTipoSolicitacao] = useState("")
  const [horario, setHorario] = useState("")
  const [justificativa, setJustificativa] = useState("")

  const solicitacoesPendentes = [
    {
      id: 1,
      data: "2024-11-20",
      tipo: "Entrada",
      horarioSolicitado: "08:30",
      horarioOriginal: "09:15",
      motivo: "Trânsito intenso devido ao acidente na rodovia",
      status: "Pendente",
      dataEnvio: "2024-11-20",
    },
    {
      id: 2,
      data: "2024-11-18",
      tipo: "Saída",
      horarioSolicitado: "18:00",
      horarioOriginal: "17:45",
      motivo: "Consulta médica agendada",
      status: "Aprovado",
      dataEnvio: "2024-11-18",
    },
    {
      id: 3,
      data: "2024-11-15",
      tipo: "Entrada",
      horarioSolicitado: "08:00",
      horarioOriginal: "08:45",
      motivo: "Problema no transporte público",
      status: "Rejeitado",
      dataEnvio: "2024-11-15",
      observacao: "Necessário comprovante do atraso do transporte",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Aprovado":
        return "bg-green-100 text-green-800"
      case "Rejeitado":
        return "bg-red-100 text-red-800"
      case "Pendente":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Aprovado":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Rejeitado":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "Pendente":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui seria enviada a solicitação
    console.log("Solicitação enviada:", {
      data: selectedDate,
      tipo: tipoSolicitacao,
      horario,
      justificativa,
    })
    // Reset form
    setSelectedDate(undefined)
    setTipoSolicitacao("")
    setHorario("")
    setJustificativa("")
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Ponto Manual</h1>
          <p className="text-gray-600 mt-1">Solicite correções no seu registro de ponto</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Formulário de Nova Solicitação */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                Nova Solicitação
              </CardTitle>
              <CardDescription>Solicite correção de horário de entrada ou saída</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="data">Data</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP", { locale: ptBR }) : "Selecione a data"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <Label htmlFor="tipo">Tipo de Correção</Label>
                  <Select value={tipoSolicitacao} onValueChange={setTipoSolicitacao}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entrada">Correção de Entrada</SelectItem>
                      <SelectItem value="saida">Correção de Saída</SelectItem>
                      <SelectItem value="intervalo">Correção de Intervalo</SelectItem>
                      <SelectItem value="falta">Abono de Falta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="horario">Horário Correto</Label>
                  <Input
                    id="horario"
                    type="time"
                    value={horario}
                    onChange={(e) => setHorario(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="justificativa">Justificativa</Label>
                  <Textarea
                    id="justificativa"
                    placeholder="Descreva o motivo da correção..."
                    value={justificativa}
                    onChange={(e) => setJustificativa(e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar Solicitação
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Estatísticas */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <div>
                      <div className="text-2xl font-bold">2</div>
                      <div className="text-sm text-gray-600">Pendentes</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <div>
                      <div className="text-2xl font-bold">8</div>
                      <div className="text-sm text-gray-600">Aprovadas</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Dicas Importantes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <strong>Documentação:</strong> Anexe comprovantes quando possível
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <strong>Prazo:</strong> Solicitações devem ser feitas em até 5 dias úteis
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <strong>Justificativa:</strong> Seja claro e detalhado na explicação
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Histórico de Solicitações */}
        <Card>
          <CardHeader>
            <CardTitle>Histórico de Solicitações</CardTitle>
            <CardDescription>Acompanhe o status das suas solicitações de correção</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {solicitacoesPendentes.map((solicitacao) => (
                <div key={solicitacao.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(solicitacao.status)}
                      <span className="font-medium">
                        {solicitacao.tipo} - {format(new Date(solicitacao.data), "dd/MM/yyyy")}
                      </span>
                    </div>
                    <Badge className={getStatusColor(solicitacao.status)}>{solicitacao.status}</Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-gray-500">Horário Original:</span>
                      <div className="font-medium">{solicitacao.horarioOriginal}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Horário Solicitado:</span>
                      <div className="font-medium">{solicitacao.horarioSolicitado}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Data do Envio:</span>
                      <div className="font-medium">{format(new Date(solicitacao.dataEnvio), "dd/MM/yyyy")}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Status:</span>
                      <div className="font-medium">{solicitacao.status}</div>
                    </div>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-500">Motivo:</span>
                    <p className="mt-1">{solicitacao.motivo}</p>
                  </div>

                  {solicitacao.observacao && (
                    <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm">
                      <span className="text-red-700 font-medium">Observação:</span>
                      <p className="text-red-600 mt-1">{solicitacao.observacao}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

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
import {
  FileText,
  CalendarIcon,
  Upload,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Send,
  Paperclip,
} from "lucide-react"

export default function JustificativasPontoPage() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [tipoJustificativa, setTipoJustificativa] = useState("")
  const [descricao, setDescricao] = useState("")
  const [arquivo, setArquivo] = useState<File | null>(null)

  const justificativas = [
    {
      id: 1,
      data: "2024-11-20",
      tipo: "Atraso",
      motivo: "Consulta médica de emergência",
      descricao: "Precisei levar minha filha ao pronto-socorro devido a febre alta. Anexo atestado médico.",
      status: "Aprovado",
      dataEnvio: "2024-11-20",
      anexo: "atestado-medico.pdf",
      observacaoGestor: "Justificativa aceita. Melhoras para sua filha.",
    },
    {
      id: 2,
      data: "2024-11-18",
      tipo: "Saída Antecipada",
      motivo: "Problema familiar",
      descricao: "Emergência familiar - precisei buscar minha mãe no hospital após cirurgia.",
      status: "Pendente",
      dataEnvio: "2024-11-18",
      anexo: null,
      observacaoGestor: null,
    },
    {
      id: 3,
      data: "2024-11-15",
      tipo: "Falta",
      motivo: "Atestado médico",
      descricao: "Gripe forte com febre. Permaneci em repouso conforme orientação médica.",
      status: "Aprovado",
      dataEnvio: "2024-11-15",
      anexo: "atestado-15-11.pdf",
      observacaoGestor: "Atestado válido. Falta abonada.",
    },
    {
      id: 4,
      data: "2024-11-10",
      tipo: "Atraso",
      motivo: "Transporte público",
      descricao: "Atraso no ônibus devido a acidente na via principal.",
      status: "Rejeitado",
      dataEnvio: "2024-11-10",
      anexo: null,
      observacaoGestor: "Necessário comprovante do atraso do transporte público.",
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setArquivo(e.target.files[0])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui seria enviada a justificativa
    console.log("Justificativa enviada:", {
      data: selectedDate,
      tipo: tipoJustificativa,
      descricao,
      arquivo: arquivo?.name,
    })
    // Reset form
    setSelectedDate(undefined)
    setTipoJustificativa("")
    setDescricao("")
    setArquivo(null)
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Justificativas de Ponto</h1>
          <p className="text-gray-600 mt-1">Envie justificativas para atrasos, faltas e saídas antecipadas</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Formulário de Nova Justificativa */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Nova Justificativa
              </CardTitle>
              <CardDescription>Envie uma justificativa para irregularidades no ponto</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="data">Data da Ocorrência</Label>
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
                  <Label htmlFor="tipo">Tipo de Justificativa</Label>
                  <Select value={tipoJustificativa} onValueChange={setTipoJustificativa}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="atraso">Atraso</SelectItem>
                      <SelectItem value="falta">Falta</SelectItem>
                      <SelectItem value="saida-antecipada">Saída Antecipada</SelectItem>
                      <SelectItem value="ausencia-intervalo">Ausência no Intervalo</SelectItem>
                      <SelectItem value="esquecimento-ponto">Esquecimento do Ponto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="descricao">Descrição Detalhada</Label>
                  <Textarea
                    id="descricao"
                    placeholder="Descreva detalhadamente o motivo da irregularidade..."
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="arquivo">Anexar Comprovante (opcional)</Label>
                  <div className="mt-1">
                    <Input
                      id="arquivo"
                      type="file"
                      onChange={handleFileChange}
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                      className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    {arquivo && (
                      <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                        <Paperclip className="h-4 w-4" />
                        {arquivo.name}
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Formatos aceitos: PDF, JPG, PNG, DOC, DOCX (máx. 5MB)</p>
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar Justificativa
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
                      <div className="text-2xl font-bold">1</div>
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
                      <div className="text-2xl font-bold">2</div>
                      <div className="text-sm text-gray-600">Aprovadas</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Dicas para Justificativas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <strong>Seja específico:</strong> Detalhe o motivo e as circunstâncias
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Upload className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <strong>Anexe comprovantes:</strong> Atestados, declarações, fotos
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <strong>Prazo:</strong> Envie em até 48 horas após a ocorrência
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <strong>Honestidade:</strong> Informações falsas podem gerar advertência
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Histórico de Justificativas */}
        <Card>
          <CardHeader>
            <CardTitle>Histórico de Justificativas</CardTitle>
            <CardDescription>Acompanhe o status das suas justificativas enviadas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {justificativas.map((justificativa) => (
                <div key={justificativa.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(justificativa.status)}
                      <span className="font-medium">
                        {justificativa.tipo} - {format(new Date(justificativa.data), "dd/MM/yyyy")}
                      </span>
                    </div>
                    <Badge className={getStatusColor(justificativa.status)}>{justificativa.status}</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-gray-500">Motivo:</span>
                      <div className="font-medium">{justificativa.motivo}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Data do Envio:</span>
                      <div className="font-medium">{format(new Date(justificativa.dataEnvio), "dd/MM/yyyy")}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Anexo:</span>
                      <div className="font-medium">
                        {justificativa.anexo ? (
                          <span className="text-blue-600 flex items-center gap-1">
                            <Paperclip className="h-3 w-3" />
                            {justificativa.anexo}
                          </span>
                        ) : (
                          "Nenhum"
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-sm mb-3">
                    <span className="text-gray-500">Descrição:</span>
                    <p className="mt-1">{justificativa.descricao}</p>
                  </div>

                  {justificativa.observacaoGestor && (
                    <div
                      className={`mt-2 p-2 border rounded text-sm ${
                        justificativa.status === "Aprovado"
                          ? "bg-green-50 border-green-200"
                          : "bg-red-50 border-red-200"
                      }`}
                    >
                      <span
                        className={`font-medium ${
                          justificativa.status === "Aprovado" ? "text-green-700" : "text-red-700"
                        }`}
                      >
                        Observação do Gestor:
                      </span>
                      <p className={`mt-1 ${justificativa.status === "Aprovado" ? "text-green-600" : "text-red-600"}`}>
                        {justificativa.observacaoGestor}
                      </p>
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

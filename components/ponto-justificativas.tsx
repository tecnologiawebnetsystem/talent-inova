"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { FileText, Plus, Clock, CheckCircle, XCircle } from "lucide-react"

const justificativas = [
  {
    id: "1",
    data: "2024-01-12",
    tipo: "atraso",
    motivo: "Trânsito intenso devido a acidente na rodovia",
    status: "aprovada",
    aprovadoPor: "Maria Silva",
    dataAprovacao: "2024-01-13",
  },
  {
    id: "2",
    data: "2024-01-10",
    tipo: "falta",
    motivo: "Consulta médica de emergência",
    status: "pendente",
    anexos: ["atestado-medico.pdf"],
  },
  {
    id: "3",
    data: "2024-01-08",
    tipo: "saida_antecipada",
    motivo: "Compromisso familiar inadiável",
    status: "rejeitada",
    rejeitadoPor: "João Santos",
    motivoRejeicao: "Não apresentou documentação comprobatória",
  },
]

export function PontoJustificativas() {
  const [showForm, setShowForm] = useState(false)
  const [novaJustificativa, setNovaJustificativa] = useState("")

  const getStatusBadge = (status: string) => {
    const badges = {
      aprovada: { label: "Aprovada", variant: "default" as const, icon: CheckCircle },
      pendente: { label: "Pendente", variant: "secondary" as const, icon: Clock },
      rejeitada: { label: "Rejeitada", variant: "destructive" as const, icon: XCircle },
    }
    return badges[status as keyof typeof badges] || badges.pendente
  }

  const getTipoLabel = (tipo: string) => {
    const labels = {
      atraso: "Atraso",
      falta: "Falta",
      saida_antecipada: "Saída Antecipada",
      horas_extras: "Horas Extras",
    }
    return labels[tipo as keyof typeof labels] || tipo
  }

  const handleSubmit = () => {
    // Simulate API call
    console.log("Nova justificativa:", novaJustificativa)
    setNovaJustificativa("")
    setShowForm(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Justificativas
          </div>
          <Button size="sm" onClick={() => setShowForm(!showForm)} variant={showForm ? "outline" : "default"}>
            <Plus className="h-4 w-4 mr-2" />
            Nova Justificativa
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {showForm && (
          <div className="mb-6 p-4 border rounded-lg bg-muted/50">
            <div className="space-y-4">
              <div>
                <Label htmlFor="justificativa">Motivo da Justificativa</Label>
                <Textarea
                  id="justificativa"
                  placeholder="Descreva o motivo da sua justificativa..."
                  value={novaJustificativa}
                  onChange={(e) => setNovaJustificativa(e.target.value)}
                  className="mt-2"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSubmit} disabled={!novaJustificativa.trim()}>
                  Enviar Justificativa
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          </div>
        )}

        <ScrollArea className="h-80">
          <div className="space-y-4">
            {justificativas.map((justificativa) => {
              const statusInfo = getStatusBadge(justificativa.status)
              const StatusIcon = statusInfo.icon

              return (
                <div key={justificativa.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-medium">{new Date(justificativa.data).toLocaleDateString("pt-BR")}</div>
                      <div className="text-sm text-muted-foreground">{getTipoLabel(justificativa.tipo)}</div>
                    </div>
                    <Badge variant={statusInfo.variant} className="flex items-center gap-1">
                      <StatusIcon className="h-3 w-3" />
                      {statusInfo.label}
                    </Badge>
                  </div>

                  <p className="text-sm mb-3">{justificativa.motivo}</p>

                  {justificativa.status === "aprovada" && (
                    <div className="text-xs text-green-600 bg-green-50 p-2 rounded">
                      Aprovada por {justificativa.aprovadoPor} em{" "}
                      {new Date(justificativa.dataAprovacao!).toLocaleDateString("pt-BR")}
                    </div>
                  )}

                  {justificativa.status === "rejeitada" && (
                    <div className="text-xs text-red-600 bg-red-50 p-2 rounded">
                      <div className="font-medium">Rejeitada por {justificativa.rejeitadoPor}</div>
                      <div>{justificativa.motivoRejeicao}</div>
                    </div>
                  )}

                  {justificativa.anexos && (
                    <div className="mt-2">
                      <div className="text-xs text-muted-foreground mb-1">Anexos:</div>
                      {justificativa.anexos.map((anexo, index) => (
                        <Badge key={index} variant="outline" className="text-xs mr-1">
                          {anexo}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

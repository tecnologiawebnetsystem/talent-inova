"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { History, Clock, MapPin } from "lucide-react"

const historico = [
  {
    id: "1",
    data: "2024-01-15",
    registros: [
      { tipo: "entrada", horario: "08:00", localizacao: "Escritório Central" },
      { tipo: "pausa", horario: "12:00", localizacao: "Escritório Central" },
      { tipo: "retorno", horario: "13:00", localizacao: "Escritório Central" },
      { tipo: "saida", horario: "17:30", localizacao: "Escritório Central" },
    ],
    totalHoras: "8h 30min",
    status: "completo",
  },
  {
    id: "2",
    data: "2024-01-14",
    registros: [
      { tipo: "entrada", horario: "08:15", localizacao: "Escritório Central" },
      { tipo: "pausa", horario: "12:00", localizacao: "Escritório Central" },
      { tipo: "retorno", horario: "13:00", localizacao: "Escritório Central" },
      { tipo: "saida", horario: "18:00", localizacao: "Escritório Central" },
    ],
    totalHoras: "8h 45min",
    status: "atraso",
  },
  {
    id: "3",
    data: "2024-01-13",
    registros: [
      { tipo: "entrada", horario: "07:45", localizacao: "Escritório Central" },
      { tipo: "pausa", horario: "12:00", localizacao: "Escritório Central" },
      { tipo: "retorno", horario: "13:00", localizacao: "Escritório Central" },
      { tipo: "saida", horario: "17:00", localizacao: "Escritório Central" },
    ],
    totalHoras: "8h 15min",
    status: "completo",
  },
]

const getTipoColor = (tipo: string) => {
  const colors = {
    entrada: "text-green-600 bg-green-100",
    saida: "text-red-600 bg-red-100",
    pausa: "text-orange-600 bg-orange-100",
    retorno: "text-blue-600 bg-blue-100",
  }
  return colors[tipo as keyof typeof colors] || "text-gray-600 bg-gray-100"
}

const getStatusBadge = (status: string) => {
  const badges = {
    completo: { label: "Completo", variant: "default" as const },
    atraso: { label: "Atraso", variant: "destructive" as const },
    falta: { label: "Falta", variant: "secondary" as const },
  }
  return badges[status as keyof typeof badges] || badges.completo
}

export function PontoHistorico() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          Histórico de Registros
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          <div className="space-y-4">
            {historico.map((dia) => (
              <div key={dia.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <div className="font-medium">
                    {new Date(dia.data).toLocaleDateString("pt-BR", {
                      weekday: "long",
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusBadge(dia.status).variant}>{getStatusBadge(dia.status).label}</Badge>
                    <span className="text-sm font-medium">{dia.totalHoras}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {dia.registros.map((registro, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <Badge className={`text-xs ${getTipoColor(registro.tipo)}`}>{registro.tipo}</Badge>
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span>{registro.horario}</span>
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground truncate">{registro.localizacao}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

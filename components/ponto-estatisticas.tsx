"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Clock, Calendar, TrendingUp, AlertTriangle } from "lucide-react"

const estatisticas = {
  horasTrabalhadasMes: 168,
  horasEsperadasMes: 176,
  diasPresentes: 22,
  diasTotais: 24,
  horasExtras: 8,
  atrasos: 2,
  faltas: 0,
  horasHoje: 7.5,
  metaHorasDiarias: 8,
}

export function PontoEstatisticas() {
  const percentualHorasMes = (estatisticas.horasTrabalhadasMes / estatisticas.horasEsperadasMes) * 100
  const percentualPresenca = (estatisticas.diasPresentes / estatisticas.diasTotais) * 100
  const percentualHorasHoje = (estatisticas.horasHoje / estatisticas.metaHorasDiarias) * 100

  return (
    <div className="space-y-6">
      {/* Monthly Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Resumo Mensal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{estatisticas.horasTrabalhadasMes}h</div>
              <div className="text-sm text-muted-foreground">Horas Trabalhadas</div>
              <Progress value={percentualHorasMes} className="mt-2" />
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{estatisticas.diasPresentes}</div>
              <div className="text-sm text-muted-foreground">Dias Presentes</div>
              <Progress value={percentualPresenca} className="mt-2" />
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{estatisticas.horasExtras}h</div>
              <div className="text-sm text-muted-foreground">Horas Extras</div>
              <Badge variant="secondary" className="mt-2">
                +{estatisticas.horasExtras}h
              </Badge>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{estatisticas.atrasos}</div>
              <div className="text-sm text-muted-foreground">Atrasos</div>
              {estatisticas.atrasos > 0 && (
                <Badge variant="destructive" className="mt-2">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  {estatisticas.atrasos}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Progresso de Hoje
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Horas trabalhadas hoje</span>
              <span className="text-lg font-bold">
                {estatisticas.horasHoje}h / {estatisticas.metaHorasDiarias}h
              </span>
            </div>
            <Progress value={percentualHorasHoje} className="h-3" />

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">08:00</div>
                <div className="text-xs text-muted-foreground">Entrada</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-orange-600">12:00</div>
                <div className="text-xs text-muted-foreground">Pausa</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">13:00</div>
                <div className="text-xs text-muted-foreground">Retorno</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Indicators */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Indicadores
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <div className="text-sm font-medium text-green-800">Pontualidade</div>
                <div className="text-xs text-green-600">Excelente</div>
              </div>
              <div className="text-2xl font-bold text-green-600">95%</div>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <div className="text-sm font-medium text-blue-800">Assiduidade</div>
                <div className="text-xs text-blue-600">Muito Bom</div>
              </div>
              <div className="text-2xl font-bold text-blue-600">98%</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

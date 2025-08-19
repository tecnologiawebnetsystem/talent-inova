"use client"

import { useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format, startOfMonth, endOfMonth } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Clock, CalendarIcon, Download, Filter, TrendingUp, AlertCircle, CheckCircle, BarChart3 } from "lucide-react"

export default function MeuHistoricoPontoPage() {
  const [dateRange, setDateRange] = useState({
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date()),
  })
  const [filtroStatus, setFiltroStatus] = useState("todos")

  const registrosPonto = [
    {
      data: "2024-11-25",
      entrada: "08:00",
      saidaAlmoco: "12:00",
      voltaAlmoco: "13:00",
      saida: "18:00",
      horasTrabalhadas: "8h00",
      horasExtras: "0h00",
      status: "Completo",
      observacoes: "",
    },
    {
      data: "2024-11-24",
      entrada: "08:15",
      saidaAlmoco: "12:00",
      voltaAlmoco: "13:00",
      saida: "18:15",
      horasTrabalhadas: "8h00",
      horasExtras: "0h00",
      status: "Completo",
      observacoes: "Atraso justificado - trânsito",
    },
    {
      data: "2024-11-23",
      entrada: "08:00",
      saidaAlmoco: "12:00",
      voltaAlmoco: "13:00",
      saida: "19:30",
      horasTrabalhadas: "9h30",
      horasExtras: "1h30",
      status: "Com Extras",
      observacoes: "Projeto urgente",
    },
    {
      data: "2024-11-22",
      entrada: "08:00",
      saidaAlmoco: "12:00",
      voltaAlmoco: "13:00",
      saida: "17:00",
      horasTrabalhadas: "7h00",
      horasExtras: "0h00",
      status: "Incompleto",
      observacoes: "Saída antecipada - consulta médica",
    },
    {
      data: "2024-11-21",
      entrada: "-",
      saidaAlmoco: "-",
      voltaAlmoco: "-",
      saida: "-",
      horasTrabalhadas: "0h00",
      horasExtras: "0h00",
      status: "Falta",
      observacoes: "Atestado médico",
    },
  ]

  const estatisticas = {
    horasTrabalhadas: "168h30",
    horasExtras: "12h45",
    diasTrabalhados: 22,
    faltas: 1,
    atrasos: 3,
    saidasAntecipadas: 2,
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completo":
        return "bg-green-100 text-green-800"
      case "Com Extras":
        return "bg-blue-100 text-blue-800"
      case "Incompleto":
        return "bg-yellow-100 text-yellow-800"
      case "Falta":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completo":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Com Extras":
        return <TrendingUp className="h-4 w-4 text-blue-600" />
      case "Incompleto":
      case "Falta":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const exportarRelatorio = () => {
    // Aqui seria implementada a exportação
    console.log("Exportando relatório...")
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Meu Histórico de Ponto</h1>
            <p className="text-gray-600 mt-1">Acompanhe seus registros de ponto e estatísticas</p>
          </div>
          <Button onClick={exportarRelatorio} className="bg-blue-600 hover:bg-blue-700">
            <Download className="h-4 w-4 mr-2" />
            Exportar Relatório
          </Button>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-600" />
                <div>
                  <div className="text-lg font-bold">{estatisticas.horasTrabalhadas}</div>
                  <div className="text-xs text-gray-600">Horas Trabalhadas</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <div>
                  <div className="text-lg font-bold">{estatisticas.horasExtras}</div>
                  <div className="text-xs text-gray-600">Horas Extras</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <div>
                  <div className="text-lg font-bold">{estatisticas.diasTrabalhados}</div>
                  <div className="text-xs text-gray-600">Dias Trabalhados</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <div>
                  <div className="text-lg font-bold">{estatisticas.faltas}</div>
                  <div className="text-xs text-gray-600">Faltas</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-yellow-600" />
                <div>
                  <div className="text-lg font-bold">{estatisticas.atrasos}</div>
                  <div className="text-xs text-gray-600">Atrasos</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-orange-600" />
                <div>
                  <div className="text-lg font-bold">{estatisticas.saidasAntecipadas}</div>
                  <div className="text-xs text-gray-600">Saídas Antecipadas</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtros */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-blue-600" />
              Filtros
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>Data Inicial</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange.from ? format(dateRange.from, "PPP", { locale: ptBR }) : "Selecione"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={dateRange.from}
                      onSelect={(date) => setDateRange({ ...dateRange, from: date || new Date() })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label>Data Final</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange.to ? format(dateRange.to, "PPP", { locale: ptBR }) : "Selecione"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={dateRange.to}
                      onSelect={(date) => setDateRange({ ...dateRange, to: date || new Date() })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label>Status</Label>
                <Select value={filtroStatus} onValueChange={setFiltroStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="completo">Completo</SelectItem>
                    <SelectItem value="com-extras">Com Extras</SelectItem>
                    <SelectItem value="incompleto">Incompleto</SelectItem>
                    <SelectItem value="falta">Falta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Histórico */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Registros de Ponto
            </CardTitle>
            <CardDescription>Histórico detalhado dos seus registros</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {registrosPonto.map((registro, index) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(registro.status)}
                      <span className="font-medium">
                        {format(new Date(registro.data), "EEEE, dd/MM/yyyy", { locale: ptBR })}
                      </span>
                    </div>
                    <Badge className={getStatusColor(registro.status)}>{registro.status}</Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-gray-500">Entrada:</span>
                      <div className="font-medium">{registro.entrada}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Saída Almoço:</span>
                      <div className="font-medium">{registro.saidaAlmoco}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Volta Almoço:</span>
                      <div className="font-medium">{registro.voltaAlmoco}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Saída:</span>
                      <div className="font-medium">{registro.saida}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Horas Trabalhadas:</span>
                      <div className="font-medium">{registro.horasTrabalhadas}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Horas Extras:</span>
                      <div className="font-medium text-blue-600">{registro.horasExtras}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Status:</span>
                      <div className="font-medium">{registro.status}</div>
                    </div>
                  </div>

                  {registro.observacoes && (
                    <div className="text-sm">
                      <span className="text-gray-500">Observações:</span>
                      <p className="mt-1 text-gray-700">{registro.observacoes}</p>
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

"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Clock, CheckCircle, AlertCircle, Send, Eye, BarChart3, Timer } from "lucide-react"

export default function ControleHorasPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

  // Mock data - em produção viria da API
  const horasTrabalhadasMes = [
    { dia: 1, horas: 8, projeto: "Sistema ERP", status: "aprovado" },
    { dia: 2, horas: 7.5, projeto: "Dashboard Analytics", status: "aprovado" },
    { dia: 3, horas: 8, projeto: "Sistema ERP", status: "aprovado" },
    { dia: 4, horas: 6, projeto: "Mobile App", status: "pendente" },
    { dia: 5, horas: 8, projeto: "Sistema ERP", status: "pendente" },
    { dia: 8, horas: 8, projeto: "Dashboard Analytics", status: "pendente" },
    { dia: 9, horas: 7, projeto: "Sistema ERP", status: "pendente" },
    { dia: 10, horas: 8, projeto: "Mobile App", status: "pendente" },
    { dia: 11, horas: 8, projeto: "Sistema ERP", status: "pendente" },
    { dia: 12, horas: 6.5, projeto: "Dashboard Analytics", status: "pendente" },
    { dia: 15, horas: 8, projeto: "Sistema ERP", status: "rascunho" },
    { dia: 16, horas: 7.5, projeto: "Mobile App", status: "rascunho" },
    { dia: 17, horas: 8, projeto: "Sistema ERP", status: "rascunho" },
    { dia: 18, horas: 8, projeto: "Dashboard Analytics", status: "rascunho" },
    { dia: 19, horas: 7, projeto: "Sistema ERP", status: "rascunho" },
  ]

  const totalHoras = horasTrabalhadasMes.reduce((acc, item) => acc + item.horas, 0)
  const diasTrabalhados = horasTrabalhadasMes.length
  const mediaHorasDia = totalHoras / diasTrabalhados
  const horasAprovadas = horasTrabalhadasMes
    .filter((h) => h.status === "aprovado")
    .reduce((acc, item) => acc + item.horas, 0)
  const horasPendentes = horasTrabalhadasMes
    .filter((h) => h.status === "pendente")
    .reduce((acc, item) => acc + item.horas, 0)
  const horasRascunho = horasTrabalhadasMes
    .filter((h) => h.status === "rascunho")
    .reduce((acc, item) => acc + item.horas, 0)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "aprovado":
        return "bg-green-100 text-green-800 border-green-200"
      case "pendente":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "rascunho":
        return "bg-gray-100 text-gray-800 border-gray-200"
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
      case "rascunho":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const handleEnviarAprovacao = () => {
    // Lógica para enviar horas para aprovação
    alert("Horas enviadas para aprovação!")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Controle de Horas</h1>
            <p className="text-muted-foreground">Gerencie suas horas trabalhadas e envie para aprovação</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Visualizar Relatório
            </Button>
            <Button onClick={handleEnviarAprovacao} className="bg-orange-500 hover:bg-orange-600">
              <Send className="h-4 w-4 mr-2" />
              Enviar para Aprovação
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Timer className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total de Horas</p>
                  <p className="text-2xl font-bold text-foreground">{totalHoras}h</p>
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
                  <p className="text-sm text-muted-foreground">Horas Aprovadas</p>
                  <p className="text-2xl font-bold text-green-600">{horasAprovadas}h</p>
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
                  <p className="text-sm text-muted-foreground">Horas Pendentes</p>
                  <p className="text-2xl font-bold text-yellow-600">{horasPendentes}h</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Média/Dia</p>
                  <p className="text-2xl font-bold text-orange-600">{mediaHorasDia.toFixed(1)}h</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Progresso do Mês</h3>
                <span className="text-sm text-muted-foreground">{diasTrabalhados} dias trabalhados</span>
              </div>
              <Progress value={(totalHoras / 160) * 100} className="h-2" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{totalHoras}h trabalhadas</span>
                <span>Meta: 160h</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="lista" className="space-y-4">
          <TabsList>
            <TabsTrigger value="lista">Lista de Horas</TabsTrigger>
            <TabsTrigger value="calendario">Calendário</TabsTrigger>
            <TabsTrigger value="projetos">Por Projeto</TabsTrigger>
          </TabsList>

          <TabsContent value="lista" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>
                  Horas Trabalhadas - {new Date().toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}
                </CardTitle>
                <CardDescription>Visualize todas as horas registradas no mês atual</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {horasTrabalhadasMes.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">{item.dia}</div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(selectedYear, selectedMonth, item.dia).toLocaleDateString("pt-BR", {
                              weekday: "short",
                            })}
                          </div>
                        </div>
                        <div>
                          <p className="font-medium">{item.projeto}</p>
                          <p className="text-sm text-muted-foreground">{item.horas}h trabalhadas</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(item.status)}>
                          {getStatusIcon(item.status)}
                          <span className="ml-1 capitalize">{item.status}</span>
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calendario" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Calendário de Horas</CardTitle>
                <CardDescription>Visualize suas horas trabalhadas em formato de calendário</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-6">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                  />
                  <div className="flex-1 space-y-4">
                    <h3 className="font-semibold">Detalhes do Dia Selecionado</h3>
                    {selectedDate && (
                      <div className="space-y-3">
                        {horasTrabalhadasMes
                          .filter((h) => h.dia === selectedDate.getDate())
                          .map((item, index) => (
                            <div key={index} className="p-4 border rounded-lg">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium">{item.projeto}</p>
                                  <p className="text-sm text-muted-foreground">{item.horas}h trabalhadas</p>
                                </div>
                                <Badge className={getStatusColor(item.status)}>
                                  {getStatusIcon(item.status)}
                                  <span className="ml-1 capitalize">{item.status}</span>
                                </Badge>
                              </div>
                            </div>
                          ))}
                        {horasTrabalhadasMes.filter((h) => h.dia === selectedDate.getDate()).length === 0 && (
                          <p className="text-muted-foreground">Nenhuma hora registrada para este dia.</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projetos" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Horas por Projeto</CardTitle>
                <CardDescription>Visualize a distribuição de horas por projeto</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["Sistema ERP", "Dashboard Analytics", "Mobile App"].map((projeto) => {
                    const horasProjeto = horasTrabalhadasMes
                      .filter((h) => h.projeto === projeto)
                      .reduce((acc, item) => acc + item.horas, 0)
                    const diasProjeto = horasTrabalhadasMes.filter((h) => h.projeto === projeto).length

                    return (
                      <div key={projeto} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{projeto}</h4>
                          <span className="text-sm text-muted-foreground">{horasProjeto}h total</span>
                        </div>
                        <Progress value={(horasProjeto / totalHoras) * 100} className="h-2 mb-2" />
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>{diasProjeto} dias</span>
                          <span>{((horasProjeto / totalHoras) * 100).toFixed(1)}% do total</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

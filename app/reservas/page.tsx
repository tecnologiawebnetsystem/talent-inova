"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  Building,
  Clock,
  Users,
  CalendarIcon,
  MapPin,
  Wifi,
  Monitor,
  Coffee,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

export default function ReservasPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedRoom, setSelectedRoom] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [participants, setParticipants] = useState("")
  const [purpose, setPurpose] = useState("")

  const salas = [
    {
      id: "sala-1",
      nome: "Sala de Reunião Alpha",
      capacidade: 8,
      recursos: ["Projetor", "Wi-Fi", "Ar Condicionado", "Quadro Branco"],
      localizacao: "2º Andar - Ala Norte",
      disponivel: true,
    },
    {
      id: "sala-2",
      nome: "Sala de Reunião Beta",
      capacidade: 12,
      recursos: ['TV 55"', "Wi-Fi", "Ar Condicionado", "Mesa de Videoconferência"],
      localizacao: "3º Andar - Ala Sul",
      disponivel: true,
    },
    {
      id: "sala-3",
      nome: "Auditório Principal",
      capacidade: 50,
      recursos: ["Projetor 4K", "Sistema de Som", "Microfones", "Ar Condicionado"],
      localizacao: "Térreo - Área Central",
      disponivel: false,
    },
    {
      id: "sala-4",
      nome: "Sala de Treinamento",
      capacidade: 20,
      recursos: ["Computadores", "Projetor", "Wi-Fi", "Ar Condicionado"],
      localizacao: "1º Andar - Ala Oeste",
      disponivel: true,
    },
  ]

  const horarios = [
    "08:00",
    "08:30",
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
  ]

  const reservas = [
    {
      id: 1,
      sala: "Sala de Reunião Alpha",
      data: "2024-01-30",
      horario: "14:00 - 15:30",
      participantes: 6,
      finalidade: "Reunião de Projeto",
      status: "confirmada",
      solicitante: "João Silva",
    },
    {
      id: 2,
      sala: "Auditório Principal",
      data: "2024-02-01",
      horario: "09:00 - 12:00",
      participantes: 35,
      finalidade: "Treinamento Anual",
      status: "pendente",
      solicitante: "Maria Santos",
    },
    {
      id: 3,
      sala: "Sala de Reunião Beta",
      data: "2024-01-29",
      horario: "10:00 - 11:00",
      participantes: 8,
      finalidade: "Reunião Semanal",
      status: "confirmada",
      solicitante: "Pedro Costa",
    },
  ]

  const fazerReserva = () => {
    if (!selectedRoom || !selectedTime || !participants || !purpose) {
      alert("Preencha todos os campos obrigatórios")
      return
    }

    alert("Reserva solicitada com sucesso! Aguarde confirmação.")
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmada":
        return "bg-green-100 text-green-800"
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "cancelada":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "confirmada":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pendente":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "cancelada":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getResourceIcon = (resource) => {
    switch (resource.toLowerCase()) {
      case "wi-fi":
        return <Wifi className="h-4 w-4" />
      case "projetor":
      case 'tv 55"':
      case "projetor 4k":
        return <Monitor className="h-4 w-4" />
      case "ar condicionado":
        return <Coffee className="h-4 w-4" />
      default:
        return <Building className="h-4 w-4" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reserva de Salas</h1>
            <p className="text-muted-foreground">Reserve salas de reunião, auditórios e espaços de trabalho</p>
          </div>
          <Badge className="bg-blue-100 text-blue-800 w-fit">
            <Building className="h-4 w-4 mr-2" />
            {salas.filter((s) => s.disponivel).length} Salas Disponíveis
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulário de Reserva */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5" />
                  Nova Reserva
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Sala *</label>
                    <Select value={selectedRoom} onValueChange={setSelectedRoom}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Selecione uma sala" />
                      </SelectTrigger>
                      <SelectContent>
                        {salas
                          .filter((sala) => sala.disponivel)
                          .map((sala) => (
                            <SelectItem key={sala.id} value={sala.id}>
                              {sala.nome} (até {sala.capacidade} pessoas)
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Horário *</label>
                    <Select value={selectedTime} onValueChange={setSelectedTime}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Selecione o horário" />
                      </SelectTrigger>
                      <SelectContent>
                        {horarios.map((horario) => (
                          <SelectItem key={horario} value={horario}>
                            {horario}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Participantes *</label>
                    <Input
                      type="number"
                      value={participants}
                      onChange={(e) => setParticipants(e.target.value)}
                      placeholder="Número de participantes"
                      className="mt-2"
                      min="1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Finalidade *</label>
                    <Input
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      placeholder="Ex: Reunião de projeto"
                      className="mt-2"
                    />
                  </div>
                </div>

                <Button onClick={fazerReserva} className="w-full">
                  <Building className="h-4 w-4 mr-2" />
                  Solicitar Reserva
                </Button>
              </CardContent>
            </Card>

            {/* Lista de Salas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {salas.map((sala) => (
                <Card key={sala.id} className={!sala.disponivel ? "opacity-60" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{sala.nome}</h4>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {sala.localizacao}
                        </p>
                      </div>
                      <Badge className={sala.disponivel ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                        {sala.disponivel ? "Disponível" : "Ocupada"}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Até {sala.capacidade} pessoas</span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-medium text-muted-foreground">Recursos:</p>
                      <div className="flex flex-wrap gap-1">
                        {sala.recursos.map((recurso, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            <span className="mr-1">{getResourceIcon(recurso)}</span>
                            {recurso}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {sala.disponivel && (
                      <Button size="sm" className="w-full mt-3" onClick={() => setSelectedRoom(sala.id)}>
                        Selecionar
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Calendário */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Calendário</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Estatísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Reservas hoje</span>
                  <Badge variant="secondary">8</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Taxa de ocupação</span>
                  <Badge className="bg-green-100 text-green-800">75%</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Salas disponíveis</span>
                  <Badge variant="secondary">{salas.filter((s) => s.disponivel).length}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Minhas Reservas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Minhas Reservas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reservas.map((reserva) => (
                <div key={reserva.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{reserva.sala}</h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>
                        📅 {new Date(reserva.data).toLocaleDateString("pt-BR")} - {reserva.horario}
                      </p>
                      <p>👥 {reserva.participantes} participantes</p>
                      <p>📝 {reserva.finalidade}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(reserva.status)}
                    <Badge className={getStatusColor(reserva.status)}>{reserva.status}</Badge>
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

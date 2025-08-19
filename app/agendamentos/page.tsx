"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  CalendarIcon,
  Clock,
  MapPin,
  Video,
  Star,
  CheckCircle,
  AlertCircle,
  XCircle,
  Plus,
  Search,
  Filter,
  Phone,
  MessageSquare,
  CreditCard,
  FileText,
} from "lucide-react"

export default function AgendamentosPage() {
  const [activeTab, setActiveTab] = useState("meus-agendamentos")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<any>(null)
  const [selectedProfessional, setSelectedProfessional] = useState<any>(null)

  // Sample data for bookings
  const myBookings = [
    {
      id: "1",
      service: "Consultoria Empresarial",
      professional: "Dr. Ana Silva",
      professionalAvatar: "/placeholder-avatar.jpg",
      date: "2024-01-16",
      time: "09:00",
      duration: "2h",
      type: "presencial",
      status: "confirmado",
      location: "Av. Paulista, 1000 - Sala 1205",
      price: 450,
      notes: "Trazer relatórios financeiros dos últimos 6 meses",
    },
    {
      id: "2",
      service: "Análise Financeira",
      professional: "Carlos Mendes",
      professionalAvatar: "/placeholder-avatar.jpg",
      date: "2024-01-18",
      time: "14:00",
      duration: "1h30",
      type: "online",
      status: "pendente",
      location: "Videoconferência",
      price: 320,
      notes: "Primeira consulta - análise geral",
    },
    {
      id: "3",
      service: "Workshop de Inovação",
      professional: "Maria Costa",
      professionalAvatar: "/placeholder-avatar.jpg",
      date: "2024-01-20",
      time: "10:00",
      duration: "4h",
      type: "presencial",
      status: "concluido",
      location: "Centro de Convenções",
      price: 1200,
      notes: "Workshop concluído com sucesso",
    },
  ]

  // Available services for booking
  const availableServices = [
    {
      id: "1",
      name: "Consultoria Empresarial",
      category: "Negócios",
      duration: "2h",
      price: 450,
      description: "Consultoria estratégica para crescimento empresarial",
      professionals: [
        {
          id: "1",
          name: "Dr. Ana Silva",
          avatar: "/placeholder-avatar.jpg",
          rating: 4.9,
          reviews: 127,
          specialties: ["Estratégia", "Crescimento", "Inovação"],
          nextAvailable: "2024-01-16 09:00",
        },
        {
          id: "2",
          name: "Roberto Santos",
          avatar: "/placeholder-avatar.jpg",
          rating: 4.7,
          reviews: 89,
          specialties: ["Operações", "Processos", "Eficiência"],
          nextAvailable: "2024-01-17 14:00",
        },
      ],
    },
    {
      id: "2",
      name: "Análise Financeira",
      category: "Finanças",
      duration: "1h30",
      price: 320,
      description: "Análise detalhada da situação financeira da empresa",
      professionals: [
        {
          id: "3",
          name: "Carlos Mendes",
          avatar: "/placeholder-avatar.jpg",
          rating: 4.8,
          reviews: 156,
          specialties: ["Finanças", "Investimentos", "Planejamento"],
          nextAvailable: "2024-01-16 10:00",
        },
      ],
    },
  ]

  // Available time slots for selected date
  const availableTimeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmado":
        return "bg-green-100 text-green-800"
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "cancelado":
        return "bg-red-100 text-red-800"
      case "concluido":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmado":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pendente":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "cancelado":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "concluido":
        return <CheckCircle className="h-4 w-4 text-blue-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Sistema de Agendamentos</h1>
            <p className="text-muted-foreground">Gerencie seus agendamentos e agende novos serviços</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
            <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Agendamento
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Agendar Novo Serviço</DialogTitle>
                  <DialogDescription>Escolha o serviço e profissional para seu agendamento</DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Service Selection */}
                  {!selectedService && (
                    <div>
                      <h3 className="font-medium mb-4">Escolha o Serviço</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {availableServices.map((service) => (
                          <Card
                            key={service.id}
                            className="cursor-pointer hover:shadow-md transition-shadow"
                            onClick={() => setSelectedService(service)}
                          >
                            <CardContent className="p-4">
                              <div className="space-y-2">
                                <div className="flex justify-between items-start">
                                  <h4 className="font-medium">{service.name}</h4>
                                  <Badge variant="outline">{service.category}</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">{service.description}</p>
                                <div className="flex justify-between items-center text-sm">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {service.duration}
                                  </span>
                                  <span className="font-medium text-green-600">R$ {service.price}</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Professional Selection */}
                  {selectedService && !selectedProfessional && (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium">Escolha o Profissional</h3>
                        <Button variant="outline" size="sm" onClick={() => setSelectedService(null)}>
                          Voltar
                        </Button>
                      </div>
                      <div className="space-y-4">
                        {selectedService.professionals.map((professional: any) => (
                          <Card
                            key={professional.id}
                            className="cursor-pointer hover:shadow-md transition-shadow"
                            onClick={() => setSelectedProfessional(professional)}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-center gap-4">
                                <Avatar className="w-16 h-16">
                                  <AvatarImage src={professional.avatar || "/placeholder.svg"} />
                                  <AvatarFallback>
                                    {professional.name
                                      .split(" ")
                                      .map((n: string) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                  <h4 className="font-medium">{professional.name}</h4>
                                  <div className="flex items-center gap-2 mt-1">
                                    <div className="flex items-center gap-1">
                                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                      <span className="text-sm">{professional.rating}</span>
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                      ({professional.reviews} avaliações)
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap gap-1 mt-2">
                                    {professional.specialties.map((specialty: string, index: number) => (
                                      <Badge key={index} variant="secondary" className="text-xs">
                                        {specialty}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm text-muted-foreground">Próximo disponível:</p>
                                  <p className="text-sm font-medium">
                                    {new Date(professional.nextAvailable).toLocaleString("pt-BR")}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Date and Time Selection */}
                  {selectedService && selectedProfessional && (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium">Escolha Data e Horário</h3>
                        <Button variant="outline" size="sm" onClick={() => setSelectedProfessional(null)}>
                          Voltar
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Calendar */}
                        <div>
                          <Label className="text-sm font-medium mb-2 block">Selecione a Data</Label>
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                            className="rounded-md border"
                          />
                        </div>

                        {/* Time Slots */}
                        <div>
                          <Label className="text-sm font-medium mb-2 block">Horários Disponíveis</Label>
                          <div className="grid grid-cols-3 gap-2 max-h-80 overflow-y-auto">
                            {availableTimeSlots.map((time) => (
                              <Button key={time} variant="outline" size="sm" className="text-sm bg-transparent">
                                {time}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Booking Details Form */}
                      <div className="space-y-4 mt-6">
                        <div>
                          <Label htmlFor="booking-type">Tipo de Atendimento</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o tipo" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="presencial">Presencial</SelectItem>
                              <SelectItem value="online">Online</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="notes">Observações (Opcional)</Label>
                          <Textarea
                            id="notes"
                            placeholder="Descreva brevemente o que gostaria de abordar na consulta..."
                            rows={3}
                          />
                        </div>

                        {/* Booking Summary */}
                        <Card className="bg-muted/50">
                          <CardContent className="p-4">
                            <h4 className="font-medium mb-3">Resumo do Agendamento</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Serviço:</span>
                                <span className="font-medium">{selectedService.name}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Profissional:</span>
                                <span className="font-medium">{selectedProfessional.name}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Data:</span>
                                <span className="font-medium">{selectedDate?.toLocaleDateString("pt-BR")}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Duração:</span>
                                <span className="font-medium">{selectedService.duration}</span>
                              </div>
                              <div className="flex justify-between border-t pt-2 mt-2">
                                <span className="font-medium">Total:</span>
                                <span className="font-bold text-green-600">R$ {selectedService.price}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  )}
                </div>

                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsBookingOpen(false)
                      setSelectedService(null)
                      setSelectedProfessional(null)
                    }}
                  >
                    Cancelar
                  </Button>
                  {selectedService && selectedProfessional && (
                    <Button
                      onClick={() => {
                        setIsBookingOpen(false)
                        setSelectedService(null)
                        setSelectedProfessional(null)
                      }}
                    >
                      Confirmar Agendamento
                    </Button>
                  )}
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <CalendarIcon className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Agendamentos Ativos</p>
                  <p className="text-2xl font-bold">
                    {myBookings.filter((b) => b.status === "confirmado" || b.status === "pendente").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Concluídos</p>
                  <p className="text-2xl font-bold">{myBookings.filter((b) => b.status === "concluido").length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pendentes</p>
                  <p className="text-2xl font-bold">{myBookings.filter((b) => b.status === "pendente").length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <CreditCard className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Valor Total</p>
                  <p className="text-2xl font-bold">
                    R$ {myBookings.reduce((sum, b) => sum + b.price, 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="meus-agendamentos">Meus Agendamentos</TabsTrigger>
            <TabsTrigger value="calendario">Calendário</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
          </TabsList>

          <TabsContent value="meus-agendamentos" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar agendamentos..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="confirmado">Confirmados</SelectItem>
                  <SelectItem value="pendente">Pendentes</SelectItem>
                  <SelectItem value="concluido">Concluídos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Bookings List */}
            <div className="space-y-4">
              {myBookings.map((booking) => (
                <Card key={booking.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={booking.professionalAvatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {booking.professional
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-medium text-lg">{booking.service}</h3>
                          <p className="text-muted-foreground">{booking.professional}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <CalendarIcon className="h-4 w-4" />
                              {new Date(booking.date).toLocaleDateString("pt-BR")}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {booking.time} ({booking.duration})
                            </div>
                            <div className="flex items-center gap-1">
                              {booking.type === "online" ? (
                                <Video className="h-4 w-4" />
                              ) : (
                                <MapPin className="h-4 w-4" />
                              )}
                              {booking.type === "online" ? "Online" : "Presencial"}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          {getStatusIcon(booking.status)}
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-lg font-bold text-green-600">R$ {booking.price}</p>
                      </div>
                    </div>

                    {booking.location && (
                      <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4" />
                          <span className="font-medium">Local:</span>
                          <span>{booking.location}</span>
                        </div>
                      </div>
                    )}

                    {booking.notes && (
                      <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm">
                          <span className="font-medium">Observações:</span> {booking.notes}
                        </p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      {booking.status === "confirmado" && (
                        <>
                          {booking.type === "online" && (
                            <Button size="sm">
                              <Video className="h-4 w-4 mr-2" />
                              Entrar na Reunião
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            <Phone className="h-4 w-4 mr-2" />
                            Contatar
                          </Button>
                        </>
                      )}
                      {booking.status === "pendente" && (
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Acompanhar
                        </Button>
                      )}
                      {booking.status === "concluido" && (
                        <Button size="sm" variant="outline">
                          <Star className="h-4 w-4 mr-2" />
                          Avaliar
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        Detalhes
                      </Button>
                      {booking.status !== "concluido" && (
                        <Button size="sm" variant="outline">
                          Reagendar
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="calendario" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Calendar */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Calendário de Agendamentos</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border w-full"
                  />
                </CardContent>
              </Card>

              {/* Day Schedule */}
              <Card>
                <CardHeader>
                  <CardTitle>
                    Agenda do Dia
                    {selectedDate && (
                      <span className="text-sm font-normal text-muted-foreground block">
                        {selectedDate.toLocaleDateString("pt-BR")}
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {myBookings
                      .filter(
                        (booking) =>
                          selectedDate && new Date(booking.date).toDateString() === selectedDate.toDateString(),
                      )
                      .map((booking) => (
                        <div key={booking.id} className="p-3 border rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{booking.time}</span>
                            <Badge className={getStatusColor(booking.status)} size="sm">
                              {booking.status}
                            </Badge>
                          </div>
                          <p className="text-sm font-medium">{booking.service}</p>
                          <p className="text-xs text-muted-foreground">{booking.professional}</p>
                        </div>
                      ))}
                    {(!selectedDate ||
                      myBookings.filter(
                        (booking) => new Date(booking.date).toDateString() === selectedDate?.toDateString(),
                      ).length === 0) && (
                      <p className="text-sm text-muted-foreground text-center py-4">Nenhum agendamento para este dia</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="historico" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Histórico de Agendamentos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {myBookings
                    .filter((booking) => booking.status === "concluido")
                    .map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarImage src={booking.professionalAvatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {booking.professional
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{booking.service}</h4>
                            <p className="text-sm text-muted-foreground">{booking.professional}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(booking.date).toLocaleDateString("pt-BR")} às {booking.time}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-medium">R$ {booking.price}</p>
                            <Badge className={getStatusColor(booking.status)}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </Badge>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Star className="h-4 w-4 mr-2" />
                              Avaliar
                            </Button>
                            <Button size="sm" variant="outline">
                              Reagendar
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

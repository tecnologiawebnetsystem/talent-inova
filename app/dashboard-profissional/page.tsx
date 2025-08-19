"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Calendar,
  DollarSign,
  Star,
  Users,
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Settings,
  BarChart3,
  PieChart,
  Award,
  Target,
  Briefcase,
  Phone,
  Video,
  MapPin,
} from "lucide-react"

export default function DashboardProfissionalPage() {
  const [activeTab, setActiveTab] = useState("overview")

  // Sample professional data
  const professionalData = {
    name: "Dr. Ana Silva",
    specialty: "Consultoria Empresarial",
    rating: 4.8,
    totalReviews: 127,
    completedServices: 89,
    activeClients: 12,
    monthlyEarnings: 15750,
    weeklyHours: 32,
    responseTime: "2h",
    completionRate: 96,
  }

  const upcomingBookings = [
    {
      id: "1",
      client: "João Santos",
      service: "Consultoria Estratégica",
      date: "2024-01-16",
      time: "09:00",
      duration: "2h",
      type: "presencial",
      status: "confirmado",
      value: 450,
    },
    {
      id: "2",
      client: "Maria Costa",
      service: "Análise Financeira",
      date: "2024-01-16",
      time: "14:00",
      duration: "1h30",
      type: "online",
      status: "confirmado",
      value: 320,
    },
    {
      id: "3",
      client: "Tech Corp",
      service: "Workshop de Inovação",
      date: "2024-01-17",
      time: "10:00",
      duration: "4h",
      type: "presencial",
      status: "pendente",
      value: 1200,
    },
  ]

  const recentReviews = [
    {
      id: "1",
      client: "Carlos Oliveira",
      rating: 5,
      comment: "Excelente profissional! Superou minhas expectativas.",
      service: "Consultoria Estratégica",
      date: "2024-01-14",
    },
    {
      id: "2",
      client: "Startup Inc",
      rating: 5,
      comment: "Muito competente e pontual. Recomendo!",
      service: "Análise de Mercado",
      date: "2024-01-12",
    },
    {
      id: "3",
      client: "Inovação Ltda",
      rating: 4,
      comment: "Bom trabalho, entregou no prazo combinado.",
      service: "Planejamento Financeiro",
      date: "2024-01-10",
    },
  ]

  const earningsData = [
    { month: "Ago", value: 12500 },
    { month: "Set", value: 13200 },
    { month: "Out", value: 14100 },
    { month: "Nov", value: 15200 },
    { month: "Dez", value: 14800 },
    { month: "Jan", value: 15750 },
  ]

  const serviceStats = [
    { service: "Consultoria Estratégica", bookings: 34, revenue: 15300, rating: 4.9 },
    { service: "Análise Financeira", bookings: 28, revenue: 8960, rating: 4.8 },
    { service: "Workshop de Inovação", bookings: 15, revenue: 18000, rating: 4.7 },
    { service: "Planejamento Empresarial", bookings: 12, revenue: 7200, rating: 4.6 },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="/placeholder-avatar.jpg" />
              <AvatarFallback className="text-lg">AS</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold">{professionalData.name}</h1>
              <p className="text-muted-foreground">{professionalData.specialty}</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{professionalData.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">({professionalData.totalReviews} avaliações)</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Configurações
            </Button>
            <Button>
              <Calendar className="h-4 w-4 mr-2" />
              Minha Agenda
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ganhos Este Mês</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {professionalData.monthlyEarnings.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12.5%</span> vs mês anterior
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clientes Ativos</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{professionalData.activeClients}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600">+3</span> novos este mês
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taxa de Conclusão</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{professionalData.completionRate}%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">Excelente</span> performance
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tempo de Resposta</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{professionalData.responseTime}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">Muito rápido</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="bookings">Agendamentos</TabsTrigger>
            <TabsTrigger value="earnings">Ganhos</TabsTrigger>
            <TabsTrigger value="reviews">Avaliações</TabsTrigger>
            <TabsTrigger value="services">Serviços</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Próximos Agendamentos */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Próximos Agendamentos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingBookings.slice(0, 3).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            {booking.type === "online" ? (
                              <Video className="h-6 w-6 text-blue-600" />
                            ) : (
                              <MapPin className="h-6 w-6 text-blue-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{booking.client}</p>
                            <p className="text-sm text-muted-foreground">{booking.service}</p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(booking.date).toLocaleDateString("pt-BR")} às {booking.time} ({booking.duration}
                              )
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">R$ {booking.value}</p>
                          <Badge variant={booking.status === "confirmado" ? "default" : "secondary"}>
                            {booking.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Performance Semanal */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Performance Semanal
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Horas Trabalhadas</span>
                      <span>{professionalData.weeklyHours}h / 40h</span>
                    </div>
                    <Progress value={(professionalData.weeklyHours / 40) * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Meta de Ganhos</span>
                      <span>R$ 3.940 / R$ 4.000</span>
                    </div>
                    <Progress value={98.5} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Satisfação Cliente</span>
                      <span>{professionalData.rating}/5.0</span>
                    </div>
                    <Progress value={(professionalData.rating / 5) * 100} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Avaliações Recentes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Avaliações Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {recentReviews.map((review) => (
                    <div key={review.id} className="p-4 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.date).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                      <p className="text-sm mb-2">"{review.comment}"</p>
                      <div className="text-xs text-muted-foreground">
                        <p className="font-medium">{review.client}</p>
                        <p>{review.service}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Gerenciar Agendamentos</h2>
              <Button>
                <Calendar className="h-4 w-4 mr-2" />
                Novo Horário Disponível
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <div className="text-2xl font-bold">12</div>
                      <div className="text-sm text-muted-foreground">Confirmados</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-yellow-500" />
                    <div>
                      <div className="text-2xl font-bold">3</div>
                      <div className="text-sm text-muted-foreground">Pendentes</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                    <div>
                      <div className="text-2xl font-bold">1</div>
                      <div className="text-sm text-muted-foreground">Cancelados</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-2xl font-bold">R$ 4.2K</div>
                      <div className="text-sm text-muted-foreground">Esta Semana</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Todos os Agendamentos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          {booking.type === "online" ? (
                            <Video className="h-6 w-6 text-blue-600" />
                          ) : (
                            <MapPin className="h-6 w-6 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{booking.client}</p>
                          <p className="text-sm text-muted-foreground">{booking.service}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(booking.date).toLocaleDateString("pt-BR")} às {booking.time} ({booking.duration})
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-medium">R$ {booking.value}</p>
                          <Badge variant={booking.status === "confirmado" ? "default" : "secondary"}>
                            {booking.status}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                          <Button size="sm">Gerenciar</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="earnings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Evolução dos Ganhos (6 meses)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {earningsData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{item.month}</span>
                        <div className="flex items-center gap-3 flex-1 ml-4">
                          <Progress value={(item.value / 20000) * 100} className="flex-1" />
                          <span className="text-sm font-medium">R$ {item.value.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Ganhos por Serviço
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {serviceStats.map((service, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full bg-blue-${(index + 1) * 200}`}></div>
                          <span className="text-sm">{service.service}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">R$ {service.revenue.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">{service.bookings} agendamentos</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    <div>
                      <div className="text-2xl font-bold">R$ 15.750</div>
                      <div className="text-sm text-muted-foreground">Este Mês</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-2xl font-bold">R$ 394</div>
                      <div className="text-sm text-muted-foreground">Valor Médio/Hora</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-purple-500" />
                    <div>
                      <div className="text-2xl font-bold">89</div>
                      <div className="text-sm text-muted-foreground">Serviços Concluídos</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-yellow-600">{professionalData.rating}</div>
                  <div className="flex justify-center my-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(professionalData.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground">Avaliação Geral</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold">{professionalData.totalReviews}</div>
                  <div className="text-sm text-muted-foreground">Total de Avaliações</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-green-600">98%</div>
                  <div className="text-sm text-muted-foreground">Recomendações</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-blue-600">4.9</div>
                  <div className="text-sm text-muted-foreground">Pontualidade</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Todas as Avaliações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {recentReviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{review.client}</span>
                            <div className="flex">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{review.service}</p>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.date).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                      <p className="text-sm">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Meus Serviços</h2>
              <Button>
                <Briefcase className="h-4 w-4 mr-2" />
                Adicionar Serviço
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {serviceStats.map((service, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{service.service}</CardTitle>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(service.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">({service.rating})</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Agendamentos</span>
                        <span className="font-medium">{service.bookings}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Receita Total</span>
                        <span className="font-medium">R$ {service.revenue.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Valor Médio</span>
                        <span className="font-medium">R$ {Math.round(service.revenue / service.bookings)}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          Editar
                        </Button>
                        <Button size="sm" className="flex-1">
                          Ver Detalhes
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

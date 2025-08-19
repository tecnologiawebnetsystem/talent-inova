"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Car,
  Calendar,
  Utensils,
  Lightbulb,
  Users,
  MapPin,
  Clock,
  Star,
  Plus,
  Coffee,
  Wifi,
  Monitor,
  Heart,
  TrendingUp,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function FacilidadesPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isCaronaOpen, setIsCaronaOpen] = useState(false)
  const [isReservaOpen, setIsReservaOpen] = useState(false)
  const [isSugestaoOpen, setIsSugestaoOpen] = useState(false)

  // Mock data para caronas
  const caronas = [
    {
      id: 1,
      motorista: "João Silva",
      avatar: "/placeholder.svg?height=40&width=40",
      origem: "Vila Madalena",
      destino: "Escritório Central",
      horario: "08:00",
      vagasDisponiveis: 2,
      preco: "R$ 8,00",
      avaliacao: 4.8,
      carro: "Honda Civic Prata",
    },
    {
      id: 2,
      motorista: "Maria Santos",
      avatar: "/placeholder.svg?height=40&width=40",
      origem: "Moema",
      destino: "Escritório Central",
      horario: "08:15",
      vagasDisponiveis: 1,
      preco: "R$ 10,00",
      avaliacao: 4.9,
      carro: "Toyota Corolla Branco",
    },
  ]

  // Mock data para salas
  const salas = [
    {
      id: 1,
      nome: "Sala de Reunião Alpha",
      capacidade: 8,
      recursos: ["Projetor", "Wi-Fi", "Ar Condicionado"],
      disponivel: true,
      proximaReserva: "14:00",
      andar: "3º andar",
    },
    {
      id: 2,
      nome: "Auditório Beta",
      capacidade: 50,
      recursos: ["Projetor", "Sistema de Som", "Wi-Fi"],
      disponivel: false,
      proximaReserva: "Ocupado até 16:00",
      andar: "Térreo",
    },
    {
      id: 3,
      nome: "Sala de Videoconferência",
      capacidade: 12,
      recursos: ["Câmera 4K", "Microfone", "Tela Interativa"],
      disponivel: true,
      proximaReserva: "15:30",
      andar: "2º andar",
    },
  ]

  // Mock data para cardápio
  const cardapio = [
    {
      categoria: "Pratos Principais",
      itens: [
        { nome: "Filé de Frango Grelhado", preco: "R$ 18,00", descricao: "Com arroz integral e legumes" },
        { nome: "Salmão ao Molho de Maracujá", preco: "R$ 25,00", descricao: "Com purê de batata doce" },
        { nome: "Lasanha Vegetariana", preco: "R$ 16,00", descricao: "Com queijos e vegetais frescos" },
      ],
    },
    {
      categoria: "Saladas",
      itens: [
        { nome: "Caesar Salad", preco: "R$ 14,00", descricao: "Alface, croutons e molho caesar" },
        { nome: "Salada Tropical", preco: "R$ 12,00", descricao: "Mix de folhas com frutas da estação" },
      ],
    },
  ]

  // Mock data para sugestões
  const sugestoes = [
    {
      id: 1,
      titulo: "Implementar horário flexível",
      autor: "Ana Costa",
      categoria: "Recursos Humanos",
      votos: 47,
      status: "Em Análise",
      data: "2024-11-20",
    },
    {
      id: 2,
      titulo: "Área de descanso com jogos",
      autor: "Pedro Lima",
      categoria: "Bem-estar",
      votos: 32,
      status: "Aprovado",
      data: "2024-11-18",
    },
    {
      id: 3,
      titulo: "Aplicativo interno de caronas",
      autor: "Carlos Mendes",
      categoria: "Tecnologia",
      votos: 28,
      status: "Implementado",
      data: "2024-11-15",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Implementado":
        return "bg-green-100 text-green-800"
      case "Aprovado":
        return "bg-blue-100 text-blue-800"
      case "Em Análise":
        return "bg-yellow-100 text-yellow-800"
      case "Rejeitado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Facilidades Corporativas</h1>
            <p className="text-gray-600 mt-1">Serviços e comodidades para melhorar sua experiência no trabalho</p>
          </div>

          <div className="flex gap-2">
            <Dialog open={isSugestaoOpen} onOpenChange={setIsSugestaoOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Nova Sugestão
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Nova Sugestão</DialogTitle>
                  <DialogDescription>Compartilhe sua ideia para melhorar o ambiente de trabalho</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="titulo">Título da Sugestão</Label>
                    <Input id="titulo" placeholder="Ex: Implementar horário flexível" />
                  </div>
                  <div>
                    <Label htmlFor="categoria">Categoria</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rh">Recursos Humanos</SelectItem>
                        <SelectItem value="tecnologia">Tecnologia</SelectItem>
                        <SelectItem value="bem-estar">Bem-estar</SelectItem>
                        <SelectItem value="infraestrutura">Infraestrutura</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="descricao">Descrição</Label>
                    <Textarea id="descricao" placeholder="Descreva sua sugestão..." rows={3} />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsSugestaoOpen(false)}>
                    Cancelar
                  </Button>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Enviar Sugestão</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4 mr-2" />
              Acessar Facilidades
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="caronas">Caronas</TabsTrigger>
            <TabsTrigger value="salas">Reservas</TabsTrigger>
            <TabsTrigger value="cardapio">Cardápio</TabsTrigger>
            <TabsTrigger value="sugestoes">Sugestões</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Cards de Facilidades */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setActiveTab("caronas")}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-2">
                    <Car className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">Carona Solidária</CardTitle>
                  <CardDescription>Compartilhe viagens com colegas</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-blue-600">12</div>
                  <p className="text-sm text-gray-600">caronas disponíveis hoje</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveTab("salas")}>
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-2">
                    <Calendar className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle className="text-lg">Reserva de Salas</CardTitle>
                  <CardDescription>Reserve espaços para reuniões</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-purple-600">8</div>
                  <p className="text-sm text-gray-600">salas disponíveis agora</p>
                </CardContent>
              </Card>

              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setActiveTab("cardapio")}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-2">
                    <Utensils className="h-6 w-6 text-orange-600" />
                  </div>
                  <CardTitle className="text-lg">Cardápio</CardTitle>
                  <CardDescription>Veja o menu do restaurante</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-orange-600">15</div>
                  <p className="text-sm text-gray-600">opções disponíveis hoje</p>
                </CardContent>
              </Card>

              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setActiveTab("sugestoes")}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
                    <Lightbulb className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">Caixa de Sugestões</CardTitle>
                  <CardDescription>Compartilhe suas ideias</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-green-600">47</div>
                  <p className="text-sm text-gray-600">sugestões este mês</p>
                </CardContent>
              </Card>
            </div>

            {/* Atividades Recentes */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-emerald-600" />
                    Atividades Recentes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <Car className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold text-sm">Nova carona disponível</p>
                      <p className="text-xs text-gray-600">João Silva - Vila Madalena às 08:00</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="font-semibold text-sm">Sala Alpha reservada</p>
                      <p className="text-xs text-gray-600">Reunião de equipe - 14:00 às 15:00</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <Lightbulb className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-semibold text-sm">Sugestão aprovada</p>
                      <p className="text-xs text-gray-600">Área de descanso com jogos</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-600" />
                    Clima Organizacional
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-6 bg-green-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600">8.7</div>
                    <div className="text-sm text-gray-600">Satisfação Geral</div>
                    <div className="flex justify-center mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Ambiente de Trabalho</span>
                      <span className="font-semibold">9.1</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Benefícios</span>
                      <span className="font-semibold">8.5</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Comunicação</span>
                      <span className="font-semibold">8.4</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="caronas" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Caronas Disponíveis</h2>
              <Dialog open={isCaronaOpen} onOpenChange={setIsCaronaOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Oferecer Carona
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Oferecer Carona</DialogTitle>
                    <DialogDescription>Compartilhe sua viagem com colegas</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="origem">Origem</Label>
                        <Input id="origem" placeholder="Ex: Vila Madalena" />
                      </div>
                      <div>
                        <Label htmlFor="destino">Destino</Label>
                        <Input id="destino" placeholder="Ex: Escritório Central" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="horario">Horário</Label>
                        <Input type="time" id="horario" />
                      </div>
                      <div>
                        <Label htmlFor="vagas">Vagas Disponíveis</Label>
                        <Input type="number" id="vagas" placeholder="2" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="preco">Preço por Pessoa</Label>
                      <Input id="preco" placeholder="R$ 8,00" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsCaronaOpen(false)}>
                      Cancelar
                    </Button>
                    <Button className="bg-emerald-600 hover:bg-emerald-700">Oferecer Carona</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-4">
              {caronas.map((carona) => (
                <Card key={carona.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={carona.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {carona.motorista
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-bold">{carona.motorista}</h3>
                          <p className="text-sm text-gray-600">{carona.carro}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            <span className="text-xs">{carona.avaliacao}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-emerald-600">{carona.preco}</div>
                        <p className="text-sm text-gray-600">por pessoa</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="font-medium">Origem</p>
                          <p className="text-gray-600">{carona.origem}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="font-medium">Destino</p>
                          <p className="text-gray-600">{carona.destino}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="font-medium">Horário</p>
                          <p className="text-gray-600">{carona.horario}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{carona.vagasDisponiveis} vagas disponíveis</span>
                      </div>
                      <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                        Solicitar Vaga
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="salas" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Salas e Recursos</h2>
              <Dialog open={isReservaOpen} onOpenChange={setIsReservaOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Nova Reserva
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Reservar Sala</DialogTitle>
                    <DialogDescription>Agende um espaço para sua reunião</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="sala">Sala</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione a sala" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="alpha">Sala Alpha (8 pessoas)</SelectItem>
                          <SelectItem value="beta">Auditório Beta (50 pessoas)</SelectItem>
                          <SelectItem value="video">Sala de Videoconferência (12 pessoas)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="data">Data</Label>
                        <Input type="date" id="data" />
                      </div>
                      <div>
                        <Label htmlFor="duracao">Duração</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="30">30 minutos</SelectItem>
                            <SelectItem value="60">1 hora</SelectItem>
                            <SelectItem value="120">2 horas</SelectItem>
                            <SelectItem value="240">4 horas</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="proposito">Propósito da Reunião</Label>
                      <Input id="proposito" placeholder="Ex: Reunião de equipe" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsReservaOpen(false)}>
                      Cancelar
                    </Button>
                    <Button className="bg-emerald-600 hover:bg-emerald-700">Reservar</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {salas.map((sala) => (
                <Card
                  key={sala.id}
                  className={`hover:shadow-lg transition-shadow ${!sala.disponivel ? "opacity-75" : ""}`}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{sala.nome}</CardTitle>
                      <Badge className={sala.disponivel ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                        {sala.disponivel ? "Disponível" : "Ocupada"}
                      </Badge>
                    </div>
                    <CardDescription>{sala.andar}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Até {sala.capacidade} pessoas</span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium">Recursos disponíveis:</p>
                      <div className="flex flex-wrap gap-2">
                        {sala.recursos.map((recurso, index) => (
                          <div key={index} className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded">
                            {recurso === "Projetor" && <Monitor className="h-3 w-3" />}
                            {recurso === "Wi-Fi" && <Wifi className="h-3 w-3" />}
                            {recurso === "Ar Condicionado" && <Coffee className="h-3 w-3" />}
                            {recurso}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-sm">
                      <span className="font-medium">Próxima disponibilidade: </span>
                      <span className="text-gray-600">{sala.proximaReserva}</span>
                    </div>

                    <Button
                      className="w-full bg-emerald-600 hover:bg-emerald-700"
                      disabled={!sala.disponivel}
                      onClick={() => setIsReservaOpen(true)}
                    >
                      {sala.disponivel ? "Reservar Agora" : "Indisponível"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="cardapio" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold">Cardápio do Dia</h2>
              <p className="text-gray-600">Restaurante Corporativo - 25 de Novembro, 2024</p>
            </div>

            <div className="space-y-8">
              {cardapio.map((categoria, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Utensils className="h-5 w-5 text-orange-600" />
                      {categoria.categoria}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {categoria.itens.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <h4 className="font-semibold">{item.nome}</h4>
                            <p className="text-sm text-gray-600">{item.descricao}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-emerald-600">{item.preco}</div>
                            <Button size="sm" variant="outline">
                              Pedir
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sugestoes" className="space-y-6">
            <div className="space-y-4">
              {sugestoes.map((sugestao) => (
                <Card key={sugestao.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg">{sugestao.titulo}</h3>
                        <p className="text-gray-600">
                          Por {sugestao.autor} • {sugestao.categoria}
                        </p>
                      </div>
                      <Badge className={getStatusColor(sugestao.status)}>{sugestao.status}</Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-emerald-600" />
                          <span className="font-semibold">{sugestao.votos} votos</span>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(sugestao.data).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Votar
                        </Button>
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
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

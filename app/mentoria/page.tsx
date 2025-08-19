"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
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
  Users,
  Award,
  Calendar,
  Clock,
  Star,
  MessageSquare,
  TrendingUp,
  Plus,
  Search,
  Video,
  FileText,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function MentoriaPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isAgendarOpen, setIsAgendarOpen] = useState(false)
  const [isSolicitarOpen, setIsSolicitarOpen] = useState(false)

  const mentoriaData = {
    meuMentor: {
      nome: "Ana Silva",
      cargo: "Tech Lead Senior",
      departamento: "Desenvolvimento",
      foto: "/placeholder.svg?height=60&width=60",
      experiencia: "8 anos",
      especialidades: ["Arquitetura de Software", "Liderança Técnica", "React/Node.js"],
      proximaReuniao: "2024-12-05 14:00",
      avaliacaoMentor: 4.9,
      sessoesConcluidas: 12,
      tempoMentoria: "6 meses",
    },
    meusMentorados: [
      {
        id: "1",
        nome: "João Santos",
        cargo: "Desenvolvedor Júnior",
        departamento: "Desenvolvimento",
        foto: "/placeholder.svg?height=40&width=40",
        proximaReuniao: "2024-12-03 10:00",
        progresso: 75,
        topicos: ["React", "JavaScript", "Git"],
        tempoMentoria: "3 meses",
        sessoesConcluidas: 8,
        avaliacaoMentorado: 4.7,
      },
      {
        id: "2",
        nome: "Maria Costa",
        cargo: "Estagiária de Desenvolvimento",
        departamento: "Desenvolvimento",
        foto: "/placeholder.svg?height=40&width=40",
        proximaReuniao: "2024-12-04 15:30",
        progresso: 60,
        topicos: ["HTML/CSS", "JavaScript Básico", "Metodologias Ágeis"],
        tempoMentoria: "2 meses",
        sessoesConcluidas: 5,
        avaliacaoMentorado: 4.5,
      },
    ],
    sessoesMentoria: [
      {
        id: "1",
        data: "2024-11-28",
        tipo: "Recebida",
        mentor: "Ana Silva",
        topico: "Padrões de Arquitetura Hexagonal",
        duracao: "1h",
        avaliacao: 5,
        notas: "Discussão sobre implementação de Clean Architecture no projeto atual",
        status: "Concluída",
      },
      {
        id: "2",
        data: "2024-11-25",
        tipo: "Oferecida",
        mentorado: "João Santos",
        topico: "React Hooks Avançados",
        duracao: "45min",
        avaliacao: 4,
        notas: "Explicação sobre useCallback, useMemo e custom hooks",
        status: "Concluída",
      },
      {
        id: "3",
        data: "2024-11-22",
        tipo: "Oferecida",
        mentorado: "Maria Costa",
        topico: "Fundamentos de JavaScript",
        duracao: "1h",
        avaliacao: 5,
        notas: "Revisão de conceitos básicos e exercícios práticos",
        status: "Concluída",
      },
      {
        id: "4",
        data: "2024-12-05",
        tipo: "Agendada",
        mentor: "Ana Silva",
        topico: "Microservices e Comunicação entre Serviços",
        duracao: "1h",
        notas: "Preparar exemplos práticos de implementação",
        status: "Agendada",
      },
    ],
    mentoresDisponiveis: [
      {
        id: "1",
        nome: "Carlos Mendes",
        cargo: "Arquiteto de Software",
        departamento: "Desenvolvimento",
        especialidades: ["Microservices", "Cloud Architecture", "DevOps"],
        avaliacao: 4.8,
        mentorados: 5,
        disponibilidade: "Manhãs",
      },
      {
        id: "2",
        nome: "Fernanda Lima",
        cargo: "Product Manager Senior",
        departamento: "Produto",
        especialidades: ["Product Strategy", "UX Research", "Data Analysis"],
        avaliacao: 4.9,
        mentorados: 3,
        disponibilidade: "Tardes",
      },
      {
        id: "3",
        nome: "Roberto Silva",
        cargo: "Engineering Manager",
        departamento: "Desenvolvimento",
        especialidades: ["Team Leadership", "Performance Management", "Career Development"],
        avaliacao: 4.7,
        mentorados: 8,
        disponibilidade: "Flexível",
      },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Concluída":
        return "bg-green-100 text-green-800"
      case "Agendada":
        return "bg-blue-100 text-blue-800"
      case "Cancelada":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Sistema de Mentoria</h1>
            <p className="text-muted-foreground">Desenvolva-se através de mentoria e compartilhe conhecimento</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isSolicitarOpen} onOpenChange={setIsSolicitarOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Users className="h-4 w-4 mr-2" />
                  Solicitar Mentor
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Solicitar Mentoria</DialogTitle>
                  <DialogDescription>Encontre um mentor para acelerar seu desenvolvimento</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Área de Interesse</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a área" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="desenvolvimento">Desenvolvimento</SelectItem>
                        <SelectItem value="lideranca">Liderança</SelectItem>
                        <SelectItem value="produto">Gestão de Produto</SelectItem>
                        <SelectItem value="carreira">Desenvolvimento de Carreira</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Objetivos da Mentoria</label>
                    <Textarea placeholder="Descreva seus objetivos e o que espera aprender..." rows={3} />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Disponibilidade</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Quando você está disponível?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manha">Manhãs</SelectItem>
                        <SelectItem value="tarde">Tardes</SelectItem>
                        <SelectItem value="flexivel">Flexível</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsSolicitarOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsSolicitarOpen(false)}>Enviar Solicitação</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog open={isAgendarOpen} onOpenChange={setIsAgendarOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Agendar Sessão
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Agendar Sessão de Mentoria</DialogTitle>
                  <DialogDescription>Agende uma sessão com seu mentor ou mentorado</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Tipo de Sessão</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mentor">Com meu Mentor</SelectItem>
                        <SelectItem value="mentorado">Com Mentorado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Data</label>
                      <Input type="date" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Horário</label>
                      <Input type="time" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Tópico da Sessão</label>
                    <Input placeholder="Ex: Padrões de Design em React" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Observações</label>
                    <Textarea placeholder="Pontos específicos que gostaria de abordar..." rows={3} />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAgendarOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsAgendarOpen(false)}>Agendar Sessão</Button>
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
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Mentorias Ativas</p>
                  <p className="text-2xl font-bold">{mentoriaData.meusMentorados.length + 1}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Award className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Sessões Concluídas</p>
                  <p className="text-2xl font-bold">
                    {mentoriaData.sessoesMentoria.filter((s) => s.status === "Concluída").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Star className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avaliação Média</p>
                  <p className="text-2xl font-bold">4.7</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Clock className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Horas de Mentoria</p>
                  <p className="text-2xl font-bold">25h</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="meu-mentor">Meu Mentor</TabsTrigger>
            <TabsTrigger value="mentorados">Mentorados</TabsTrigger>
            <TabsTrigger value="sessoes">Sessões</TabsTrigger>
            <TabsTrigger value="mentores">Encontrar Mentores</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* My Mentor Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Meu Mentor
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={mentoriaData.meuMentor.foto || "/placeholder.svg"} />
                      <AvatarFallback>
                        {mentoriaData.meuMentor.nome
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium">{mentoriaData.meuMentor.nome}</h4>
                      <p className="text-sm text-muted-foreground">{mentoriaData.meuMentor.cargo}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span className="text-xs">{mentoriaData.meuMentor.avaliacaoMentor}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm">
                      <strong>Próxima reunião:</strong>{" "}
                      {new Date(mentoriaData.meuMentor.proximaReuniao).toLocaleString("pt-BR")}
                    </p>
                    <p className="text-sm">
                      <strong>Especialidades:</strong> {mentoriaData.meuMentor.especialidades.join(", ")}
                    </p>
                    <p className="text-sm">
                      <strong>Tempo de mentoria:</strong> {mentoriaData.meuMentor.tempoMentoria}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Video className="h-4 w-4 mr-2" />
                      Entrar na Reunião
                    </Button>
                    <Button size="sm" variant="outline">
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* My Mentees */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Meus Mentorados ({mentoriaData.meusMentorados.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mentoriaData.meusMentorados.map((mentorado) => (
                    <div key={mentorado.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <Avatar>
                        <AvatarImage src={mentorado.foto || "/placeholder.svg"} />
                        <AvatarFallback>
                          {mentorado.nome
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{mentorado.nome}</h4>
                        <p className="text-xs text-muted-foreground">{mentorado.cargo}</p>
                        <p className="text-xs text-muted-foreground">
                          Próxima: {new Date(mentorado.proximaReuniao).toLocaleString("pt-BR")}
                        </p>
                        <div className="mt-1">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Progresso</span>
                            <span>{mentorado.progresso}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1">
                            <div
                              className="bg-blue-600 h-1 rounded-full"
                              style={{ width: `${mentorado.progresso}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full bg-transparent" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Aceitar Novo Mentorado
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Atividade Recente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mentoriaData.sessoesMentoria.slice(0, 5).map((sessao) => (
                    <div key={sessao.id} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                      <div
                        className={`p-1 rounded-full ${sessao.tipo === "Recebida" ? "bg-blue-100" : "bg-green-100"}`}
                      >
                        {sessao.tipo === "Recebida" ? (
                          <TrendingUp className="h-4 w-4 text-blue-600" />
                        ) : (
                          <Users className="h-4 w-4 text-green-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{sessao.topico}</h4>
                        <p className="text-sm text-muted-foreground">
                          {sessao.tipo === "Recebida" ? `Com ${sessao.mentor}` : `Para ${sessao.mentorado}`}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(sessao.data).toLocaleDateString("pt-BR")} • {sessao.duracao}
                        </p>
                      </div>
                      <Badge className={getStatusColor(sessao.status)}>{sessao.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="meu-mentor" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Detalhes do Mentor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-6">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={mentoriaData.meuMentor.foto || "/placeholder.svg"} />
                    <AvatarFallback className="text-lg">
                      {mentoriaData.meuMentor.nome
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold">{mentoriaData.meuMentor.nome}</h3>
                      <p className="text-muted-foreground">{mentoriaData.meuMentor.cargo}</p>
                      <p className="text-sm text-muted-foreground">{mentoriaData.meuMentor.departamento}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium">Experiência</p>
                        <p className="text-muted-foreground">{mentoriaData.meuMentor.experiencia}</p>
                      </div>
                      <div>
                        <p className="font-medium">Avaliação</p>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span>{mentoriaData.meuMentor.avaliacaoMentor}</span>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">Sessões Concluídas</p>
                        <p className="text-muted-foreground">{mentoriaData.meuMentor.sessoesConcluidas}</p>
                      </div>
                      <div>
                        <p className="font-medium">Tempo de Mentoria</p>
                        <p className="text-muted-foreground">{mentoriaData.meuMentor.tempoMentoria}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Especialidades</h4>
                  <div className="flex flex-wrap gap-2">
                    {mentoriaData.meuMentor.especialidades.map((especialidade, index) => (
                      <Badge key={index} variant="secondary">
                        {especialidade}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={() => setIsAgendarOpen(true)}>
                    <Calendar className="h-4 w-4 mr-2" />
                    Agendar Reunião
                  </Button>
                  <Button variant="outline">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Enviar Mensagem
                  </Button>
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Histórico
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mentorados" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mentoriaData.meusMentorados.map((mentorado) => (
                <Card key={mentorado.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src={mentorado.foto || "/placeholder.svg"} />
                          <AvatarFallback>
                            {mentorado.nome
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{mentorado.nome}</h4>
                          <p className="text-sm text-muted-foreground">{mentorado.cargo}</p>
                          <p className="text-xs text-muted-foreground">{mentorado.departamento}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            <span className="text-xs">{mentorado.avaliacaoMentorado}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progresso Geral</span>
                          <span>{mentorado.progresso}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${mentorado.progresso}%` }} />
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-medium mb-2">Tópicos de Foco</p>
                        <div className="flex flex-wrap gap-1">
                          {mentorado.topicos.map((topico, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {topico}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-medium">Próxima Reunião</p>
                          <p className="text-muted-foreground">
                            {new Date(mentorado.proximaReuniao).toLocaleString("pt-BR")}
                          </p>
                        </div>
                        <div>
                          <p className="font-medium">Sessões Concluídas</p>
                          <p className="text-muted-foreground">{mentorado.sessoesConcluidas}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <Video className="h-4 w-4 mr-2" />
                          Reunião
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sessoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Histórico de Sessões
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mentoriaData.sessoesMentoria.map((sessao) => (
                    <div key={sessao.id} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{sessao.topico}</h4>
                          <p className="text-sm text-muted-foreground">
                            {sessao.tipo === "Recebida" ? `Com ${sessao.mentor}` : `Para ${sessao.mentorado}`}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(sessao.status)}>{sessao.status}</Badge>
                          {sessao.avaliacao && (
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span className="text-sm">{sessao.avaliacao}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{new Date(sessao.data).toLocaleDateString("pt-BR")}</span>
                        <span>{sessao.duracao}</span>
                        <Badge variant={sessao.tipo === "Recebida" ? "default" : "secondary"} className="text-xs">
                          {sessao.tipo}
                        </Badge>
                      </div>
                      {sessao.notas && <p className="text-sm bg-muted p-3 rounded">{sessao.notas}</p>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mentores" className="space-y-6">
            {/* Search */}
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar mentores por especialidade..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filtrar por área" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todas as Áreas</SelectItem>
                  <SelectItem value="desenvolvimento">Desenvolvimento</SelectItem>
                  <SelectItem value="produto">Produto</SelectItem>
                  <SelectItem value="lideranca">Liderança</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Available Mentors */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mentoriaData.mentoresDisponiveis.map((mentor) => (
                <Card key={mentor.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-lg font-bold">
                            {mentor.nome
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <h4 className="font-medium">{mentor.nome}</h4>
                        <p className="text-sm text-muted-foreground">{mentor.cargo}</p>
                        <p className="text-xs text-muted-foreground">{mentor.departamento}</p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Avaliação</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            <span>{mentor.avaliacao}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Mentorados</span>
                          <span>{mentor.mentorados}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Disponibilidade</span>
                          <span>{mentor.disponibilidade}</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-medium mb-2">Especialidades</p>
                        <div className="flex flex-wrap gap-1">
                          {mentor.especialidades.map((especialidade, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {especialidade}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full" onClick={() => setIsSolicitarOpen(true)}>
                        Solicitar Mentoria
                      </Button>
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

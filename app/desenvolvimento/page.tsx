"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Target,
  TrendingUp,
  BookOpen,
  Users,
  Award,
  Calendar,
  Clock,
  Star,
  CheckCircle,
  ArrowRight,
  Brain,
  Zap,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function DesenvolvimentoPage() {
  const [activeTab, setActiveTab] = useState("plano-carreira")

  const planoCarreira = {
    cargoAtual: "Desenvolvedor Pleno",
    proximoCargo: "Desenvolvedor Senior",
    progressoGeral: 65,
    tempoEstimado: "8-12 meses",
    competenciasNecessarias: [
      { nome: "Liderança Técnica", nivel: 3, nivelDesejado: 4, progresso: 75 },
      { nome: "Arquitetura de Software", nivel: 2, nivelDesejado: 4, progresso: 50 },
      { nome: "Mentoria", nivel: 1, nivelDesejado: 3, progresso: 33 },
      { nome: "Gestão de Projetos", nivel: 2, nivelDesejado: 3, progresso: 67 },
    ],
    proximasEtapas: [
      { titulo: "Liderar projeto de refatoração", prazo: "2024-12-30", status: "em-andamento" },
      { titulo: "Mentorar 2 desenvolvedores júnior", prazo: "2025-01-15", status: "pendente" },
      { titulo: "Certificação em Cloud Architecture", prazo: "2025-02-28", status: "pendente" },
    ],
  }

  const competencias = [
    {
      categoria: "Técnicas",
      skills: [
        { nome: "JavaScript/TypeScript", nivel: 4, nivelDesejado: 5, progresso: 80 },
        { nome: "React/Next.js", nivel: 4, nivelDesejado: 5, progresso: 80 },
        { nome: "Node.js", nivel: 3, nivelDesejado: 4, progresso: 75 },
        { nome: "Banco de Dados", nivel: 3, nivelDesejado: 4, progresso: 75 },
        { nome: "DevOps/CI/CD", nivel: 2, nivelDesejado: 4, progresso: 50 },
        { nome: "Cloud Computing", nivel: 2, nivelDesejado: 4, progresso: 50 },
      ],
    },
    {
      categoria: "Comportamentais",
      skills: [
        { nome: "Comunicação", nivel: 4, nivelDesejado: 5, progresso: 80 },
        { nome: "Trabalho em Equipe", nivel: 4, nivelDesejado: 5, progresso: 80 },
        { nome: "Liderança", nivel: 2, nivelDesejado: 4, progresso: 50 },
        { nome: "Resolução de Problemas", nivel: 4, nivelDesejado: 5, progresso: 80 },
        { nome: "Adaptabilidade", nivel: 3, nivelDesejado: 4, progresso: 75 },
        { nome: "Pensamento Crítico", nivel: 3, nivelDesejado: 4, progresso: 75 },
      ],
    },
  ]

  const mentoriaData = {
    meuMentor: {
      nome: "Ana Silva",
      cargo: "Tech Lead",
      foto: "/placeholder.svg?height=60&width=60",
      proximaReuniao: "2024-12-05",
      topicos: ["Arquitetura de Software", "Liderança Técnica"],
      avaliacaoMentor: 4.9,
    },
    meusMentorados: [
      {
        nome: "João Santos",
        cargo: "Desenvolvedor Júnior",
        foto: "/placeholder.svg?height=40&width=40",
        proximaReuniao: "2024-12-03",
        progresso: 75,
        topicos: ["React", "JavaScript"],
      },
      {
        nome: "Maria Costa",
        cargo: "Estagiária",
        foto: "/placeholder.svg?height=40&width=40",
        proximaReuniao: "2024-12-04",
        progresso: 60,
        topicos: ["HTML/CSS", "Git"],
      },
    ],
    sessoesMentoria: [
      {
        data: "2024-11-28",
        tipo: "Recebida",
        mentor: "Ana Silva",
        topico: "Padrões de Arquitetura",
        duracao: "1h",
        avaliacao: 5,
      },
      {
        data: "2024-11-25",
        tipo: "Oferecida",
        mentorado: "João Santos",
        topico: "React Hooks",
        duracao: "45min",
        avaliacao: 4,
      },
    ],
  }

  const cursosDisponiveis = [
    {
      id: "1",
      titulo: "Arquitetura de Microsserviços",
      categoria: "Técnico",
      duracao: "40h",
      nivel: "Avançado",
      progresso: 0,
      instrutor: "Carlos Mendes",
      avaliacao: 4.8,
      alinhado: true,
    },
    {
      id: "2",
      titulo: "Liderança para Desenvolvedores",
      categoria: "Comportamental",
      duracao: "20h",
      nivel: "Intermediário",
      progresso: 25,
      instrutor: "Maria Oliveira",
      avaliacao: 4.7,
      alinhado: true,
    },
    {
      id: "3",
      titulo: "DevOps com AWS",
      categoria: "Técnico",
      duracao: "60h",
      nivel: "Intermediário",
      progresso: 0,
      instrutor: "Pedro Silva",
      avaliacao: 4.9,
      alinhado: true,
    },
  ]

  const getNivelColor = (nivel: number) => {
    if (nivel >= 4) return "bg-green-500"
    if (nivel >= 3) return "bg-blue-500"
    if (nivel >= 2) return "bg-yellow-500"
    return "bg-gray-400"
  }

  const getNivelText = (nivel: number) => {
    switch (nivel) {
      case 5:
        return "Expert"
      case 4:
        return "Avançado"
      case 3:
        return "Intermediário"
      case 2:
        return "Básico"
      case 1:
        return "Iniciante"
      default:
        return "Não avaliado"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Desenvolvimento Pessoal</h1>
            <p className="text-muted-foreground">
              Acompanhe seu crescimento profissional e desenvolvimento de competências
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <BookOpen className="h-4 w-4 mr-2" />
              Meus Cursos
            </Button>
            <Button>
              <Target className="h-4 w-4 mr-2" />
              Definir Metas
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Target className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Progresso Carreira</p>
                  <p className="text-2xl font-bold">{planoCarreira.progressoGeral}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Brain className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Competências</p>
                  <p className="text-2xl font-bold">{competencias.reduce((acc, cat) => acc + cat.skills.length, 0)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Mentorias</p>
                  <p className="text-2xl font-bold">{mentoriaData.meusMentorados.length + 1}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <BookOpen className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Cursos Ativos</p>
                  <p className="text-2xl font-bold">{cursosDisponiveis.filter((c) => c.progresso > 0).length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="plano-carreira">Plano de Carreira</TabsTrigger>
            <TabsTrigger value="competencias">Competências</TabsTrigger>
            <TabsTrigger value="mentoria">Mentoria</TabsTrigger>
          </TabsList>

          <TabsContent value="plano-carreira" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Career Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Progressão de Carreira
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{planoCarreira.cargoAtual}</p>
                      <p className="text-sm text-muted-foreground">Cargo Atual</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{planoCarreira.proximoCargo}</p>
                      <p className="text-sm text-muted-foreground">Próximo Cargo</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">Progresso Geral</span>
                      <span>{planoCarreira.progressoGeral}%</span>
                    </div>
                    <Progress value={planoCarreira.progressoGeral} className="h-3" />
                    <p className="text-sm text-muted-foreground">Tempo estimado: {planoCarreira.tempoEstimado}</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Competências Necessárias</h4>
                    {planoCarreira.competenciasNecessarias.map((comp, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{comp.nome}</span>
                          <span>
                            {comp.nivel}/{comp.nivelDesejado}
                          </span>
                        </div>
                        <Progress value={comp.progresso} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Próximas Etapas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {planoCarreira.proximasEtapas.map((etapa, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                        <div
                          className={`p-1 rounded-full ${
                            etapa.status === "em-andamento"
                              ? "bg-blue-100"
                              : etapa.status === "concluido"
                                ? "bg-green-100"
                                : "bg-gray-100"
                          }`}
                        >
                          {etapa.status === "em-andamento" ? (
                            <Clock className="h-4 w-4 text-blue-600" />
                          ) : etapa.status === "concluido" ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <Calendar className="h-4 w-4 text-gray-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{etapa.titulo}</h4>
                          <p className="text-sm text-muted-foreground">
                            Prazo: {new Date(etapa.prazo).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                        <Badge
                          variant={
                            etapa.status === "em-andamento"
                              ? "default"
                              : etapa.status === "concluido"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {etapa.status === "em-andamento"
                            ? "Em Andamento"
                            : etapa.status === "concluido"
                              ? "Concluído"
                              : "Pendente"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Available Courses */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Cursos Recomendados para seu Plano
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {cursosDisponiveis
                    .filter((curso) => curso.alinhado)
                    .map((curso) => (
                      <Card key={curso.id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            <div>
                              <h4 className="font-medium">{curso.titulo}</h4>
                              <p className="text-sm text-muted-foreground">{curso.categoria}</p>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <span>{curso.duracao}</span>
                              <Badge variant="outline">{curso.nivel}</Badge>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                <span>{curso.avaliacao}</span>
                              </div>
                            </div>
                            {curso.progresso > 0 && (
                              <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span>Progresso</span>
                                  <span>{curso.progresso}%</span>
                                </div>
                                <Progress value={curso.progresso} className="h-2" />
                              </div>
                            )}
                            <Button className="w-full" size="sm">
                              {curso.progresso > 0 ? "Continuar" : "Iniciar Curso"}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="competencias" className="space-y-6">
            {competencias.map((categoria) => (
              <Card key={categoria.categoria}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {categoria.categoria === "Técnicas" ? <Zap className="h-5 w-5" /> : <Brain className="h-5 w-5" />}
                    Competências {categoria.categoria}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {categoria.skills.map((skill, index) => (
                      <div key={index} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{skill.nome}</h4>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${getNivelColor(skill.nivel)}`} />
                            <span className="text-sm">{getNivelText(skill.nivel)}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Nível Atual: {skill.nivel}</span>
                            <span>Meta: {skill.nivelDesejado}</span>
                          </div>
                          <Progress value={skill.progresso} className="h-2" />
                          <p className="text-xs text-muted-foreground">
                            Progresso para próximo nível: {skill.progresso}%
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="mentoria" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* My Mentor */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Meu Mentor
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold">
                        {mentoriaData.meuMentor.nome
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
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
                      {new Date(mentoriaData.meuMentor.proximaReuniao).toLocaleDateString("pt-BR")}
                    </p>
                    <p className="text-sm">
                      <strong>Tópicos de foco:</strong> {mentoriaData.meuMentor.topicos.join(", ")}
                    </p>
                  </div>
                  <Button className="w-full">Agendar Reunião</Button>
                </CardContent>
              </Card>

              {/* My Mentees */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Meus Mentorados
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mentoriaData.meusMentorados.map((mentorado, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold">
                          {mentorado.nome
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{mentorado.nome}</h4>
                        <p className="text-xs text-muted-foreground">{mentorado.cargo}</p>
                        <p className="text-xs text-muted-foreground">
                          Próxima: {new Date(mentorado.proximaReuniao).toLocaleDateString("pt-BR")}
                        </p>
                        <div className="mt-1">
                          <Progress value={mentorado.progresso} className="h-1" />
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full bg-transparent">
                    Aceitar Novo Mentorado
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Mentoring Sessions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Histórico de Sessões
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mentoriaData.sessoesMentoria.map((sessao, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div
                        className={`p-2 rounded-full ${sessao.tipo === "Recebida" ? "bg-blue-100" : "bg-green-100"}`}
                      >
                        {sessao.tipo === "Recebida" ? (
                          <TrendingUp className="h-4 w-4 text-blue-600" />
                        ) : (
                          <Users className="h-4 w-4 text-green-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{sessao.topico}</h4>
                        <p className="text-sm text-muted-foreground">
                          {sessao.tipo === "Recebida" ? `Com ${sessao.mentor}` : `Para ${sessao.mentorado}`}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(sessao.data).toLocaleDateString("pt-BR")} • {sessao.duracao}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm">{sessao.avaliacao}</span>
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

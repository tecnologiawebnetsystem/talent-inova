"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Brain, Zap, Target, TrendingUp, Award, BookOpen, Star, Plus } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function CompetenciasPage() {
  const [activeTab, setActiveTab] = useState("minhas-competencias")
  const [categoriaFilter, setCategoriaFilter] = useState("todas")

  const competenciasData = [
    {
      categoria: "Técnicas",
      icon: Zap,
      color: "blue",
      competencias: [
        {
          nome: "JavaScript/TypeScript",
          nivelAtual: 4,
          nivelDesejado: 5,
          progresso: 80,
          ultimaAvaliacao: "2024-11-15",
          certificacoes: ["JavaScript ES6+", "TypeScript Advanced"],
          cursos: ["Advanced JavaScript Patterns", "TypeScript Masterclass"],
          projetos: ["Sistema ERP", "Dashboard Analytics"],
        },
        {
          nome: "React/Next.js",
          nivelAtual: 4,
          nivelDesejado: 5,
          progresso: 80,
          ultimaAvaliacao: "2024-11-10",
          certificacoes: ["React Professional"],
          cursos: ["Next.js 14 Complete Guide"],
          projetos: ["Portal Cliente", "App Mobile"],
        },
        {
          nome: "Node.js",
          nivelAtual: 3,
          nivelDesejado: 4,
          progresso: 75,
          ultimaAvaliacao: "2024-10-20",
          certificacoes: [],
          cursos: ["Node.js Backend Development"],
          projetos: ["API Gateway", "Microservices"],
        },
        {
          nome: "Banco de Dados",
          nivelAtual: 3,
          nivelDesejado: 4,
          progresso: 75,
          ultimaAvaliacao: "2024-10-15",
          certificacoes: ["SQL Fundamentals"],
          cursos: ["Database Design", "PostgreSQL Advanced"],
          projetos: ["Sistema de Relatórios", "Data Warehouse"],
        },
        {
          nome: "DevOps/CI/CD",
          nivelAtual: 2,
          nivelDesejado: 4,
          progresso: 50,
          ultimaAvaliacao: "2024-09-30",
          certificacoes: [],
          cursos: ["Docker & Kubernetes", "AWS DevOps"],
          projetos: ["Pipeline Automatizado"],
        },
        {
          nome: "Cloud Computing",
          nivelAtual: 2,
          nivelDesejado: 4,
          progresso: 50,
          ultimaAvaliacao: "2024-09-25",
          certificacoes: [],
          cursos: ["AWS Solutions Architect", "Azure Fundamentals"],
          projetos: ["Migração Cloud"],
        },
      ],
    },
    {
      categoria: "Comportamentais",
      icon: Brain,
      color: "green",
      competencias: [
        {
          nome: "Comunicação",
          nivelAtual: 4,
          nivelDesejado: 5,
          progresso: 80,
          ultimaAvaliacao: "2024-11-01",
          certificacoes: ["Comunicação Assertiva"],
          cursos: ["Public Speaking", "Technical Writing"],
          projetos: ["Apresentações Técnicas", "Documentação API"],
        },
        {
          nome: "Trabalho em Equipe",
          nivelAtual: 4,
          nivelDesejado: 5,
          progresso: 80,
          ultimaAvaliacao: "2024-11-01",
          certificacoes: [],
          cursos: ["Team Collaboration", "Agile Methodologies"],
          projetos: ["Projeto Multidisciplinar", "Squad Development"],
        },
        {
          nome: "Liderança",
          nivelAtual: 2,
          nivelDesejado: 4,
          progresso: 50,
          ultimaAvaliacao: "2024-10-01",
          certificacoes: [],
          cursos: ["Leadership Fundamentals", "Tech Leadership"],
          projetos: ["Mentoria Júnior", "Coordenação de Projeto"],
        },
        {
          nome: "Resolução de Problemas",
          nivelAtual: 4,
          nivelDesejado: 5,
          progresso: 80,
          ultimaAvaliacao: "2024-11-05",
          certificacoes: ["Problem Solving"],
          cursos: ["Critical Thinking", "Design Thinking"],
          projetos: ["Debugging Complexo", "Otimização Performance"],
        },
        {
          nome: "Adaptabilidade",
          nivelAtual: 3,
          nivelDesejado: 4,
          progresso: 75,
          ultimaAvaliacao: "2024-10-10",
          certificacoes: [],
          cursos: ["Change Management", "Agile Mindset"],
          projetos: ["Migração Tecnológica", "Mudança Arquitetura"],
        },
        {
          nome: "Pensamento Crítico",
          nivelAtual: 3,
          nivelDesejado: 4,
          progresso: 75,
          ultimaAvaliacao: "2024-10-05",
          certificacoes: [],
          cursos: ["Critical Analysis", "Decision Making"],
          projetos: ["Análise de Requisitos", "Code Review"],
        },
      ],
    },
  ]

  const avaliacoesRecentes = [
    {
      competencia: "JavaScript/TypeScript",
      avaliador: "Ana Silva",
      nota: 4,
      data: "2024-11-15",
      feedback: "Excelente domínio da linguagem, continue aprofundando em padrões avançados",
      tipo: "Autoavaliação + Supervisor",
    },
    {
      competencia: "Comunicação",
      avaliador: "Carlos Santos",
      nota: 4,
      data: "2024-11-01",
      feedback: "Comunicação clara e objetiva, boa capacidade de explicar conceitos técnicos",
      tipo: "360° Feedback",
    },
    {
      competencia: "Liderança",
      avaliador: "Maria Oliveira",
      nota: 2,
      data: "2024-10-01",
      feedback: "Potencial para liderança, precisa desenvolver mais confiança e iniciativa",
      tipo: "Supervisor",
    },
  ]

  const planoDesenvolvimento = [
    {
      competencia: "DevOps/CI/CD",
      acoes: [
        { acao: "Curso AWS DevOps", prazo: "2024-12-30", status: "em-andamento" },
        { acao: "Implementar pipeline no projeto", prazo: "2025-01-15", status: "pendente" },
        { acao: "Certificação Docker", prazo: "2025-02-28", status: "pendente" },
      ],
    },
    {
      competencia: "Liderança",
      acoes: [
        { acao: "Mentorar 2 desenvolvedores júnior", prazo: "2025-01-31", status: "em-andamento" },
        { acao: "Liderar projeto de refatoração", prazo: "2024-12-30", status: "em-andamento" },
        { acao: "Curso de Liderança Técnica", prazo: "2025-03-30", status: "pendente" },
      ],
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

  const filteredCompetencias = competenciasData.filter((categoria) => {
    if (categoriaFilter === "todas") return true
    return categoria.categoria === categoriaFilter
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Gestão de Competências</h1>
            <p className="text-muted-foreground">Desenvolva e acompanhe suas competências técnicas e comportamentais</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <BookOpen className="h-4 w-4 mr-2" />
              Plano de Desenvolvimento
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nova Avaliação
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Brain className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Competências</p>
                  <p className="text-2xl font-bold">
                    {competenciasData.reduce((acc, cat) => acc + cat.competencias.length, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Target className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Nível Avançado</p>
                  <p className="text-2xl font-bold">
                    {competenciasData.reduce(
                      (acc, cat) => acc + cat.competencias.filter((c) => c.nivelAtual >= 4).length,
                      0,
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Em Desenvolvimento</p>
                  <p className="text-2xl font-bold">
                    {competenciasData.reduce(
                      (acc, cat) => acc + cat.competencias.filter((c) => c.nivelAtual < c.nivelDesejado).length,
                      0,
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Award className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Certificações</p>
                  <p className="text-2xl font-bold">
                    {competenciasData.reduce(
                      (acc, cat) => acc + cat.competencias.reduce((sum, c) => sum + c.certificacoes.length, 0),
                      0,
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="minhas-competencias">Minhas Competências</TabsTrigger>
            <TabsTrigger value="avaliacoes">Avaliações</TabsTrigger>
            <TabsTrigger value="desenvolvimento">Desenvolvimento</TabsTrigger>
            <TabsTrigger value="certificacoes">Certificações</TabsTrigger>
          </TabsList>

          <TabsContent value="minhas-competencias" className="space-y-6">
            {/* Filter */}
            <div className="flex items-center gap-4">
              <Select value={categoriaFilter} onValueChange={setCategoriaFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas Categorias</SelectItem>
                  <SelectItem value="Técnicas">Técnicas</SelectItem>
                  <SelectItem value="Comportamentais">Comportamentais</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Competencies */}
            {filteredCompetencias.map((categoria) => (
              <Card key={categoria.categoria}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <categoria.icon className="h-5 w-5" />
                    Competências {categoria.categoria}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {categoria.competencias.map((competencia, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium">{competencia.nome}</h4>
                              <div className="flex items-center gap-2">
                                <div className={`w-3 h-3 rounded-full ${getNivelColor(competencia.nivelAtual)}`} />
                                <span className="text-sm">{getNivelText(competencia.nivelAtual)}</span>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Nível Atual: {competencia.nivelAtual}</span>
                                <span>Meta: {competencia.nivelDesejado}</span>
                              </div>
                              <Progress value={competencia.progresso} className="h-2" />
                              <p className="text-xs text-muted-foreground">Progresso: {competencia.progresso}%</p>
                            </div>

                            <div className="space-y-2">
                              <p className="text-xs text-muted-foreground">
                                Última avaliação: {new Date(competencia.ultimaAvaliacao).toLocaleDateString("pt-BR")}
                              </p>
                              {competencia.certificacoes.length > 0 && (
                                <div className="flex flex-wrap gap-1">
                                  {competencia.certificacoes.map((cert, idx) => (
                                    <Badge key={idx} variant="secondary" className="text-xs">
                                      {cert}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>

                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                                Avaliar
                              </Button>
                              <Button size="sm" className="flex-1">
                                Desenvolver
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="avaliacoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Avaliações Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {avaliacoesRecentes.map((avaliacao, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{avaliacao.competencia}</h4>
                          <p className="text-sm text-muted-foreground">
                            Avaliado por {avaliacao.avaliador} • {avaliacao.tipo}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${getNivelColor(avaliacao.nota)}`} />
                          <span className="font-medium">{avaliacao.nota}/5</span>
                        </div>
                      </div>
                      <p className="text-sm">{avaliacao.feedback}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(avaliacao.data).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="desenvolvimento" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Plano de Desenvolvimento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {planoDesenvolvimento.map((plano, index) => (
                    <div key={index} className="space-y-4">
                      <h4 className="font-medium text-lg">{plano.competencia}</h4>
                      <div className="space-y-3">
                        {plano.acoes.map((acao, idx) => (
                          <div key={idx} className="flex items-center gap-4 p-3 border rounded-lg">
                            <div className="flex-1">
                              <h5 className="font-medium">{acao.acao}</h5>
                              <p className="text-sm text-muted-foreground">
                                Prazo: {new Date(acao.prazo).toLocaleDateString("pt-BR")}
                              </p>
                            </div>
                            <Badge
                              variant={
                                acao.status === "em-andamento"
                                  ? "default"
                                  : acao.status === "concluido"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {acao.status === "em-andamento"
                                ? "Em Andamento"
                                : acao.status === "concluido"
                                  ? "Concluído"
                                  : "Pendente"}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificacoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Minhas Certificações
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {competenciasData
                    .flatMap((cat) => cat.competencias)
                    .filter((comp) => comp.certificacoes.length > 0)
                    .map((comp, index) =>
                      comp.certificacoes.map((cert, certIndex) => (
                        <Card key={`${index}-${certIndex}`} className="hover:shadow-lg transition-shadow">
                          <CardContent className="p-4 text-center">
                            <div className="space-y-3">
                              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                                <Award className="h-6 w-6 text-yellow-600" />
                              </div>
                              <div>
                                <h4 className="font-medium">{cert}</h4>
                                <p className="text-sm text-muted-foreground">{comp.nome}</p>
                              </div>
                              <Badge variant="secondary">Certificado</Badge>
                            </div>
                          </CardContent>
                        </Card>
                      )),
                    )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

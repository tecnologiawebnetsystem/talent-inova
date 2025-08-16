"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  BookOpen,
  Play,
  Clock,
  Users,
  Award,
  Search,
  Star,
  CheckCircle,
  PlayCircle,
  FileText,
  Brain,
  Target,
  TrendingUp,
  Calendar,
  Download,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

interface Course {
  id: string
  title: string
  description: string
  instructor: string
  duration: string
  level: "Iniciante" | "Intermediário" | "Avançado"
  category: string
  rating: number
  students: number
  progress?: number
  completed?: boolean
  thumbnail: string
  modules: number
  certificate: boolean
}

interface LearningPath {
  id: string
  title: string
  description: string
  courses: string[]
  duration: string
  level: string
  progress: number
  category: string
}

export default function TreinamentosPage() {
  const [activeTab, setActiveTab] = useState("cursos")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("todos")

  const courses: Course[] = [
    {
      id: "1",
      title: "Gestão de Serviços com IA",
      description: "Aprenda a otimizar processos de serviços usando inteligência artificial",
      instructor: "Dr. Ana Silva",
      duration: "4h 30min",
      level: "Intermediário",
      category: "IA & Automação",
      rating: 4.8,
      students: 1250,
      progress: 65,
      thumbnail: "/ai-service-management-training.png",
      modules: 8,
      certificate: true,
    },
    {
      id: "2",
      title: "Atendimento ao Cliente Excelente",
      description: "Técnicas avançadas para melhorar a satisfação do cliente",
      instructor: "Carlos Santos",
      duration: "3h 15min",
      level: "Iniciante",
      category: "Atendimento",
      rating: 4.9,
      students: 2100,
      completed: true,
      thumbnail: "/placeholder-14etz.png",
      modules: 6,
      certificate: true,
    },
    {
      id: "3",
      title: "Análise de Dados para Gestores",
      description: "Como usar dados para tomar decisões estratégicas",
      instructor: "Maria Oliveira",
      duration: "6h 45min",
      level: "Avançado",
      category: "Analytics",
      rating: 4.7,
      students: 890,
      thumbnail: "/data-analytics-management-training.png",
      modules: 12,
      certificate: true,
    },
    {
      id: "4",
      title: "Liderança Digital",
      description: "Desenvolva habilidades de liderança na era digital",
      instructor: "João Costa",
      duration: "5h 20min",
      level: "Intermediário",
      category: "Liderança",
      rating: 4.6,
      students: 1560,
      progress: 25,
      thumbnail: "/digital-leadership-training.png",
      modules: 10,
      certificate: true,
    },
  ]

  const learningPaths: LearningPath[] = [
    {
      id: "1",
      title: "Trilha Gestor de Serviços",
      description: "Torne-se um especialista em gestão de serviços",
      courses: ["1", "2", "4"],
      duration: "15h",
      level: "Intermediário",
      progress: 45,
      category: "Gestão",
    },
    {
      id: "2",
      title: "Trilha Analista de Dados",
      description: "Domine as ferramentas de análise de dados",
      courses: ["3", "1"],
      duration: "12h",
      level: "Avançado",
      progress: 20,
      category: "Analytics",
    },
  ]

  const categories = ["todos", "IA & Automação", "Atendimento", "Analytics", "Liderança", "Gestão"]

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "todos" || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Centro de Treinamentos</h1>
            <p className="text-muted-foreground">Desenvolva suas habilidades com nossos cursos especializados</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Certificados
            </Button>
            <Button>
              <BookOpen className="h-4 w-4 mr-2" />
              Meus Cursos
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Cursos Concluídos</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Clock className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Horas de Estudo</p>
                  <p className="text-2xl font-bold">48h</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Award className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Certificados</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Progresso Médio</p>
                  <p className="text-2xl font-bold">78%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="cursos">Cursos</TabsTrigger>
            <TabsTrigger value="trilhas">Trilhas</TabsTrigger>
            <TabsTrigger value="progresso">Meu Progresso</TabsTrigger>
            <TabsTrigger value="recomendacoes">IA Recomenda</TabsTrigger>
          </TabsList>

          <TabsContent value="cursos" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar cursos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={course.thumbnail || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge variant={course.completed ? "default" : course.progress ? "secondary" : "outline"}>
                        {course.completed ? "Concluído" : course.progress ? `${course.progress}%` : "Novo"}
                      </Badge>
                    </div>
                    <div className="absolute bottom-2 left-2">
                      <Badge variant="outline" className="bg-background/80">
                        {course.level}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-lg">{course.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {course.students}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          {course.rating}
                        </div>
                      </div>

                      {course.progress && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>Progresso</span>
                            <span>{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{course.modules} módulos</span>
                          {course.certificate && <Award className="h-4 w-4 text-primary" />}
                        </div>
                        <Button size="sm">
                          {course.completed ? (
                            <>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Revisar
                            </>
                          ) : course.progress ? (
                            <>
                              <PlayCircle className="h-4 w-4 mr-2" />
                              Continuar
                            </>
                          ) : (
                            <>
                              <Play className="h-4 w-4 mr-2" />
                              Iniciar
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trilhas" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {learningPaths.map((path) => (
                <Card key={path.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Target className="h-5 w-5 text-primary" />
                          {path.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{path.description}</p>
                      </div>
                      <Badge variant="outline">{path.level}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {path.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        {path.courses.length} cursos
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progresso da Trilha</span>
                        <span>{path.progress}%</span>
                      </div>
                      <Progress value={path.progress} className="h-2" />
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium">Cursos inclusos:</p>
                      {path.courses.map((courseId) => {
                        const course = courses.find((c) => c.id === courseId)
                        return (
                          <div key={courseId} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            <span>{course?.title}</span>
                          </div>
                        )
                      })}
                    </div>

                    <Button className="w-full">
                      <Play className="h-4 w-4 mr-2" />
                      Iniciar Trilha
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="progresso" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Atividade Recente</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { course: "Gestão de Serviços com IA", action: "Módulo 5 concluído", time: "2 horas atrás" },
                      { course: "Atendimento ao Cliente", action: "Curso finalizado", time: "1 dia atrás" },
                      { course: "Liderança Digital", action: "Módulo 3 iniciado", time: "3 dias atrás" },
                    ].map((activity, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <div className="p-2 bg-primary/10 rounded-full">
                          <BookOpen className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{activity.course}</p>
                          <p className="text-sm text-muted-foreground">{activity.action}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Meta Semanal
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">5h de estudo</span>
                        <span className="text-sm font-medium">3.2h / 5h</span>
                      </div>
                      <Progress value={64} className="h-2" />
                      <p className="text-xs text-muted-foreground">Faltam 1.8h para atingir sua meta</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Conquistas
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { title: "Primeiro Curso", desc: "Complete seu primeiro curso", earned: true },
                      { title: "Estudante Dedicado", desc: "5 cursos concluídos", earned: true },
                      { title: "Expert em IA", desc: "Complete trilha de IA", earned: false },
                    ].map((achievement, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${achievement.earned ? "bg-primary/10" : "bg-muted"}`}>
                          <Award
                            className={`h-4 w-4 ${achievement.earned ? "text-primary" : "text-muted-foreground"}`}
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{achievement.title}</p>
                          <p className="text-xs text-muted-foreground">{achievement.desc}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="recomendacoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  Recomendações Personalizadas por IA
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Baseado no seu perfil e objetivos, nossa IA recomenda os seguintes cursos
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    title: "Automação de Processos",
                    reason: "Baseado no seu interesse em IA e gestão",
                    match: 95,
                    duration: "4h 15min",
                  },
                  {
                    title: "Customer Success Avançado",
                    reason: "Complementa seus conhecimentos em atendimento",
                    match: 88,
                    duration: "3h 30min",
                  },
                  {
                    title: "Business Intelligence",
                    reason: "Próximo passo após análise de dados",
                    match: 82,
                    duration: "5h 45min",
                  },
                ].map((rec, idx) => (
                  <div key={idx} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{rec.title}</h4>
                        <p className="text-sm text-muted-foreground">{rec.reason}</p>
                      </div>
                      <Badge variant="secondary">{rec.match}% match</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {rec.duration}
                      </div>
                      <Button size="sm">
                        <Play className="h-4 w-4 mr-2" />
                        Ver Curso
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

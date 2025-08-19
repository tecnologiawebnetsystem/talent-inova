import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  Target,
  Trophy,
  TrendingUp,
  Users,
  Star,
  Award,
  BookOpen,
  MessageCircle,
  BarChart3,
  Zap,
  Brain,
  Plus,
  Filter,
  Search,
} from "lucide-react"

export default function DesempenhoPage() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Gestão de Desempenho</h1>
            <p className="text-slate-600 mt-1">Avaliações 360°, metas e desenvolvimento de talentos</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4" />
              Nova Avaliação
            </Button>
          </div>
        </div>

        {/* KPIs Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Performance Média</CardTitle>
              <Target className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8.7</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-emerald-600">+0.3</span> vs trimestre anterior
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Metas Atingidas</CardTitle>
              <Trophy className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600">156 de 179</span> metas
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Engajamento</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-purple-600">+5%</span> vs mês anterior
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Desenvolvimento</CardTitle>
              <BookOpen className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">234</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-orange-600">Horas de treinamento</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="avaliacoes">Avaliações</TabsTrigger>
            <TabsTrigger value="metas">Metas</TabsTrigger>
            <TabsTrigger value="ranking">Ranking</TabsTrigger>
            <TabsTrigger value="desenvolvimento">Desenvolvimento</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance por Departamento */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Performance por Departamento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { dept: "Desenvolvimento", score: 9.2, members: 12, color: "bg-emerald-500" },
                      { dept: "Design", score: 8.8, members: 6, color: "bg-blue-500" },
                      { dept: "Marketing", score: 8.5, members: 8, color: "bg-purple-500" },
                      { dept: "Vendas", score: 8.1, members: 10, color: "bg-orange-500" },
                      { dept: "Suporte", score: 7.9, members: 7, color: "bg-red-500" },
                    ].map((dept, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${dept.color}`}></div>
                          <span className="text-sm font-medium">{dept.dept}</span>
                          <span className="text-xs text-muted-foreground">({dept.members} pessoas)</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Progress value={dept.score * 10} className="w-20 h-2" />
                          <span className="text-sm font-bold w-8">{dept.score}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Performers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-600" />
                    Top Performers do Mês
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Ana Silva", dept: "Desenvolvimento", score: 9.8, position: 1 },
                      { name: "Carlos Santos", dept: "Design", score: 9.5, position: 2 },
                      { name: "Maria Costa", dept: "Marketing", score: 9.3, position: 3 },
                      { name: "João Oliveira", dept: "Vendas", score: 9.1, position: 4 },
                      { name: "Pedro Lima", dept: "Suporte", score: 8.9, position: 5 },
                    ].map((performer, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              performer.position === 1
                                ? "bg-yellow-100 text-yellow-700"
                                : performer.position === 2
                                  ? "bg-gray-100 text-gray-700"
                                  : performer.position === 3
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {performer.position}
                          </div>
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="text-xs">
                              {performer.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-sm font-medium">{performer.name}</div>
                            <div className="text-xs text-muted-foreground">{performer.dept}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-bold">{performer.score}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Gamificação e Conquistas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-purple-600" />
                  Sistema de Conquistas e Gamificação
                </CardTitle>
                <CardDescription>Reconhecimento e motivação através de conquistas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      title: "Meta Crusher",
                      description: "Atingiu 100% das metas por 3 meses",
                      achievers: 8,
                      icon: "🎯",
                      rarity: "Raro",
                    },
                    {
                      title: "Team Player",
                      description: "Excelente colaboração em equipe",
                      achievers: 23,
                      icon: "🤝",
                      rarity: "Comum",
                    },
                    {
                      title: "Innovation Master",
                      description: "Implementou 5+ melhorias inovadoras",
                      achievers: 5,
                      icon: "💡",
                      rarity: "Épico",
                    },
                    {
                      title: "Learning Champion",
                      description: "Completou 50+ horas de treinamento",
                      achievers: 15,
                      icon: "📚",
                      rarity: "Incomum",
                    },
                  ].map((achievement, index) => (
                    <Card key={index} className="text-center hover:shadow-md transition-shadow">
                      <CardContent className="pt-4">
                        <div className="text-2xl mb-2">{achievement.icon}</div>
                        <div className="font-medium text-sm">{achievement.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">{achievement.description}</div>
                        <div className="mt-3 flex items-center justify-between">
                          <Badge
                            variant={
                              achievement.rarity === "Épico"
                                ? "default"
                                : achievement.rarity === "Raro"
                                  ? "secondary"
                                  : "outline"
                            }
                            className="text-xs"
                          >
                            {achievement.rarity}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{achievement.achievers} pessoas</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Avaliações Tab */}
          <TabsContent value="avaliacoes" className="space-y-6">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <input placeholder="Buscar funcionários..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
              </div>
              <select className="px-3 py-2 border rounded-lg">
                <option>Todos os Departamentos</option>
                <option>Desenvolvimento</option>
                <option>Design</option>
                <option>Marketing</option>
              </select>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Avaliações 360° Ativas
                </CardTitle>
                <CardDescription>Ciclo de avaliações em andamento</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      name: "Ana Silva",
                      position: "Desenvolvedora Senior",
                      dept: "Desenvolvimento",
                      progress: 75,
                      evaluators: 4,
                      completed: 3,
                      deadline: "25/01/2024",
                    },
                    {
                      name: "Carlos Santos",
                      position: "Designer UX",
                      dept: "Design",
                      progress: 100,
                      evaluators: 3,
                      completed: 3,
                      deadline: "22/01/2024",
                    },
                    {
                      name: "Maria Costa",
                      position: "Analista de Marketing",
                      dept: "Marketing",
                      progress: 50,
                      evaluators: 5,
                      completed: 2,
                      deadline: "28/01/2024",
                    },
                  ].map((evaluation, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback>
                            {evaluation.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{evaluation.name}</div>
                          <div className="text-sm text-muted-foreground">{evaluation.position}</div>
                          <div className="text-xs text-muted-foreground">{evaluation.dept}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-sm font-medium">
                            {evaluation.completed}/{evaluation.evaluators}
                          </div>
                          <div className="text-xs text-muted-foreground">avaliações</div>
                          <Progress value={evaluation.progress} className="w-16 h-2 mt-1" />
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-medium">{evaluation.deadline}</div>
                          <div className="text-xs text-muted-foreground">prazo</div>
                        </div>
                        <Badge variant={evaluation.progress === 100 ? "default" : "secondary"}>
                          {evaluation.progress === 100 ? "Concluída" : "Em Andamento"}
                        </Badge>
                        <Button size="sm" variant="outline">
                          Ver Detalhes
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Metas Tab */}
          <TabsContent value="metas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Metas Individuais e de Equipe
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Metas Individuais */}
                  <div>
                    <h4 className="font-medium mb-3">Suas Metas (Q1 2024)</h4>
                    <div className="space-y-3">
                      {[
                        {
                          title: "Concluir 3 projetos principais",
                          progress: 67,
                          target: "3 projetos",
                          current: "2 projetos",
                          deadline: "31/03/2024",
                          status: "on-track",
                        },
                        {
                          title: "Completar certificação em React",
                          progress: 85,
                          target: "100%",
                          current: "85%",
                          deadline: "15/02/2024",
                          status: "ahead",
                        },
                        {
                          title: "Mentorar 2 desenvolvedores júnior",
                          progress: 50,
                          target: "2 pessoas",
                          current: "1 pessoa",
                          deadline: "31/03/2024",
                          status: "on-track",
                        },
                      ].map((goal, index) => (
                        <div key={index} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="font-medium">{goal.title}</div>
                            <Badge
                              variant={
                                goal.status === "ahead"
                                  ? "default"
                                  : goal.status === "on-track"
                                    ? "secondary"
                                    : "destructive"
                              }
                            >
                              {goal.status === "ahead"
                                ? "Adiantado"
                                : goal.status === "on-track"
                                  ? "No Prazo"
                                  : "Atrasado"}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">
                              {goal.current} de {goal.target}
                            </span>
                            <span className="text-sm text-muted-foreground">Prazo: {goal.deadline}</span>
                          </div>
                          <Progress value={goal.progress} className="h-2" />
                          <div className="text-xs text-muted-foreground mt-1">{goal.progress}% concluído</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Metas de Equipe */}
                  <div>
                    <h4 className="font-medium mb-3">Metas da Equipe Desenvolvimento</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        {
                          title: "Entregar 12 features",
                          progress: 75,
                          current: "9 features",
                          target: "12 features",
                        },
                        {
                          title: "Reduzir bugs em 30%",
                          progress: 60,
                          current: "20% redução",
                          target: "30% redução",
                        },
                        {
                          title: "Aumentar cobertura de testes",
                          progress: 90,
                          current: "81% cobertura",
                          target: "90% cobertura",
                        },
                        {
                          title: "Melhorar NPS interno",
                          progress: 85,
                          current: "8.5 pontos",
                          target: "9.0 pontos",
                        },
                      ].map((teamGoal, index) => (
                        <Card key={index}>
                          <CardContent className="pt-4">
                            <div className="font-medium text-sm mb-2">{teamGoal.title}</div>
                            <div className="text-xs text-muted-foreground mb-2">
                              {teamGoal.current} de {teamGoal.target}
                            </div>
                            <Progress value={teamGoal.progress} className="h-2" />
                            <div className="text-xs text-muted-foreground mt-1">{teamGoal.progress}%</div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Ranking Tab */}
          <TabsContent value="ranking" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-600" />
                    Ranking Geral
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "Ana Silva", score: 9.8, points: 2450, trend: "up" },
                      { name: "Carlos Santos", score: 9.5, points: 2380, trend: "up" },
                      { name: "Maria Costa", score: 9.3, points: 2320, trend: "same" },
                      { name: "João Oliveira", score: 9.1, points: 2280, trend: "up" },
                      { name: "Pedro Lima", score: 8.9, points: 2240, trend: "down" },
                    ].map((person, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                              index === 0
                                ? "bg-yellow-100 text-yellow-700"
                                : index === 1
                                  ? "bg-gray-100 text-gray-700"
                                  : index === 2
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {index + 1}
                          </div>
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="text-xs">
                              {person.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-sm">{person.name}</div>
                            <div className="text-xs text-muted-foreground">{person.points} pontos</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <div className="font-bold">{person.score}</div>
                            <div className="text-xs text-muted-foreground">score</div>
                          </div>
                          <div className="w-4 h-4">
                            {person.trend === "up" && <TrendingUp className="h-4 w-4 text-emerald-600" />}
                            {person.trend === "down" && <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />}
                            {person.trend === "same" && <div className="w-4 h-0.5 bg-slate-400"></div>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-purple-600" />
                    Leaderboard Mensal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border">
                      <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                      <div className="font-bold">Ana Silva</div>
                      <div className="text-sm text-muted-foreground">Funcionária do Mês</div>
                      <div className="text-xs text-muted-foreground mt-1">2.450 pontos • 9.8 score</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center p-3 bg-slate-50 rounded-lg">
                        <div className="text-lg font-bold">156</div>
                        <div className="text-xs text-muted-foreground">Metas Atingidas</div>
                      </div>
                      <div className="text-center p-3 bg-slate-50 rounded-lg">
                        <div className="text-lg font-bold">23</div>
                        <div className="text-xs text-muted-foreground">Conquistas</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Desenvolvimento Tab */}
          <TabsContent value="desenvolvimento" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Planos de Desenvolvimento Personalizados
                </CardTitle>
                <CardDescription>Trilhas de crescimento baseadas em IA e competências</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Brain className="h-4 w-4 text-purple-600" />
                        Recomendações IA
                      </h4>
                      <div className="space-y-3">
                        {[
                          {
                            skill: "React Advanced Patterns",
                            priority: "Alta",
                            progress: 0,
                            estimated: "40h",
                          },
                          {
                            skill: "Leadership & Management",
                            priority: "Média",
                            progress: 25,
                            estimated: "60h",
                          },
                          {
                            skill: "System Architecture",
                            priority: "Alta",
                            progress: 60,
                            estimated: "80h",
                          },
                        ].map((skill, index) => (
                          <div key={index} className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <div className="font-medium text-sm">{skill.skill}</div>
                              <Badge
                                variant={skill.priority === "Alta" ? "destructive" : "secondary"}
                                className="text-xs"
                              >
                                {skill.priority}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs text-muted-foreground">{skill.estimated} estimadas</span>
                              <span className="text-xs text-muted-foreground">{skill.progress}% concluído</span>
                            </div>
                            <Progress value={skill.progress} className="h-1" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">Competências Atuais</h4>
                      <div className="space-y-3">
                        {[
                          { skill: "JavaScript/TypeScript", level: 90 },
                          { skill: "React/Next.js", level: 85 },
                          { skill: "Node.js", level: 75 },
                          { skill: "Database Design", level: 70 },
                          { skill: "Team Leadership", level: 60 },
                        ].map((skill, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm">{skill.skill}</span>
                            <div className="flex items-center gap-2">
                              <Progress value={skill.level} className="w-20 h-2" />
                              <span className="text-xs font-medium w-8">{skill.level}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Feedback Tab */}
          <TabsContent value="feedback" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Feedback Contínuo e One-on-Ones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      from: "Maria Santos (Gerente)",
                      message:
                        "Excelente trabalho na implementação do novo módulo. Sua atenção aos detalhes fez toda a diferença.",
                      date: "15/01/2024",
                      type: "positive",
                    },
                    {
                      from: "Carlos Lima (Colega)",
                      message:
                        "Obrigado pela ajuda com o bug complexo. Sua experiência foi fundamental para resolver rapidamente.",
                      date: "12/01/2024",
                      type: "positive",
                    },
                    {
                      from: "Ana Costa (Tech Lead)",
                      message: "Sugiro focar mais na documentação do código. Isso ajudará muito a equipe no futuro.",
                      date: "10/01/2024",
                      type: "constructive",
                    },
                  ].map((feedback, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${
                        feedback.type === "positive" ? "bg-emerald-50 border-emerald-200" : "bg-blue-50 border-blue-200"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-sm">{feedback.from}</div>
                        <div className="text-xs text-muted-foreground">{feedback.date}</div>
                      </div>
                      <div className="text-sm">{feedback.message}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t">
                  <Button className="w-full gap-2">
                    <Plus className="h-4 w-4" />
                    Dar Feedback
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

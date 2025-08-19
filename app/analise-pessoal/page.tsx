"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { DashboardLayout } from "@/components/dashboard-layout"
import { TrendingUp, Target, Award, Brain, BarChart3, Users, CheckCircle, AlertCircle } from "lucide-react"

export default function AnalisePessoalPage() {
  const performanceData = {
    produtividade: 87,
    pontualidade: 95,
    qualidade: 92,
    colaboracao: 89,
    inovacao: 78,
    comunicacao: 85,
  }

  const insights = [
    {
      type: "success",
      title: "Excelente Pontualidade",
      description: "Você mantém 95% de pontualidade, acima da média da empresa (88%)",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      type: "warning",
      title: "Oportunidade de Melhoria",
      description: "Sua pontuação em inovação pode ser melhorada com mais participação em projetos criativos",
      icon: AlertCircle,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
    {
      type: "info",
      title: "Tendência Positiva",
      description: "Sua produtividade aumentou 12% nos últimos 3 meses",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
  ]

  const goals = [
    { title: "Concluir Curso de Liderança", progress: 75, deadline: "15/03/2024" },
    { title: "Melhorar Score de Inovação", progress: 45, deadline: "30/04/2024" },
    { title: "Participar de 5 Projetos", progress: 60, deadline: "31/05/2024" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Análise Pessoal</h1>
            <p className="text-muted-foreground">
              Insights inteligentes sobre seu desempenho e desenvolvimento profissional
            </p>
          </div>
          <Badge className="bg-purple-100 text-purple-800 w-fit">
            <Brain className="h-4 w-4 mr-2" />
            IA Analytics
          </Badge>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(performanceData).map(([key, value]) => (
            <Card key={key}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium capitalize">{key}</span>
                  <span className="text-2xl font-bold">{value}%</span>
                </div>
                <Progress value={value} className="h-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  {value >= 90 ? "Excelente" : value >= 80 ? "Muito Bom" : value >= 70 ? "Bom" : "Precisa Melhorar"}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Insights da IA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.map((insight, idx) => {
                const IconComponent = insight.icon
                return (
                  <div key={idx} className="flex gap-4 p-4 rounded-lg border">
                    <div className={`p-2 rounded-lg ${insight.bgColor}`}>
                      <IconComponent className={`h-5 w-5 ${insight.color}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">{insight.title}</h4>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Goals Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Metas Pessoais
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {goals.map((goal, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{goal.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Prazo: {goal.deadline}</span>
                      <Badge
                        variant={goal.progress >= 80 ? "default" : goal.progress >= 50 ? "secondary" : "destructive"}
                      >
                        {goal.progress}%
                      </Badge>
                    </div>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Analytics Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Evolução Mensal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {["Janeiro", "Fevereiro", "Março"].map((month, idx) => (
                  <div key={month} className="flex items-center justify-between">
                    <span className="text-sm">{month}</span>
                    <div className="flex items-center gap-2">
                      <Progress value={75 + idx * 5} className="w-20" />
                      <span className="text-sm font-medium">{75 + idx * 5}%</span>
                    </div>
                  </div>
                ))}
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
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gold-100 rounded-full flex items-center justify-center">
                    <Award className="h-4 w-4 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-medium">Funcionário do Mês</p>
                    <p className="text-xs text-muted-foreground">Fevereiro 2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Colaborador Exemplar</p>
                    <p className="text-xs text-muted-foreground">Janeiro 2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">100% Pontualidade</p>
                    <p className="text-xs text-muted-foreground">Dezembro 2023</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

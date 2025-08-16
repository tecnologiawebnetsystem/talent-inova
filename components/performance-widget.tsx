"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Target, Trophy, Star, ChevronRight, Plus, Award, BookOpen } from "lucide-react"

export function PerformanceWidget() {
  const [isExpanded, setIsExpanded] = useState(false)

  const goals = [
    { title: "Concluir 3 projetos", progress: 67, status: "on-track" },
    { title: "Certificação React", progress: 85, status: "ahead" },
    { title: "Mentorar 2 júniors", progress: 50, status: "on-track" },
  ]

  const topPerformers = [
    { name: "Ana Silva", score: 9.8, dept: "Dev" },
    { name: "Carlos Santos", score: 9.5, dept: "Design" },
    { name: "Maria Costa", score: 9.3, dept: "Marketing" },
  ]

  if (!isExpanded) {
    return (
      <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setIsExpanded(true)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Target className="h-4 w-4 text-emerald-600" />
            Performance - Média
          </CardTitle>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">8.7</div>
          <p className="text-xs text-muted-foreground">
            <span className="text-emerald-600">87%</span> metas atingidas
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Trophy className="h-3 w-3 text-yellow-600" />
            <span className="text-xs">92% engajamento</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5 text-emerald-600" />
          Gestão de Desempenho
        </CardTitle>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setIsExpanded(false)}>
            Minimizar
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-3 w-3" />
            Nova Avaliação
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* KPIs Resumidos */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-600">8.7</div>
            <div className="text-xs text-muted-foreground">Performance</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">87%</div>
            <div className="text-xs text-muted-foreground">Metas</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">92%</div>
            <div className="text-xs text-muted-foreground">Engajamento</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">234h</div>
            <div className="text-xs text-muted-foreground">Treinamento</div>
          </div>
        </div>

        {/* Suas Metas */}
        <div>
          <h4 className="font-medium mb-3">Suas Metas (Q1 2024)</h4>
          <div className="space-y-2">
            {goals.map((goal, index) => (
              <div key={index} className="flex items-center justify-between p-2 border rounded">
                <div className="flex-1">
                  <div className="text-sm font-medium">{goal.title}</div>
                  <Progress value={goal.progress} className="h-1 mt-1" />
                </div>
                <div className="flex items-center gap-2 ml-3">
                  <span className="text-xs">{goal.progress}%</span>
                  <Badge
                    size="sm"
                    variant={
                      goal.status === "ahead" ? "default" : goal.status === "on-track" ? "secondary" : "destructive"
                    }
                  >
                    {goal.status === "ahead" ? "Adiantado" : goal.status === "on-track" ? "No Prazo" : "Atrasado"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers */}
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <Trophy className="h-4 w-4 text-yellow-600" />
            Top Performers
          </h4>
          <div className="space-y-2">
            {topPerformers.map((performer, index) => (
              <div key={index} className="flex items-center justify-between p-2 border rounded">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      index === 0 ? "bg-yellow-100 text-yellow-700" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <Avatar className="w-6 h-6">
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
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  <span className="text-sm font-bold">{performer.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="flex gap-2 pt-2 border-t">
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <Star className="h-3 w-3" />
            Avaliações
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <Award className="h-3 w-3" />
            Conquistas
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <BookOpen className="h-3 w-3" />
            Desenvolvimento
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

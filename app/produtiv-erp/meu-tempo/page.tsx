"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, Square, Clock, Activity, Target, TrendingUp } from "lucide-react"

export default function MeuTempoPage() {
  const [isTracking, setIsTracking] = useState(false)
  const [currentTime, setCurrentTime] = useState("00:00:00")
  const [currentActivity, setCurrentActivity] = useState("Desenvolvimento de Software")

  useEffect(() => {
    const interval = setInterval(() => {
      if (isTracking) {
        const now = new Date()
        setCurrentTime(now.toLocaleTimeString())
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [isTracking])

  const handleStartStop = () => {
    setIsTracking(!isTracking)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Meu Tempo</h1>
          <p className="text-gray-600">Controle seu tempo de trabalho e produtividade</p>
        </div>

        {/* Timer Principal */}
        <Card className="border-primary/20">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Timer Ativo</CardTitle>
            <CardDescription>Atividade atual: {currentActivity}</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="text-6xl font-mono font-bold text-primary">{currentTime}</div>
            <div className="flex justify-center gap-4">
              <Button
                onClick={handleStartStop}
                size="lg"
                className={isTracking ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}
              >
                {isTracking ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" />
                    Pausar
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Iniciar
                  </>
                )}
              </Button>
              <Button variant="outline" size="lg">
                <Square className="w-5 h-5 mr-2" />
                Parar
              </Button>
            </div>
            <Badge variant={isTracking ? "default" : "secondary"} className="text-sm">
              {isTracking ? "Monitoramento Ativo" : "Pausado"}
            </Badge>
          </CardContent>
        </Card>

        {/* Estatísticas do Dia */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tempo Hoje</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7h 32m</div>
              <p className="text-xs text-muted-foreground">+2h em relação a ontem</p>
              <Progress value={94} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Produtividade</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">+5% em relação à média</p>
              <Progress value={87} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Meta Diária</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94%</div>
              <p className="text-xs text-muted-foreground">32min restantes</p>
              <Progress value={94} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        {/* Atividades Recentes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Atividades Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { activity: "Desenvolvimento de Software", time: "2h 15m", status: "Concluída" },
                { activity: "Reunião de Equipe", time: "1h 30m", status: "Concluída" },
                { activity: "Análise de Requisitos", time: "45m", status: "Em Andamento" },
                { activity: "Documentação", time: "30m", status: "Pausada" },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{item.activity}</p>
                    <p className="text-sm text-gray-600">{item.time}</p>
                  </div>
                  <Badge
                    variant={
                      item.status === "Concluída" ? "default" : item.status === "Em Andamento" ? "secondary" : "outline"
                    }
                  >
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

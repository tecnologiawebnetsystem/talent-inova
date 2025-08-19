"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import {
  Play,
  Pause,
  Square,
  Clock,
  Camera,
  Shield,
  BarChart3,
  Users,
  Settings,
  AlertTriangle,
  CheckCircle,
  Eye,
  Activity,
  Timer,
  Target,
  TrendingUp,
  Monitor,
  MousePointer,
  Wifi,
  WifiOff,
} from "lucide-react"

export default function ProdutivERPPage() {
  const { user, hasPermission } = useAuth()
  const [isTracking, setIsTracking] = useState(false)
  const [currentActivity, setCurrentActivity] = useState<string | null>(null)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [screenshots, setScreenshots] = useState(0)
  const [isOnline, setIsOnline] = useState(true)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTracking) {
      interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTracking])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const mockData = {
    admin: {
      totalEmployees: 156,
      activeTracking: 89,
      avgProductivity: 87,
      screenshotsToday: 2340,
      suspiciousActivity: 3,
      projectsActive: 24,
    },
    manager: {
      teamMembers: 12,
      activeTracking: 8,
      avgProductivity: 91,
      screenshotsToday: 180,
      suspiciousActivity: 1,
      projectsActive: 6,
    },
    employee: {
      todayHours: 6.5,
      productivity: 94,
      screenshotsToday: 15,
      currentStreak: 5,
      tasksCompleted: 8,
      activitiesLogged: 12,
    },
  }

  const data = mockData[user?.role as keyof typeof mockData] || mockData.employee

  if (hasPermission("admin") || hasPermission("manager")) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">ProdutivERP</h1>
              <p className="text-muted-foreground">Sistema de Monitoramento de Produtividade</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-accent text-accent-foreground">
                <Activity className="w-3 h-3 mr-1" />
                Sistema Ativo
              </Badge>
              <Button>
                <Settings className="w-4 h-4 mr-2" />
                Configurações
              </Button>
            </div>
          </div>

          {/* KPIs Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {hasPermission("admin") ? "Total de Funcionários" : "Membros da Equipe"}
                </CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">
                  {hasPermission("admin") ? data.totalEmployees : data.teamMembers}
                </div>
                <p className="text-xs text-muted-foreground">+2 novos esta semana</p>
              </CardContent>
            </Card>

            <Card className="border-accent/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rastreamento Ativo</CardTitle>
                <Activity className="h-4 w-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">{data.activeTracking}</div>
                <p className="text-xs text-muted-foreground">
                  {Math.round(
                    (data.activeTracking / (hasPermission("admin") ? data.totalEmployees : data.teamMembers)) * 100,
                  )}
                  % online agora
                </p>
              </CardContent>
            </Card>

            <Card className="border-chart-1/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Produtividade Média</CardTitle>
                <TrendingUp className="h-4 w-4 text-chart-1" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-1">{data.avgProductivity}%</div>
                <Progress value={data.avgProductivity} className="mt-2" />
              </CardContent>
            </Card>

            <Card className="border-chart-4/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Screenshots Hoje</CardTitle>
                <Camera className="h-4 w-4 text-chart-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-4">{data.screenshotsToday}</div>
                <p className="text-xs text-muted-foreground">+12% vs ontem</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              <TabsTrigger value="monitoring">Monitoramento</TabsTrigger>
              <TabsTrigger value="reports">Relatórios</TabsTrigger>
              <TabsTrigger value="settings">Configurações</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-destructive" />
                      Alertas de Segurança
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-destructive/10 rounded-lg">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="w-4 h-4 text-destructive" />
                        <div>
                          <p className="font-medium text-sm">Atividade Suspeita Detectada</p>
                          <p className="text-xs text-muted-foreground">João Silva - Possível uso de bot</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-1" />
                        Ver
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-4 h-4 text-accent" />
                        <div>
                          <p className="font-medium text-sm">Sistema Funcionando Normalmente</p>
                          <p className="text-xs text-muted-foreground">Todos os módulos operacionais</p>
                        </div>
                      </div>
                      <Badge variant="secondary">OK</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      Estatísticas em Tempo Real
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Funcionários Ativos</span>
                        <span className="font-medium">
                          {data.activeTracking}/{hasPermission("admin") ? data.totalEmployees : data.teamMembers}
                        </span>
                      </div>
                      <Progress
                        value={
                          (data.activeTracking / (hasPermission("admin") ? data.totalEmployees : data.teamMembers)) *
                          100
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Produtividade Geral</span>
                        <span className="font-medium">{data.avgProductivity}%</span>
                      </div>
                      <Progress value={data.avgProductivity} />
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{data.projectsActive}</div>
                        <div className="text-xs text-muted-foreground">Projetos Ativos</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent">{data.suspiciousActivity}</div>
                        <div className="text-xs text-muted-foreground">Alertas Hoje</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="monitoring" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Monitoramento em Tempo Real</CardTitle>
                  <CardDescription>Visualize a atividade de todos os usuários em tempo real</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Monitor className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Interface de monitoramento em tempo real será implementada aqui</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Relatórios de Produtividade</CardTitle>
                  <CardDescription>Gere relatórios detalhados sobre o desempenho da equipe</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Sistema de relatórios será implementado aqui</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Configurações do Sistema</CardTitle>
                  <CardDescription>
                    Configure intervalos de captura, bloqueios e políticas de monitoramento
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Painel de configurações será implementado aqui</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">ProdutivERP</h1>
            <p className="text-muted-foreground">Meu Controle de Produtividade</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={isOnline ? "default" : "destructive"} className="gap-1">
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {isOnline ? "Online" : "Offline"}
            </Badge>
          </div>
        </div>

        {/* Time Tracking Control */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Timer className="w-5 h-5 text-primary" />
              Controle de Tempo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-mono font-bold text-primary mb-2">{formatTime(timeElapsed)}</div>
              <p className="text-sm text-muted-foreground">
                {currentActivity ? `Trabalhando em: ${currentActivity}` : "Nenhuma atividade selecionada"}
              </p>
            </div>

            <div className="flex justify-center gap-2">
              <Button
                onClick={() => setIsTracking(!isTracking)}
                variant={isTracking ? "destructive" : "default"}
                className="gap-2"
              >
                {isTracking ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pausar
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Iniciar
                  </>
                )}
              </Button>
              <Button
                onClick={() => {
                  setIsTracking(false)
                  setTimeElapsed(0)
                  setCurrentActivity(null)
                }}
                variant="outline"
                className="gap-2"
              >
                <Square className="w-4 h-4" />
                Parar
              </Button>
            </div>

            {!currentActivity && (
              <div className="p-4 bg-muted/50 rounded-lg text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Selecione uma atividade para começar o rastreamento
                </p>
                <Button variant="outline" size="sm">
                  Escolher Atividade
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Employee Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Horas Hoje</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{data.todayHours}h</div>
              <p className="text-xs text-muted-foreground">Meta: 8h diárias</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Produtividade</CardTitle>
              <Target className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{data.productivity}%</div>
              <Progress value={data.productivity} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sequência</CardTitle>
              <TrendingUp className="h-4 w-4 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-1">{data.currentStreak}</div>
              <p className="text-xs text-muted-foreground">dias consecutivos</p>
            </CardContent>
          </Card>
        </div>

        {/* Activity Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Resumo de Atividades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{data.tasksCompleted}</div>
                <div className="text-xs text-muted-foreground">Tarefas Concluídas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{data.activitiesLogged}</div>
                <div className="text-xs text-muted-foreground">Atividades Registradas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-chart-1">{screenshots}</div>
                <div className="text-xs text-muted-foreground">Screenshots</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-chart-4">0</div>
                <div className="text-xs text-muted-foreground">Alertas</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent" />
              Status do Sistema
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-sm">Monitoramento Ativo</span>
              </div>
              <Badge variant="secondary">Funcionando</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Camera className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Captura de Tela</span>
              </div>
              <Badge variant="outline">Configurado</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <MousePointer className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Detecção Anti-Burla</span>
              </div>
              <Badge variant="outline">Ativo</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

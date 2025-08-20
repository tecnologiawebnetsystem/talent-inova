"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import { Play, Pause, Square, Clock, Activity, Coffee, Target, TrendingUp, Calendar, BarChart3 } from "lucide-react"

interface TimeEntry {
  id: string
  startTime: Date
  endTime?: Date
  duration: number
  activity: string
  project?: string
  category: string
  productivity: number
  mouseActivity: number
  keyboardActivity: number
  activeWindow: string
  isIdle: boolean
  screenshots: number
}

interface ActivityPattern {
  windowTitle: string
  category: string
  productivity: number
}

interface TrackerSettings {
  autoStart: boolean
  idleThreshold: number // minutes
  trackMouse: boolean
  trackKeyboard: boolean
  trackActiveWindow: boolean
  categorizeAutomatically: boolean
  minSessionDuration: number // minutes
}

export function TimeTracker() {
  const { user } = useAuth()
  const [isTracking, setIsTracking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [currentSession, setCurrentSession] = useState<TimeEntry | null>(null)
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([])
  const [currentActivity, setCurrentActivity] = useState("")
  const [currentProject, setCurrentProject] = useState("")
  const [elapsedTime, setElapsedTime] = useState(0)
  const [idleTime, setIdleTime] = useState(0)
  const [isIdle, setIsIdle] = useState(false)
  const [mouseActivity, setMouseActivity] = useState(0)
  const [keyboardActivity, setKeyboardActivity] = useState(0)
  const [activeWindow, setActiveWindow] = useState("InovaERP - ProdutivERP")
  const [productivity, setProductivity] = useState(0)

  const [settings, setSettings] = useState<TrackerSettings>({
    autoStart: true,
    idleThreshold: 5,
    trackMouse: true,
    trackKeyboard: true,
    trackActiveWindow: true,
    categorizeAutomatically: true,
    minSessionDuration: 1,
  })

  const intervalRef = useRef<NodeJS.Timeout>()
  const idleIntervalRef = useRef<NodeJS.Timeout>()
  const activityIntervalRef = useRef<NodeJS.Timeout>()
  const lastActivityRef = useRef<Date>(new Date())

  // Activity patterns for automatic categorization
  const activityPatterns: ActivityPattern[] = [
    { windowTitle: "InovaERP", category: "Trabalho", productivity: 90 },
    { windowTitle: "Gmail", category: "Comunicação", productivity: 70 },
    { windowTitle: "WhatsApp", category: "Comunicação", productivity: 60 },
    { windowTitle: "YouTube", category: "Entretenimento", productivity: 20 },
    { windowTitle: "Facebook", category: "Redes Sociais", productivity: 30 },
    { windowTitle: "LinkedIn", category: "Networking", productivity: 75 },
    { windowTitle: "Slack", category: "Comunicação", productivity: 80 },
    { windowTitle: "Teams", category: "Reuniões", productivity: 85 },
    { windowTitle: "Excel", category: "Trabalho", productivity: 95 },
    { windowTitle: "Word", category: "Trabalho", productivity: 90 },
    { windowTitle: "PowerPoint", category: "Trabalho", productivity: 85 },
  ]

  // Detect activity based on mouse and keyboard events
  const detectActivity = useCallback(() => {
    if (!settings.trackMouse && !settings.trackKeyboard) return

    const handleActivity = () => {
      lastActivityRef.current = new Date()
      setIdleTime(0)
      setIsIdle(false)

      // Increment activity counters
      setMouseActivity((prev) => prev + 1)
      setKeyboardActivity((prev) => prev + 1)
    }

    if (settings.trackMouse) {
      document.addEventListener("mousemove", handleActivity)
      document.addEventListener("click", handleActivity)
    }

    if (settings.trackKeyboard) {
      document.addEventListener("keypress", handleActivity)
    }

    return () => {
      document.removeEventListener("mousemove", handleActivity)
      document.removeEventListener("click", handleActivity)
      document.removeEventListener("keypress", handleActivity)
    }
  }, [settings.trackMouse, settings.trackKeyboard])

  // Categorize activity automatically
  const categorizeActivity = useCallback(
    (windowTitle: string) => {
      if (!settings.categorizeAutomatically) return { category: "Não Categorizado", productivity: 50 }

      const pattern = activityPatterns.find((p) => windowTitle.toLowerCase().includes(p.windowTitle.toLowerCase()))
      return pattern
        ? { category: pattern.category, productivity: pattern.productivity }
        : { category: "Outros", productivity: 50 }
    },
    [settings.categorizeAutomatically],
  )

  // Start tracking
  const startTracking = useCallback(() => {
    const now = new Date()
    const session: TimeEntry = {
      id: `session-${Date.now()}`,
      startTime: now,
      duration: 0,
      activity: currentActivity || "Atividade Geral",
      project: currentProject,
      category: categorizeActivity(activeWindow).category,
      productivity: categorizeActivity(activeWindow).productivity,
      mouseActivity: 0,
      keyboardActivity: 0,
      activeWindow,
      isIdle: false,
      screenshots: 0,
    }

    setCurrentSession(session)
    setIsTracking(true)
    setIsPaused(false)
    setElapsedTime(0)
    setMouseActivity(0)
    setKeyboardActivity(0)

    // Start intervals
    intervalRef.current = setInterval(() => {
      setElapsedTime((prev) => prev + 1)
    }, 1000)

    idleIntervalRef.current = setInterval(() => {
      const timeSinceActivity = (Date.now() - lastActivityRef.current.getTime()) / 1000 / 60
      if (timeSinceActivity >= settings.idleThreshold) {
        setIsIdle(true)
        setIdleTime(Math.floor(timeSinceActivity))
      }
    }, 30000) // Check every 30 seconds

    activityIntervalRef.current = setInterval(() => {
      // Update productivity based on activity
      const mouseScore = Math.min(mouseActivity / 10, 100)
      const keyboardScore = Math.min(keyboardActivity / 5, 100)
      const activityScore = (mouseScore + keyboardScore) / 2
      const windowScore = categorizeActivity(activeWindow).productivity
      const finalScore = activityScore * 0.3 + windowScore * 0.7

      setProductivity(Math.round(finalScore))
    }, 60000) // Update every minute
  }, [
    currentActivity,
    currentProject,
    activeWindow,
    categorizeActivity,
    settings.idleThreshold,
    mouseActivity,
    keyboardActivity,
  ])

  // Pause tracking
  const pauseTracking = useCallback(() => {
    setIsPaused(true)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }, [])

  // Resume tracking
  const resumeTracking = useCallback(() => {
    setIsPaused(false)
    intervalRef.current = setInterval(() => {
      setElapsedTime((prev) => prev + 1)
    }, 1000)
  }, [])

  // Stop tracking
  const stopTracking = useCallback(() => {
    if (!currentSession) return

    const endTime = new Date()
    const duration = Math.floor((endTime.getTime() - currentSession.startTime.getTime()) / 1000)

    // Only save sessions longer than minimum duration
    if (duration >= settings.minSessionDuration * 60) {
      const completedSession: TimeEntry = {
        ...currentSession,
        endTime,
        duration,
        productivity,
        mouseActivity,
        keyboardActivity,
        isIdle,
      }

      setTimeEntries((prev) => [completedSession, ...prev.slice(0, 49)]) // Keep last 50 entries

      // Save to localStorage for offline support
      if (typeof window !== "undefined") {
        const savedEntries = JSON.parse(localStorage.getItem("time-entries") || "[]")
        savedEntries.unshift(completedSession)
        localStorage.setItem("time-entries", JSON.stringify(savedEntries.slice(0, 100)))
      }
    }

    // Clear intervals
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (idleIntervalRef.current) clearInterval(idleIntervalRef.current)
    if (activityIntervalRef.current) clearInterval(activityIntervalRef.current)

    // Reset state
    setIsTracking(false)
    setIsPaused(false)
    setCurrentSession(null)
    setElapsedTime(0)
    setIdleTime(0)
    setIsIdle(false)
    setMouseActivity(0)
    setKeyboardActivity(0)
    setProductivity(0)
  }, [currentSession, settings.minSessionDuration, productivity, mouseActivity, keyboardActivity, isIdle])

  // Load saved entries on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedEntries = JSON.parse(localStorage.getItem("time-entries") || "[]")
      setTimeEntries(
        savedEntries.map((entry: any) => ({
          ...entry,
          startTime: new Date(entry.startTime),
          endTime: entry.endTime ? new Date(entry.endTime) : undefined,
        })),
      )
    }
  }, [])

  // Setup activity detection
  useEffect(() => {
    const cleanup = detectActivity()
    return cleanup
  }, [detectActivity])

  // Auto-start if enabled
  useEffect(() => {
    if (settings.autoStart && !isTracking) {
      // Auto-start after 30 seconds of activity
      const timer = setTimeout(() => {
        if (!isTracking) {
          startTracking()
        }
      }, 30000)
      return () => clearTimeout(timer)
    }
  }, [settings.autoStart, isTracking, startTracking])

  // Format time display
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  // Calculate daily stats
  const todayEntries = timeEntries.filter((entry) => entry.startTime.toDateString() === new Date().toDateString())
  const todayTotal = todayEntries.reduce((acc, entry) => acc + entry.duration, 0)
  const todayAvgProductivity =
    todayEntries.length > 0
      ? Math.round(todayEntries.reduce((acc, entry) => acc + entry.productivity, 0) / todayEntries.length)
      : 0

  return (
    <div className="space-y-6">
      {/* Main Timer */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Rastreamento Automático de Tempo
            <Badge variant={isTracking ? "default" : "secondary"}>
              {isTracking ? (isPaused ? "Pausado" : "Ativo") : "Inativo"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Timer Display */}
          <div className="text-center">
            <div className="text-4xl font-mono font-bold text-primary mb-2">{formatTime(elapsedTime)}</div>
            <p className="text-sm text-muted-foreground">
              {currentSession?.activity || "Nenhuma atividade selecionada"}
            </p>
            {isIdle && (
              <Badge variant="destructive" className="mt-2">
                <Coffee className="w-3 h-3 mr-1" />
                Inativo há {idleTime} min
              </Badge>
            )}
          </div>

          {/* Activity Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Atividade Atual</Label>
              <Select value={currentActivity} onValueChange={setCurrentActivity}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma atividade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desenvolvimento">Desenvolvimento</SelectItem>
                  <SelectItem value="reuniao">Reunião</SelectItem>
                  <SelectItem value="documentacao">Documentação</SelectItem>
                  <SelectItem value="email">E-mail</SelectItem>
                  <SelectItem value="planejamento">Planejamento</SelectItem>
                  <SelectItem value="suporte">Suporte</SelectItem>
                  <SelectItem value="treinamento">Treinamento</SelectItem>
                  <SelectItem value="outros">Outros</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Projeto</Label>
              <Select value={currentProject} onValueChange={setCurrentProject}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um projeto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inovaerp">InovaERP</SelectItem>
                  <SelectItem value="produtiv-erp">ProdutivERP</SelectItem>
                  <SelectItem value="mobile-app">App Mobile</SelectItem>
                  <SelectItem value="integracao">Integração</SelectItem>
                  <SelectItem value="manutencao">Manutenção</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex justify-center gap-2">
            {!isTracking ? (
              <Button onClick={startTracking} className="gap-2">
                <Play className="w-4 h-4" />
                Iniciar Rastreamento
              </Button>
            ) : (
              <>
                {!isPaused ? (
                  <Button onClick={pauseTracking} variant="outline" className="gap-2 bg-transparent">
                    <Pause className="w-4 h-4" />
                    Pausar
                  </Button>
                ) : (
                  <Button onClick={resumeTracking} className="gap-2">
                    <Play className="w-4 h-4" />
                    Retomar
                  </Button>
                )}
                <Button onClick={stopTracking} variant="destructive" className="gap-2">
                  <Square className="w-4 h-4" />
                  Parar
                </Button>
              </>
            )}
          </div>

          {/* Real-time Stats */}
          {isTracking && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{productivity}%</div>
                <div className="text-xs text-muted-foreground">Produtividade</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-chart-1">{mouseActivity}</div>
                <div className="text-xs text-muted-foreground">Atividade Mouse</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-chart-2">{keyboardActivity}</div>
                <div className="text-xs text-muted-foreground">Atividade Teclado</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-chart-3">{categorizeActivity(activeWindow).category}</div>
                <div className="text-xs text-muted-foreground">Categoria</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Daily Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tempo Hoje</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{formatTime(todayTotal)}</div>
            <p className="text-xs text-muted-foreground">{todayEntries.length} sessões registradas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Produtividade Média</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{todayAvgProductivity}%</div>
            <Progress value={todayAvgProductivity} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meta Diária</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-1">8h</div>
            <Progress value={(todayTotal / (8 * 3600)) * 100} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Configurações de Rastreamento
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Início Automático</Label>
                <p className="text-sm text-muted-foreground">Iniciar rastreamento automaticamente</p>
              </div>
              <Switch
                checked={settings.autoStart}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, autoStart: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Rastrear Mouse</Label>
                <p className="text-sm text-muted-foreground">Detectar atividade do mouse</p>
              </div>
              <Switch
                checked={settings.trackMouse}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, trackMouse: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Rastrear Teclado</Label>
                <p className="text-sm text-muted-foreground">Detectar atividade do teclado</p>
              </div>
              <Switch
                checked={settings.trackKeyboard}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, trackKeyboard: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Categorização Automática</Label>
                <p className="text-sm text-muted-foreground">Categorizar atividades automaticamente</p>
              </div>
              <Switch
                checked={settings.categorizeAutomatically}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, categorizeAutomatically: checked }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Entries */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Sessões Recentes
          </CardTitle>
        </CardHeader>
        <CardContent>
          {timeEntries.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhuma sessão registrada ainda</p>
            </div>
          ) : (
            <div className="space-y-3">
              {timeEntries.slice(0, 5).map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <div>
                      <p className="font-medium">{entry.activity}</p>
                      <p className="text-sm text-muted-foreground">
                        {entry.startTime.toLocaleString()} • {entry.category}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatTime(entry.duration)}</p>
                    <Badge variant="outline" className="text-xs">
                      {entry.productivity}% produtivo
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

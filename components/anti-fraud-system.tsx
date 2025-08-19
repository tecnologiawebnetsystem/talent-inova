"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { Shield, AlertTriangle, Activity, Ban, CheckCircle, XCircle, Settings, BarChart3, Users } from "lucide-react"

interface FraudDetectionRule {
  id: string
  name: string
  description: string
  type: "behavior" | "location" | "device" | "activity" | "time"
  enabled: boolean
  severity: "low" | "medium" | "high" | "critical"
  threshold: number
  action: "warn" | "block" | "review"
  parameters: Record<string, any>
}

interface FraudAlert {
  id: string
  userId: string
  userName: string
  ruleId: string
  ruleName: string
  severity: "low" | "medium" | "high" | "critical"
  description: string
  timestamp: Date
  status: "active" | "reviewed" | "dismissed" | "resolved"
  evidence: {
    screenshots: string[]
    activityData: any
    locationData: any
    deviceInfo: any
  }
  reviewedBy?: string
  reviewNotes?: string
}

interface UserBehaviorPattern {
  userId: string
  mouseMovements: number[]
  keystrokes: number[]
  activeWindows: string[]
  idlePeriods: number[]
  workingHours: { start: string; end: string }[]
  locationHistory: { lat: number; lng: number; timestamp: Date }[]
  deviceFingerprint: string
  suspiciousActivities: number
  riskScore: number
}

export function AntiFraudSystem() {
  const { user, hasPermission } = useAuth()
  const [activeTab, setActiveTab] = useState("dashboard")
  const [alerts, setAlerts] = useState<FraudAlert[]>([])
  const [rules, setRules] = useState<FraudDetectionRule[]>([])
  const [userPatterns, setUserPatterns] = useState<UserBehaviorPattern[]>([])
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [realTimeData, setRealTimeData] = useState({
    activeSessions: 0,
    suspiciousActivities: 0,
    blockedAttempts: 0,
    riskScore: 0,
  })

  const monitoringIntervalRef = useRef<NodeJS.Timeout>()

  // Initialize fraud detection rules
  useEffect(() => {
    const defaultRules: FraudDetectionRule[] = [
      {
        id: "multiple-sessions",
        name: "Múltiplas Sessões",
        description: "Detecta quando um usuário tenta iniciar múltiplas sessões simultaneamente",
        type: "behavior",
        enabled: true,
        severity: "high",
        threshold: 1,
        action: "block",
        parameters: { maxSessions: 1, checkInterval: 30 },
      },
      {
        id: "suspicious-mouse",
        name: "Movimento de Mouse Suspeito",
        description: "Detecta padrões artificiais de movimento do mouse",
        type: "activity",
        enabled: true,
        severity: "medium",
        threshold: 80,
        action: "warn",
        parameters: { patternThreshold: 0.9, minSamples: 100 },
      },
      {
        id: "keyboard-automation",
        name: "Automação de Teclado",
        description: "Detecta digitação automatizada ou muito regular",
        type: "activity",
        enabled: true,
        severity: "high",
        threshold: 90,
        action: "review",
        parameters: { regularityThreshold: 0.95, minKeystrokes: 50 },
      },
      {
        id: "location-spoofing",
        name: "Falsificação de Localização",
        description: "Detecta mudanças impossíveis de localização",
        type: "location",
        enabled: true,
        severity: "critical",
        threshold: 100,
        action: "block",
        parameters: { maxSpeedKmh: 200, checkInterval: 300 },
      },
      {
        id: "unusual-hours",
        name: "Horários Incomuns",
        description: "Detecta atividade fora do horário normal de trabalho",
        type: "time",
        enabled: true,
        severity: "low",
        threshold: 50,
        action: "warn",
        parameters: { workStart: "08:00", workEnd: "18:00" },
      },
      {
        id: "idle-simulation",
        name: "Simulação de Atividade",
        description: "Detecta tentativas de simular atividade durante períodos de inatividade",
        type: "behavior",
        enabled: true,
        severity: "high",
        threshold: 85,
        action: "block",
        parameters: { idleThreshold: 300, activityThreshold: 10 },
      },
      {
        id: "screenshot-manipulation",
        name: "Manipulação de Screenshots",
        description: "Detecta tentativas de manipular ou bloquear capturas de tela",
        type: "device",
        enabled: true,
        severity: "critical",
        threshold: 100,
        action: "block",
        parameters: { failureThreshold: 3, checkInterval: 60 },
      },
    ]

    setRules(defaultRules)
  }, [])

  // Mock alerts data
  useEffect(() => {
    const mockAlerts: FraudAlert[] = [
      {
        id: "alert-1",
        userId: "user-1",
        userName: "João Silva",
        ruleId: "multiple-sessions",
        ruleName: "Múltiplas Sessões",
        severity: "high",
        description: "Usuário tentou iniciar 3 sessões simultâneas",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        status: "active",
        evidence: {
          screenshots: [],
          activityData: { sessions: 3, ips: ["192.168.1.100", "192.168.1.101", "10.0.0.50"] },
          locationData: null,
          deviceInfo: { userAgent: "Chrome/120.0", fingerprint: "abc123" },
        },
      },
      {
        id: "alert-2",
        userId: "user-2",
        userName: "Maria Santos",
        ruleId: "suspicious-mouse",
        ruleName: "Movimento de Mouse Suspeito",
        severity: "medium",
        description: "Padrão de movimento muito regular detectado",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        status: "reviewed",
        evidence: {
          screenshots: ["/screenshots/evidence1.png"],
          activityData: { mousePattern: "circular", regularity: 0.95 },
          locationData: null,
          deviceInfo: { userAgent: "Chrome/120.0", fingerprint: "def456" },
        },
        reviewedBy: "admin",
        reviewNotes: "Falso positivo - usuário estava fazendo design",
      },
      {
        id: "alert-3",
        userId: "user-3",
        userName: "Pedro Lima",
        ruleId: "location-spoofing",
        ruleName: "Falsificação de Localização",
        severity: "critical",
        description: "Mudança de localização impossível detectada",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        status: "active",
        evidence: {
          screenshots: [],
          activityData: null,
          locationData: {
            previous: { lat: -23.5505, lng: -46.6333, timestamp: new Date(Date.now() - 65 * 60 * 1000) },
            current: { lat: -22.9068, lng: -43.1729, timestamp: new Date(Date.now() - 60 * 60 * 1000) },
            distance: 357,
            speed: 428,
          },
          deviceInfo: { userAgent: "Chrome/120.0", fingerprint: "ghi789" },
        },
      },
    ]

    setAlerts(mockAlerts)
  }, [])

  // Real-time monitoring
  useEffect(() => {
    if (isMonitoring) {
      monitoringIntervalRef.current = setInterval(() => {
        // Simulate real-time data updates
        setRealTimeData((prev) => ({
          activeSessions: Math.floor(Math.random() * 20) + 10,
          suspiciousActivities: Math.floor(Math.random() * 5),
          blockedAttempts: Math.floor(Math.random() * 3),
          riskScore: Math.floor(Math.random() * 30) + 10,
        }))
      }, 5000)
    } else {
      if (monitoringIntervalRef.current) {
        clearInterval(monitoringIntervalRef.current)
      }
    }

    return () => {
      if (monitoringIntervalRef.current) {
        clearInterval(monitoringIntervalRef.current)
      }
    }
  }, [isMonitoring])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-red-100 text-red-800"
      case "reviewed":
        return "bg-blue-100 text-blue-800"
      case "dismissed":
        return "bg-gray-100 text-gray-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleRuleToggle = (ruleId: string, enabled: boolean) => {
    setRules((prev) => prev.map((rule) => (rule.id === ruleId ? { ...rule, enabled } : rule)))
  }

  const handleAlertAction = (alertId: string, action: "dismiss" | "resolve" | "block") => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId
          ? {
              ...alert,
              status: action === "dismiss" ? "dismissed" : action === "resolve" ? "resolved" : "active",
              reviewedBy: user?.name || "admin",
              reviewNotes: `Ação: ${action}`,
            }
          : alert,
      ),
    )
  }

  const activeAlerts = alerts.filter((alert) => alert.status === "active")
  const criticalAlerts = activeAlerts.filter((alert) => alert.severity === "critical")

  if (!hasPermission("admin") && !hasPermission("manager")) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Shield className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">Acesso Restrito</h3>
          <p className="text-muted-foreground">Você não tem permissão para acessar o sistema anti-burla.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            Sistema Anti-Burla
          </h2>
          <p className="text-muted-foreground">Monitoramento avançado para detectar atividades suspeitas</p>
        </div>
        <div className="flex items-center gap-2">
          <Label>Monitoramento Ativo</Label>
          <Switch checked={isMonitoring} onCheckedChange={setIsMonitoring} />
        </div>
      </div>

      {/* Critical Alerts Banner */}
      {criticalAlerts.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-800">Alertas Críticos Detectados</h3>
                <p className="text-sm text-red-700">
                  {criticalAlerts.length} alerta(s) crítico(s) requer(em) atenção imediata
                </p>
              </div>
              <Button variant="destructive" size="sm">
                Revisar Agora
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Real-time Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sessões Ativas</p>
                <p className="text-2xl font-bold">{realTimeData.activeSessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Atividades Suspeitas</p>
                <p className="text-2xl font-bold">{realTimeData.suspiciousActivities}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <Ban className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tentativas Bloqueadas</p>
                <p className="text-2xl font-bold">{realTimeData.blockedAttempts}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <BarChart3 className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Nível de Risco</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold">{realTimeData.riskScore}%</p>
                  <Progress value={realTimeData.riskScore} className="w-12 h-2" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="alerts">
            Alertas
            {activeAlerts.length > 0 && (
              <Badge variant="destructive" className="ml-2 text-xs">
                {activeAlerts.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="rules">Regras</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoramento</TabsTrigger>
          <TabsTrigger value="reports">Relatórios</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Alertas Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.slice(0, 5).map((alert) => (
                    <div key={alert.id} className="flex items-start gap-3 p-3 border rounded-lg">
                      <div
                        className={`p-1 rounded-full ${
                          alert.severity === "critical"
                            ? "bg-red-100"
                            : alert.severity === "high"
                              ? "bg-orange-100"
                              : alert.severity === "medium"
                                ? "bg-yellow-100"
                                : "bg-blue-100"
                        }`}
                      >
                        <AlertTriangle
                          className={`h-4 w-4 ${
                            alert.severity === "critical"
                              ? "text-red-600"
                              : alert.severity === "high"
                                ? "text-orange-600"
                                : alert.severity === "medium"
                                  ? "text-yellow-600"
                                  : "text-blue-600"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-sm">{alert.ruleName}</p>
                          <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{alert.userName}</p>
                        <p className="text-xs text-muted-foreground">{alert.timestamp.toLocaleString("pt-BR")}</p>
                      </div>
                      <Badge className={getStatusColor(alert.status)}>{alert.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Detection Rules Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Status das Regras
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {rules.slice(0, 6).map((rule) => (
                    <div key={rule.id} className="flex items-center justify-between p-2 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${rule.enabled ? "bg-green-500" : "bg-gray-400"}`} />
                        <div>
                          <p className="font-medium text-sm">{rule.name}</p>
                          <p className="text-xs text-muted-foreground">{rule.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getSeverityColor(rule.severity)}>{rule.severity}</Badge>
                        <Switch
                          checked={rule.enabled}
                          onCheckedChange={(checked) => handleRuleToggle(rule.id, checked)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Risk Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Análise de Risco por Usuário
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "João Silva", risk: 85, alerts: 3, status: "high" },
                  { name: "Maria Santos", risk: 45, alerts: 1, status: "medium" },
                  { name: "Pedro Lima", risk: 92, alerts: 5, status: "critical" },
                  { name: "Ana Costa", risk: 15, alerts: 0, status: "low" },
                ].map((user, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{user.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{user.alerts} alertas</span>
                          <Badge
                            className={
                              user.status === "critical"
                                ? "bg-red-100 text-red-800"
                                : user.status === "high"
                                  ? "bg-orange-100 text-orange-800"
                                  : user.status === "medium"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-green-100 text-green-800"
                            }
                          >
                            {user.risk}%
                          </Badge>
                        </div>
                      </div>
                      <Progress value={user.risk} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Alertas de Segurança
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <Card key={alert.id} className="border-l-4 border-l-red-500">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{alert.ruleName}</h3>
                            <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                            <Badge className={getStatusColor(alert.status)}>{alert.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Usuário: {alert.userName} • {alert.timestamp.toLocaleString("pt-BR")}
                          </p>
                          <p className="text-sm">{alert.description}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAlertAction(alert.id, "dismiss")}
                            disabled={alert.status !== "active"}
                          >
                            Dispensar
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAlertAction(alert.id, "resolve")}
                            disabled={alert.status !== "active"}
                          >
                            Resolver
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleAlertAction(alert.id, "block")}
                            disabled={alert.status !== "active"}
                          >
                            Bloquear
                          </Button>
                        </div>
                      </div>

                      {/* Evidence Details */}
                      <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                        <h4 className="font-medium text-sm mb-2">Evidências:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          {alert.evidence.activityData && (
                            <div>
                              <span className="font-medium">Dados de Atividade:</span>
                              <pre className="text-xs mt-1 p-2 bg-background rounded">
                                {JSON.stringify(alert.evidence.activityData, null, 2)}
                              </pre>
                            </div>
                          )}
                          {alert.evidence.locationData && (
                            <div>
                              <span className="font-medium">Dados de Localização:</span>
                              <pre className="text-xs mt-1 p-2 bg-background rounded">
                                {JSON.stringify(alert.evidence.locationData, null, 2)}
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>

                      {alert.reviewNotes && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm">
                            <span className="font-medium">Revisão por {alert.reviewedBy}:</span> {alert.reviewNotes}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Regras de Detecção
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rules.map((rule) => (
                  <Card key={rule.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{rule.name}</h3>
                            <Badge className={getSeverityColor(rule.severity)}>{rule.severity}</Badge>
                            <Badge variant="outline">{rule.type}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{rule.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={rule.enabled}
                            onCheckedChange={(checked) => handleRuleToggle(rule.id, checked)}
                          />
                          <Button variant="outline" size="sm">
                            <Settings className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Limite:</span>
                          <p>{rule.threshold}%</p>
                        </div>
                        <div>
                          <span className="font-medium">Ação:</span>
                          <p className="capitalize">{rule.action}</p>
                        </div>
                        <div>
                          <span className="font-medium">Status:</span>
                          <div className="flex items-center gap-1">
                            {rule.enabled ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600" />
                            )}
                            <span>{rule.enabled ? "Ativo" : "Inativo"}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Monitoramento em Tempo Real
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Sessões Ativas Monitoradas</h4>
                  {[
                    { user: "João Silva", activity: "Desenvolvimento", risk: 85, location: "São Paulo" },
                    { user: "Maria Santos", activity: "Design", risk: 25, location: "Rio de Janeiro" },
                    { user: "Pedro Lima", activity: "Reunião", risk: 92, location: "Belo Horizonte" },
                  ].map((session, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <div>
                          <p className="font-medium">{session.user}</p>
                          <p className="text-sm text-muted-foreground">{session.activity}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <Progress value={session.risk} className="w-16 h-2" />
                          <span className="text-sm font-medium">{session.risk}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{session.location}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Detecções Recentes</h4>
                  {[
                    { type: "Mouse suspeito", user: "João Silva", time: "2 min atrás", severity: "medium" },
                    { type: "Localização inválida", user: "Pedro Lima", time: "5 min atrás", severity: "critical" },
                    { type: "Múltiplas sessões", user: "Ana Costa", time: "10 min atrás", severity: "high" },
                  ].map((detection, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <AlertTriangle
                        className={`h-4 w-4 ${
                          detection.severity === "critical"
                            ? "text-red-600"
                            : detection.severity === "high"
                              ? "text-orange-600"
                              : "text-yellow-600"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{detection.type}</p>
                        <p className="text-xs text-muted-foreground">
                          {detection.user} • {detection.time}
                        </p>
                      </div>
                      <Badge className={getSeverityColor(detection.severity)}>{detection.severity}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Relatórios de Segurança
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Estatísticas do Período</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">23</div>
                      <div className="text-sm text-muted-foreground">Alertas Críticos</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">45</div>
                      <div className="text-sm text-muted-foreground">Alertas Altos</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">67</div>
                      <div className="text-sm text-muted-foreground">Alertas Médios</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">98%</div>
                      <div className="text-sm text-muted-foreground">Taxa de Detecção</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Usuários com Maior Risco</h4>
                  {[
                    { name: "Pedro Lima", risk: 92, alerts: 8 },
                    { name: "João Silva", risk: 85, alerts: 5 },
                    { name: "Carlos Santos", risk: 78, alerts: 3 },
                    { name: "Ana Costa", risk: 65, alerts: 2 },
                  ].map((user, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.alerts} alertas</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={user.risk} className="w-20 h-2" />
                        <span className="text-sm font-medium">{user.risk}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

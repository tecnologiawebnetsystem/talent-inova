"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  Server,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Cpu,
  HardDrive,
  Users,
  Eye,
  RefreshCw,
  Download,
  Settings,
  Monitor,
  MemoryStick,
  Network,
  Search,
  Bell,
} from "lucide-react"

interface SystemMetrics {
  cpu: number
  memory: number
  disk: number
  network: number
  uptime: string
  activeUsers: number
  totalRequests: number
  errorRate: number
}

interface ServiceStatus {
  name: string
  status: "online" | "offline" | "warning"
  uptime: number
  lastCheck: string
  responseTime: number
  url?: string
}

interface LogEntry {
  id: string
  timestamp: string
  level: "info" | "warning" | "error" | "debug"
  service: string
  message: string
  details?: string
}

interface Alert {
  id: string
  type: "critical" | "warning" | "info"
  title: string
  description: string
  timestamp: string
  resolved: boolean
  service: string
}

export default function MonitoramentoPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [refreshInterval, setRefreshInterval] = useState(30)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [searchLogs, setSearchLogs] = useState("")
  const [filterLevel, setFilterLevel] = useState("all")

  // Mock real-time data
  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    cpu: 68,
    memory: 74,
    disk: 45,
    network: 32,
    uptime: "15d 8h 32m",
    activeUsers: 247,
    totalRequests: 15847,
    errorRate: 0.8,
  })

  const [services, setServices] = useState<ServiceStatus[]>([
    {
      name: "API Gateway",
      status: "online",
      uptime: 99.9,
      lastCheck: "2024-12-15 14:30:25",
      responseTime: 45,
      url: "https://api.servicospro.com",
    },
    {
      name: "Database Primary",
      status: "online",
      uptime: 99.8,
      lastCheck: "2024-12-15 14:30:20",
      responseTime: 12,
    },
    {
      name: "Redis Cache",
      status: "online",
      uptime: 99.9,
      lastCheck: "2024-12-15 14:30:18",
      responseTime: 3,
    },
    {
      name: "File Storage",
      status: "warning",
      uptime: 98.5,
      lastCheck: "2024-12-15 14:29:45",
      responseTime: 156,
    },
    {
      name: "Email Service",
      status: "online",
      uptime: 99.7,
      lastCheck: "2024-12-15 14:30:22",
      responseTime: 89,
    },
    {
      name: "Backup Service",
      status: "offline",
      uptime: 95.2,
      lastCheck: "2024-12-15 14:25:10",
      responseTime: 0,
    },
  ])

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      type: "critical",
      title: "Backup Service Offline",
      description: "O serviço de backup não está respondendo há 5 minutos",
      timestamp: "2024-12-15 14:25:10",
      resolved: false,
      service: "Backup Service",
    },
    {
      id: "2",
      type: "warning",
      title: "High Response Time",
      description: "File Storage com tempo de resposta acima de 150ms",
      timestamp: "2024-12-15 14:20:30",
      resolved: false,
      service: "File Storage",
    },
    {
      id: "3",
      type: "info",
      title: "Scheduled Maintenance",
      description: "Manutenção programada do banco de dados às 02:00",
      timestamp: "2024-12-15 13:45:00",
      resolved: true,
      service: "Database",
    },
  ])

  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: "1",
      timestamp: "2024-12-15 14:30:25",
      level: "info",
      service: "API Gateway",
      message: "Health check completed successfully",
      details: "All endpoints responding normally",
    },
    {
      id: "2",
      timestamp: "2024-12-15 14:30:20",
      level: "error",
      service: "Backup Service",
      message: "Connection timeout",
      details: "Failed to connect to backup server after 30 seconds",
    },
    {
      id: "3",
      timestamp: "2024-12-15 14:30:18",
      level: "warning",
      service: "File Storage",
      message: "High response time detected",
      details: "Response time: 156ms (threshold: 100ms)",
    },
    {
      id: "4",
      timestamp: "2024-12-15 14:30:15",
      level: "info",
      service: "Database",
      message: "Query optimization completed",
      details: "Optimized 15 slow queries, average improvement: 45%",
    },
  ])

  // Performance data for charts
  const performanceData = [
    { time: "14:00", cpu: 45, memory: 62, network: 28 },
    { time: "14:05", cpu: 52, memory: 65, network: 31 },
    { time: "14:10", cpu: 48, memory: 68, network: 29 },
    { time: "14:15", cpu: 61, memory: 71, network: 35 },
    { time: "14:20", cpu: 58, memory: 74, network: 32 },
    { time: "14:25", cpu: 65, memory: 76, network: 38 },
    { time: "14:30", cpu: 68, memory: 74, network: 32 },
  ]

  const moduleUsageData = [
    { name: "CRM", usage: 35, users: 45, color: "#3B82F6" },
    { name: "Financeiro", usage: 28, users: 32, color: "#10B981" },
    { name: "Projetos", usage: 22, users: 28, color: "#F59E0B" },
    { name: "RH", usage: 15, users: 18, color: "#8B5CF6" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-100 text-green-800"
      case "offline":
        return "bg-red-100 text-red-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "offline":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "warning":
        return <Clock className="h-4 w-4 text-yellow-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case "critical":
        return "border-l-red-500 bg-red-50"
      case "warning":
        return "border-l-yellow-500 bg-yellow-50"
      case "info":
        return "border-l-blue-500 bg-blue-50"
      default:
        return "border-l-gray-500 bg-gray-50"
    }
  }

  const getLogLevelColor = (level: string) => {
    switch (level) {
      case "error":
        return "bg-red-100 text-red-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "info":
        return "bg-blue-100 text-blue-800"
      case "debug":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchLogs.toLowerCase()) ||
      log.service.toLowerCase().includes(searchLogs.toLowerCase())
    const matchesLevel = filterLevel === "all" || log.level === filterLevel
    return matchesSearch && matchesLevel
  })

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      setSystemMetrics((prev) => ({
        ...prev,
        cpu: Math.max(0, Math.min(100, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(0, Math.min(100, prev.memory + (Math.random() - 0.5) * 5)),
        network: Math.max(0, Math.min(100, prev.network + (Math.random() - 0.5) * 15)),
        activeUsers: prev.activeUsers + Math.floor((Math.random() - 0.5) * 10),
        totalRequests: prev.totalRequests + Math.floor(Math.random() * 50),
      }))
    }, refreshInterval * 1000)

    return () => clearInterval(interval)
  }, [autoRefresh, refreshInterval])

  const handleRefresh = () => {
    // Simulate data refresh
    console.log("Refreshing system data...")
  }

  const handleResolveAlert = (alertId: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, resolved: true } : alert)))
  }

  const exportLogs = () => {
    console.log("Exporting logs...")
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Centro de Monitoramento</h1>
          <p className="text-muted-foreground">Monitoramento em tempo real da saúde e performance do sistema</p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex items-center gap-2">
            <Label htmlFor="autoRefresh" className="text-sm">
              Auto-refresh
            </Label>
            <Switch id="autoRefresh" checked={autoRefresh} onCheckedChange={setAutoRefresh} />
          </div>
          <Select value={refreshInterval.toString()} onValueChange={(value) => setRefreshInterval(Number(value))}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10s</SelectItem>
              <SelectItem value="30">30s</SelectItem>
              <SelectItem value="60">1min</SelectItem>
              <SelectItem value="300">5min</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Atualizar
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Configurar
          </Button>
        </div>
      </div>

      {/* System Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-blue-600" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">CPU</p>
                <div className="flex items-center gap-2">
                  <Progress value={systemMetrics.cpu} className="flex-1 h-2" />
                  <span className="text-sm font-medium">{systemMetrics.cpu}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <MemoryStick className="h-4 w-4 text-green-600" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Memória</p>
                <div className="flex items-center gap-2">
                  <Progress value={systemMetrics.memory} className="flex-1 h-2" />
                  <span className="text-sm font-medium">{systemMetrics.memory}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-purple-600" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Disco</p>
                <div className="flex items-center gap-2">
                  <Progress value={systemMetrics.disk} className="flex-1 h-2" />
                  <span className="text-sm font-medium">{systemMetrics.disk}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Network className="h-4 w-4 text-orange-600" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Rede</p>
                <div className="flex items-center gap-2">
                  <Progress value={systemMetrics.network} className="flex-1 h-2" />
                  <span className="text-sm font-medium">{systemMetrics.network}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{systemMetrics.uptime}</p>
                <p className="text-xs text-muted-foreground">Uptime</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{systemMetrics.activeUsers}</p>
                <p className="text-xs text-muted-foreground">Usuários Ativos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{systemMetrics.totalRequests.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Requisições Hoje</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <div>
                <p className="text-2xl font-bold">{systemMetrics.errorRate}%</p>
                <p className="text-xs text-muted-foreground">Taxa de Erro</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="servicos">Serviços</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
          <TabsTrigger value="alertas">Alertas</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Performance em Tempo Real
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="cpu" stroke="#3B82F6" name="CPU %" />
                    <Line type="monotone" dataKey="memory" stroke="#10B981" name="Memória %" />
                    <Line type="monotone" dataKey="network" stroke="#F59E0B" name="Rede %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Module Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="h-5 w-5" />
                  Uso por Módulo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={moduleUsageData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="usage"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {moduleUsageData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-red-600" />
                Alertas Recentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.slice(0, 3).map((alert) => (
                  <div key={alert.id} className={`border-l-4 rounded-lg p-4 ${getAlertColor(alert.type)}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{alert.title}</h4>
                          <Badge variant={alert.resolved ? "secondary" : "destructive"}>
                            {alert.resolved ? "Resolvido" : "Ativo"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Serviço: {alert.service}</span>
                          <span>{new Date(alert.timestamp).toLocaleString("pt-BR")}</span>
                        </div>
                      </div>
                      {!alert.resolved && (
                        <Button size="sm" onClick={() => handleResolveAlert(alert.id)}>
                          Resolver
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="servicos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Status dos Serviços
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Serviço</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Uptime</TableHead>
                    <TableHead>Resposta</TableHead>
                    <TableHead>Última Verificação</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {services.map((service) => (
                    <TableRow key={service.name}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(service.status)}
                          <span className="font-medium">{service.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(service.status)}>
                          {service.status === "online"
                            ? "Online"
                            : service.status === "offline"
                              ? "Offline"
                              : "Atenção"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={service.uptime} className="w-16 h-2" />
                          <span className="text-sm">{service.uptime}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`text-sm ${service.responseTime > 100 ? "text-red-600" : "text-green-600"}`}>
                          {service.responseTime}ms
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-muted-foreground">
                          {new Date(service.lastCheck).toLocaleString("pt-BR")}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-6">
          {/* Log Filters */}
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar logs..."
                value={searchLogs}
                onChange={(e) => setSearchLogs(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterLevel} onValueChange={setFilterLevel}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Níveis</SelectItem>
                <SelectItem value="error">Error</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="debug">Debug</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={exportLogs}>
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Logs do Sistema
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Nível</TableHead>
                    <TableHead>Serviço</TableHead>
                    <TableHead>Mensagem</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>
                        <span className="text-sm font-mono">{log.timestamp}</span>
                      </TableCell>
                      <TableCell>
                        <Badge className={getLogLevelColor(log.level)}>{log.level.toUpperCase()}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium">{log.service}</span>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{log.message}</p>
                          {log.details && <p className="text-xs text-muted-foreground mt-1">{log.details}</p>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alertas" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Gerenciamento de Alertas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className={`border-l-4 rounded-lg p-4 ${getAlertColor(alert.type)}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">{alert.title}</h4>
                          <Badge
                            variant={
                              alert.type === "critical"
                                ? "destructive"
                                : alert.type === "warning"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {alert.type === "critical" ? "Crítico" : alert.type === "warning" ? "Atenção" : "Info"}
                          </Badge>
                          <Badge variant={alert.resolved ? "secondary" : "destructive"}>
                            {alert.resolved ? "Resolvido" : "Ativo"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Serviço: {alert.service}</span>
                          <span>{new Date(alert.timestamp).toLocaleString("pt-BR")}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {!alert.resolved && (
                          <Button size="sm" onClick={() => handleResolveAlert(alert.id)}>
                            Resolver
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Histórico de CPU</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="cpu" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Uso de Memória</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="memory" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Uso por Módulo - Detalhado</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {moduleUsageData.map((module) => (
                  <div key={module.name} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{module.name}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">{module.users} usuários</span>
                        <span className="text-sm font-medium">{module.usage}%</span>
                      </div>
                    </div>
                    <Progress value={module.usage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

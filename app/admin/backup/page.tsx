"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Database,
  Download,
  Upload,
  Shield,
  CheckCircle,
  HardDrive,
  Activity,
  Settings,
  Play,
  RotateCcw,
  FileText,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function BackupPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [backupInProgress, setBackupInProgress] = useState(false)
  const [restoreInProgress, setRestoreInProgress] = useState(false)

  const backupStats = {
    totalBackups: 156,
    successfulBackups: 152,
    failedBackups: 4,
    lastBackup: "2024-01-15 03:00:00",
    nextBackup: "2024-01-16 03:00:00",
    totalSize: "2.4 TB",
    compressionRatio: "65%",
  }

  const recentBackups = [
    {
      id: 1,
      type: "Completo",
      status: "Sucesso",
      date: "2024-01-15 03:00:00",
      size: "1.2 GB",
      duration: "45min",
      integrity: "100%",
    },
    {
      id: 2,
      type: "Incremental",
      status: "Sucesso",
      date: "2024-01-14 03:00:00",
      size: "156 MB",
      duration: "8min",
      integrity: "100%",
    },
    {
      id: 3,
      type: "Diferencial",
      status: "Falha",
      date: "2024-01-13 03:00:00",
      size: "0 MB",
      duration: "2min",
      integrity: "0%",
    },
    {
      id: 4,
      type: "Completo",
      status: "Sucesso",
      date: "2024-01-12 03:00:00",
      size: "1.1 GB",
      duration: "42min",
      integrity: "100%",
    },
  ]

  const disasterRecoveryPlans = [
    {
      id: 1,
      name: "Plano Principal",
      rto: "4 horas",
      rpo: "1 hora",
      status: "Ativo",
      lastTest: "2024-01-10",
      nextTest: "2024-02-10",
    },
    {
      id: 2,
      name: "Plano Secundário",
      rto: "8 horas",
      rpo: "4 horas",
      status: "Standby",
      lastTest: "2024-01-05",
      nextTest: "2024-02-05",
    },
  ]

  const backupLogs = [
    {
      id: 1,
      timestamp: "2024-01-15 03:00:00",
      level: "INFO",
      message: "Backup completo iniciado",
      component: "BackupService",
    },
    {
      id: 2,
      timestamp: "2024-01-15 03:15:00",
      level: "INFO",
      message: "Compressão de dados concluída (65% de redução)",
      component: "CompressionEngine",
    },
    {
      id: 3,
      timestamp: "2024-01-15 03:45:00",
      level: "SUCCESS",
      message: "Backup completo finalizado com sucesso",
      component: "BackupService",
    },
    {
      id: 4,
      timestamp: "2024-01-14 03:00:00",
      level: "WARNING",
      message: "Espaço em disco baixo no destino secundário",
      component: "StorageMonitor",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Sucesso":
        return "bg-green-500"
      case "Falha":
        return "bg-red-500"
      case "Em Progresso":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "SUCCESS":
        return "text-green-600"
      case "WARNING":
        return "text-yellow-600"
      case "ERROR":
        return "text-red-600"
      default:
        return "text-blue-600"
    }
  }

  const startBackup = () => {
    setBackupInProgress(true)
    setTimeout(() => setBackupInProgress(false), 5000)
  }

  const startRestore = () => {
    setRestoreInProgress(true)
    setTimeout(() => setRestoreInProgress(false), 8000)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Sistema de Backup e Recuperação</h1>
            <p className="text-muted-foreground">Gerencie backups automáticos e disaster recovery</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={startBackup} disabled={backupInProgress}>
              {backupInProgress ? (
                <Activity className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Play className="mr-2 h-4 w-4" />
              )}
              {backupInProgress ? "Executando..." : "Backup Manual"}
            </Button>
            <Button variant="outline" onClick={startRestore} disabled={restoreInProgress}>
              {restoreInProgress ? (
                <Activity className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <RotateCcw className="mr-2 h-4 w-4" />
              )}
              {restoreInProgress ? "Restaurando..." : "Restaurar"}
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
            <TabsTrigger value="disaster-recovery">Disaster Recovery</TabsTrigger>
            <TabsTrigger value="logs">Logs</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total de Backups</CardTitle>
                  <Database className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{backupStats.totalBackups}</div>
                  <p className="text-xs text-muted-foreground">+12 este mês</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Taxa de Sucesso</CardTitle>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">97.4%</div>
                  <Progress value={97.4} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tamanho Total</CardTitle>
                  <HardDrive className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{backupStats.totalSize}</div>
                  <p className="text-xs text-muted-foreground">Compressão: {backupStats.compressionRatio}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Próximo Backup</CardTitle>
                  <CardDescription>Backup automático</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm font-bold">Hoje, 03:00</div>
                  <p className="text-xs text-muted-foreground">{backupStats.nextBackup}</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Backups Recentes</CardTitle>
                <CardDescription>Histórico dos últimos backups executados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBackups.map((backup) => (
                    <div key={backup.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(backup.status)}`} />
                        <div>
                          <div className="font-medium">{backup.type}</div>
                          <div className="text-sm text-muted-foreground">{backup.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <div className="font-medium">{backup.size}</div>
                          <div className="text-muted-foreground">Tamanho</div>
                        </div>
                        <div>
                          <div className="font-medium">{backup.duration}</div>
                          <div className="text-muted-foreground">Duração</div>
                        </div>
                        <div>
                          <div className="font-medium">{backup.integrity}</div>
                          <div className="text-muted-foreground">Integridade</div>
                        </div>
                        <Badge variant={backup.status === "Sucesso" ? "default" : "destructive"}>{backup.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="configuracoes" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Configurações de Backup</CardTitle>
                  <CardDescription>Configure políticas e horários de backup</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="backup-frequency">Frequência</Label>
                    <Select defaultValue="daily">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">A cada hora</SelectItem>
                        <SelectItem value="daily">Diário</SelectItem>
                        <SelectItem value="weekly">Semanal</SelectItem>
                        <SelectItem value="monthly">Mensal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="backup-time">Horário</Label>
                    <Input type="time" defaultValue="03:00" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="backup-type">Tipo de Backup</Label>
                    <Select defaultValue="incremental">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full">Completo</SelectItem>
                        <SelectItem value="incremental">Incremental</SelectItem>
                        <SelectItem value="differential">Diferencial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch id="compression" defaultChecked />
                    <Label htmlFor="compression">Habilitar compressão</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch id="encryption" defaultChecked />
                    <Label htmlFor="encryption">Criptografia AES-256</Label>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Retenção de Dados</CardTitle>
                  <CardDescription>Configure políticas de retenção</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="daily-retention">Backups Diários</Label>
                    <Input type="number" defaultValue="30" placeholder="Dias" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weekly-retention">Backups Semanais</Label>
                    <Input type="number" defaultValue="12" placeholder="Semanas" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="monthly-retention">Backups Mensais</Label>
                    <Input type="number" defaultValue="12" placeholder="Meses" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="yearly-retention">Backups Anuais</Label>
                    <Input type="number" defaultValue="5" placeholder="Anos" />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch id="auto-cleanup" defaultChecked />
                    <Label htmlFor="auto-cleanup">Limpeza automática</Label>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Destinos de Backup</CardTitle>
                <CardDescription>Configure locais de armazenamento</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <HardDrive className="h-4 w-4" />
                        <span className="font-medium">Local</span>
                        <Badge variant="default">Primário</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">/backup/local</p>
                      <p className="text-sm text-muted-foreground">Espaço: 1.2TB / 2TB</p>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Upload className="h-4 w-4" />
                        <span className="font-medium">AWS S3</span>
                        <Badge variant="secondary">Secundário</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">s3://backup-bucket</p>
                      <p className="text-sm text-muted-foreground">Região: us-east-1</p>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="h-4 w-4" />
                        <span className="font-medium">Offsite</span>
                        <Badge variant="outline">Terciário</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">ftp://offsite.backup.com</p>
                      <p className="text-sm text-muted-foreground">Criptografado</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="historico" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Histórico Completo de Backups</CardTitle>
                <CardDescription>Visualize todos os backups executados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBackups.map((backup) => (
                    <div key={backup.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(backup.status)}`} />
                        <div>
                          <div className="font-medium">{backup.type}</div>
                          <div className="text-sm text-muted-foreground">{backup.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <div className="font-medium">{backup.size}</div>
                          <div className="text-muted-foreground">Tamanho</div>
                        </div>
                        <div>
                          <div className="font-medium">{backup.duration}</div>
                          <div className="text-muted-foreground">Duração</div>
                        </div>
                        <div>
                          <div className="font-medium">{backup.integrity}</div>
                          <div className="text-muted-foreground">Integridade</div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                          <Button size="sm" variant="outline">
                            <RotateCcw className="h-3 w-3 mr-1" />
                            Restaurar
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="disaster-recovery" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Planos de Disaster Recovery</CardTitle>
                  <CardDescription>Gerencie planos de contingência</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {disasterRecoveryPlans.map((plan) => (
                      <div key={plan.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">{plan.name}</h3>
                          <Badge variant={plan.status === "Ativo" ? "default" : "secondary"}>{plan.status}</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">RTO:</span> {plan.rto}
                          </div>
                          <div>
                            <span className="text-muted-foreground">RPO:</span> {plan.rpo}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Último Teste:</span> {plan.lastTest}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Próximo Teste:</span> {plan.nextTest}
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline">
                            <Play className="h-3 w-3 mr-1" />
                            Testar
                          </Button>
                          <Button size="sm" variant="outline">
                            <Settings className="h-3 w-3 mr-1" />
                            Configurar
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Configurações de DR</CardTitle>
                  <CardDescription>Configure parâmetros de disaster recovery</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="rto">RTO (Recovery Time Objective)</Label>
                    <Select defaultValue="4h">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1h">1 hora</SelectItem>
                        <SelectItem value="4h">4 horas</SelectItem>
                        <SelectItem value="8h">8 horas</SelectItem>
                        <SelectItem value="24h">24 horas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rpo">RPO (Recovery Point Objective)</Label>
                    <Select defaultValue="1h">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15m">15 minutos</SelectItem>
                        <SelectItem value="1h">1 hora</SelectItem>
                        <SelectItem value="4h">4 horas</SelectItem>
                        <SelectItem value="24h">24 horas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notification-email">Email de Notificação</Label>
                    <Input type="email" placeholder="admin@empresa.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="test-frequency">Frequência de Testes</Label>
                    <Select defaultValue="monthly">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weekly">Semanal</SelectItem>
                        <SelectItem value="monthly">Mensal</SelectItem>
                        <SelectItem value="quarterly">Trimestral</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch id="auto-failover" />
                    <Label htmlFor="auto-failover">Failover automático</Label>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="logs" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Logs do Sistema de Backup</CardTitle>
                <CardDescription>Monitore atividades e eventos do sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {backupLogs.map((log) => (
                    <div key={log.id} className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className="flex-shrink-0">
                        <FileText className={`h-4 w-4 ${getLevelColor(log.level)}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">{log.timestamp}</span>
                          <Badge variant="outline" className={getLevelColor(log.level)}>
                            {log.level}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{log.component}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{log.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Shield,
  Lock,
  Eye,
  AlertTriangle,
  CheckCircle,
  Activity,
  Fingerprint,
  Key,
  Database,
  Zap,
  FileCheck,
  Users,
  TrendingUp,
  Settings,
} from "lucide-react"

export default function SegurancaAvancadaPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [zeroTrustEnabled, setZeroTrustEnabled] = useState(true)
  const [blockchainAuditEnabled, setBlockchainAuditEnabled] = useState(true)

  const securityMetrics = {
    threatLevel: "Baixo",
    activeThreats: 0,
    blockedAttacks: 1247,
    securityScore: 98.5,
    complianceScore: 99.2,
    lastScan: "2024-01-15 14:30",
    vulnerabilities: {
      critical: 0,
      high: 1,
      medium: 3,
      low: 8,
    },
  }

  const zeroTrustComponents = [
    { name: "Identity Verification", status: "Ativo", score: 99 },
    { name: "Device Trust", status: "Ativo", score: 97 },
    { name: "Network Segmentation", status: "Ativo", score: 98 },
    { name: "Data Protection", status: "Ativo", score: 100 },
    { name: "Application Security", status: "Ativo", score: 96 },
  ]

  const blockchainAudits = [
    {
      id: "0x1a2b3c",
      timestamp: "2024-01-15 14:30:25",
      action: "Login Administrativo",
      user: "admin@servicospro.com",
      hash: "a1b2c3d4e5f6...",
      verified: true,
    },
    {
      id: "0x2b3c4d",
      timestamp: "2024-01-15 14:25:10",
      action: "Alteração de Permissão",
      user: "rh@servicospro.com",
      hash: "b2c3d4e5f6g7...",
      verified: true,
    },
    {
      id: "0x3c4d5e",
      timestamp: "2024-01-15 14:20:45",
      action: "Backup Executado",
      user: "sistema",
      hash: "c3d4e5f6g7h8...",
      verified: true,
    },
  ]

  const complianceStatus = [
    { framework: "LGPD", status: "Conforme", score: 100, lastAudit: "2024-01-10" },
    { framework: "ISO 27001", status: "Conforme", score: 98, lastAudit: "2024-01-08" },
    { framework: "SOX", status: "Conforme", score: 97, lastAudit: "2024-01-05" },
    { framework: "PCI DSS", status: "Conforme", score: 99, lastAudit: "2024-01-12" },
  ]

  const securityAlerts = [
    {
      id: 1,
      type: "Crítico",
      title: "Tentativa de Acesso Não Autorizado",
      description: "Múltiplas tentativas de login falharam para admin@servicospro.com",
      timestamp: "2024-01-15 14:45",
      status: "Bloqueado",
    },
    {
      id: 2,
      type: "Aviso",
      title: "Certificado SSL Expirando",
      description: "Certificado SSL expira em 30 dias",
      timestamp: "2024-01-15 10:00",
      status: "Pendente",
    },
    {
      id: 3,
      type: "Info",
      title: "Backup de Segurança Concluído",
      description: "Backup criptografado executado com sucesso",
      timestamp: "2024-01-15 03:00",
      status: "Concluído",
    },
  ]

  const getAlertColor = (type: string) => {
    switch (type) {
      case "Crítico":
        return "bg-red-100 text-red-800 border-red-200"
      case "Aviso":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Info":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Segurança e Compliance Avançados</h1>
          <p className="text-muted-foreground">Arquitetura Zero Trust, Blockchain e Monitoramento SOC</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Scan Completo
          </Button>
          <Button>
            <Shield className="h-4 w-4 mr-2" />
            Relatório de Segurança
          </Button>
        </div>
      </div>

      {/* Security Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{securityMetrics.securityScore}%</p>
                <p className="text-xs text-muted-foreground">Score de Segurança</p>
              </div>
            </div>
            <Progress value={securityMetrics.securityScore} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileCheck className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{securityMetrics.complianceScore}%</p>
                <p className="text-xs text-muted-foreground">Compliance</p>
              </div>
            </div>
            <Progress value={securityMetrics.complianceScore} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <div>
                <p className="text-2xl font-bold">{securityMetrics.activeThreats}</p>
                <p className="text-xs text-muted-foreground">Ameaças Ativas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{securityMetrics.blockedAttacks}</p>
                <p className="text-xs text-muted-foreground">Ataques Bloqueados</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="zero-trust">Zero Trust</TabsTrigger>
          <TabsTrigger value="blockchain">Blockchain</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="soc">SOC Monitor</TabsTrigger>
          <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Status de Segurança em Tempo Real
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Nível de Ameaça</span>
                    <Badge className="bg-green-100 text-green-800">{securityMetrics.threatLevel}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Último Scan</span>
                    <span className="text-sm text-muted-foreground">{securityMetrics.lastScan}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Vulnerabilidades Críticas</span>
                      <span className="font-bold text-red-600">{securityMetrics.vulnerabilities.critical}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Vulnerabilidades Altas</span>
                      <span className="font-bold text-orange-600">{securityMetrics.vulnerabilities.high}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Vulnerabilidades Médias</span>
                      <span className="font-bold text-yellow-600">{securityMetrics.vulnerabilities.medium}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Vulnerabilidades Baixas</span>
                      <span className="font-bold text-blue-600">{securityMetrics.vulnerabilities.low}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Alertas de Segurança
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {securityAlerts.map((alert) => (
                    <div key={alert.id} className={`p-3 rounded-lg border ${getAlertColor(alert.type)}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-sm">{alert.title}</h4>
                          <p className="text-xs mt-1">{alert.description}</p>
                          <p className="text-xs mt-1 opacity-75">{alert.timestamp}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {alert.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="zero-trust" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Arquitetura Zero Trust
              </CardTitle>
              <CardDescription>
                Nunca confie, sempre verifique - Segurança baseada em verificação contínua
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium">Status Zero Trust</h3>
                  <p className="text-sm text-muted-foreground">Todos os componentes ativos e monitorados</p>
                </div>
                <Switch checked={zeroTrustEnabled} onCheckedChange={setZeroTrustEnabled} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {zeroTrustComponents.map((component, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{component.name}</h4>
                        <Badge className="bg-green-100 text-green-800">{component.status}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Score de Confiança</span>
                          <span>{component.score}%</span>
                        </div>
                        <Progress value={component.score} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Alert className="mt-6">
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Arquitetura Zero Trust ativa. Todos os acessos são verificados continuamente com autenticação
                  multifator, criptografia end-to-end e monitoramento comportamental em tempo real.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blockchain" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Auditoria Blockchain
              </CardTitle>
              <CardDescription>Trilha de auditoria imutável com tecnologia blockchain</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium">Blockchain Ativo</h3>
                  <p className="text-sm text-muted-foreground">Todas as ações críticas são registradas</p>
                </div>
                <Switch checked={blockchainAuditEnabled} onCheckedChange={setBlockchainAuditEnabled} />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Database className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                      <p className="text-2xl font-bold">1,247</p>
                      <p className="text-xs text-muted-foreground">Transações Registradas</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
                      <p className="text-2xl font-bold">100%</p>
                      <p className="text-xs text-muted-foreground">Integridade Verificada</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Lock className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                      <p className="text-2xl font-bold">SHA-256</p>
                      <p className="text-xs text-muted-foreground">Criptografia</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium">Últimas Transações Blockchain</h4>
                  {blockchainAudits.map((audit) => (
                    <div key={audit.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span className="font-medium text-sm">{audit.action}</span>
                          <Badge variant="outline" className="text-xs">
                            {audit.verified ? "Verificado" : "Pendente"}
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground">{audit.timestamp}</span>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <p>Usuário: {audit.user}</p>
                        <p>Hash: {audit.hash}</p>
                        <p>ID Blockchain: {audit.id}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="h-5 w-5" />
                Status de Compliance
              </CardTitle>
              <CardDescription>Conformidade com frameworks de segurança e privacidade</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {complianceStatus.map((framework, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{framework.framework}</h4>
                        <Badge className="bg-green-100 text-green-800">{framework.status}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Score de Conformidade</span>
                          <span className="font-bold">{framework.score}%</span>
                        </div>
                        <Progress value={framework.score} className="h-2" />
                        <p className="text-xs text-muted-foreground">Última auditoria: {framework.lastAudit}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Alert className="mt-6">
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Sistema em total conformidade com LGPD, ISO 27001, SOX e PCI DSS. Auditorias automáticas executadas
                  mensalmente com relatórios detalhados.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="soc" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                SOC - Security Operations Center
              </CardTitle>
              <CardDescription>Monitoramento 24/7 de segurança e resposta a incidentes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardContent className="p-4 text-center">
                    <Activity className="h-8 w-8 mx-auto mb-2 text-green-600" />
                    <p className="text-2xl font-bold">24/7</p>
                    <p className="text-xs text-muted-foreground">Monitoramento Ativo</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <p className="text-2xl font-bold">99.9%</p>
                    <p className="text-xs text-muted-foreground">Uptime</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Zap className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
                    <p className="text-2xl font-bold">&lt; 1min</p>
                    <p className="text-xs text-muted-foreground">Tempo de Resposta</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Users className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                    <p className="text-2xl font-bold">156</p>
                    <p className="text-xs text-muted-foreground">Usuários Monitorados</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Eventos em Tempo Real</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-2 bg-green-50 rounded">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <div className="text-sm">
                          <p className="font-medium">Login Bem-sucedido</p>
                          <p className="text-muted-foreground">admin@servicospro.com - 14:45:23</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-blue-50 rounded">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                        <div className="text-sm">
                          <p className="font-medium">Backup Automático</p>
                          <p className="text-muted-foreground">Sistema - 14:30:00</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-yellow-50 rounded">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                        <div className="text-sm">
                          <p className="font-medium">Tentativa de Acesso Bloqueada</p>
                          <p className="text-muted-foreground">IP: 192.168.1.100 - 14:20:15</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Análise de Comportamento</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Padrões Normais</span>
                          <span>94%</span>
                        </div>
                        <Progress value={94} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Anomalias Detectadas</span>
                          <span>6%</span>
                        </div>
                        <Progress value={6} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Ameaças Bloqueadas</span>
                          <span>100%</span>
                        </div>
                        <Progress value={100} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="configuracoes" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configurações de Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="mfa">Autenticação Multifator (MFA)</Label>
                  <Switch id="mfa" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="encryption">Criptografia End-to-End</Label>
                  <Switch id="encryption" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="biometric">Autenticação Biométrica</Label>
                  <Switch id="biometric" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="geo-blocking">Bloqueio Geográfico</Label>
                  <Switch id="geo-blocking" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="session-timeout">Timeout de Sessão</Label>
                  <Switch id="session-timeout" defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Certificação Digital ICP-Brasil
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Certificado A3</span>
                    <Badge className="bg-green-100 text-green-800">Válido</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Emissor: AC Serasa RFB v5</p>
                    <p>Válido até: 15/01/2025</p>
                    <p>Série: 1234567890ABCDEF</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Fingerprint className="h-4 w-4 mr-2" />
                    Renovar Certificado
                  </Button>
                  <Button size="sm" variant="outline">
                    <FileCheck className="h-4 w-4 mr-2" />
                    Validar Assinatura
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

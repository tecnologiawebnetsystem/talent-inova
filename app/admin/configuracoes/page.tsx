"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import DashboardLayout from "@/components/dashboard-layout"
import {
  Globe,
  Shield,
  Mail,
  Bell,
  Palette,
  Zap,
  Eye,
  Edit,
  Trash2,
  Plus,
  Save,
  RefreshCw,
  Download,
  Upload,
  AlertTriangle,
} from "lucide-react"

interface SystemConfig {
  general: {
    companyName: string
    timezone: string
    language: string
    currency: string
    dateFormat: string
    fiscalYearStart: string
  }
  security: {
    passwordMinLength: number
    passwordRequireSpecial: boolean
    passwordRequireNumbers: boolean
    passwordRequireUppercase: boolean
    sessionTimeout: number
    maxLoginAttempts: number
    twoFactorRequired: boolean
    ipWhitelist: string[]
  }
  email: {
    smtpHost: string
    smtpPort: number
    smtpUser: string
    smtpPassword: string
    smtpEncryption: string
    fromEmail: string
    fromName: string
  }
  notifications: {
    emailEnabled: boolean
    smsEnabled: boolean
    pushEnabled: boolean
    slackWebhook: string
    teamsWebhook: string
  }
  appearance: {
    theme: string
    primaryColor: string
    secondaryColor: string
    logo: string
    favicon: string
    customCSS: string
  }
  performance: {
    cacheEnabled: boolean
    cacheTimeout: number
    maxFileSize: number
    maxUsers: number
    apiRateLimit: number
  }
}

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState("geral")
  const [hasChanges, setHasChanges] = useState(false)
  const [isTestingEmail, setIsTestingEmail] = useState(false)

  const [config, setConfig] = useState<SystemConfig>({
    general: {
      companyName: "Talent Inova Ltda",
      timezone: "America/Sao_Paulo",
      language: "pt-BR",
      currency: "BRL",
      dateFormat: "DD/MM/YYYY",
      fiscalYearStart: "01/01",
    },
    security: {
      passwordMinLength: 8,
      passwordRequireSpecial: true,
      passwordRequireNumbers: true,
      passwordRequireUppercase: true,
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      twoFactorRequired: false,
      ipWhitelist: [],
    },
    email: {
      smtpHost: "smtp.gmail.com",
      smtpPort: 587,
      smtpUser: "noreply@talentinova.com",
      smtpPassword: "",
      smtpEncryption: "TLS",
      fromEmail: "noreply@talentinova.com",
      fromName: "Talent Inova",
    },
    notifications: {
      emailEnabled: true,
      smsEnabled: false,
      pushEnabled: true,
      slackWebhook: "",
      teamsWebhook: "",
    },
    appearance: {
      theme: "light",
      primaryColor: "#10B981",
      secondaryColor: "#3B82F6",
      logo: "",
      favicon: "",
      customCSS: "",
    },
    performance: {
      cacheEnabled: true,
      cacheTimeout: 3600,
      maxFileSize: 10,
      maxUsers: 1000,
      apiRateLimit: 1000,
    },
  })

  const [integrations, setIntegrations] = useState([
    {
      id: "1",
      name: "Webhook Vendas",
      url: "https://api.example.com/webhook/sales",
      events: ["sale.created", "sale.updated"],
      active: true,
      lastTrigger: "2024-12-15 14:30:25",
    },
    {
      id: "2",
      name: "API Externa CRM",
      url: "https://crm.example.com/api/sync",
      events: ["customer.created", "customer.updated"],
      active: true,
      lastTrigger: "2024-12-15 13:45:10",
    },
  ])

  const updateConfig = (section: keyof SystemConfig, field: string, value: any) => {
    setConfig((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    // Simulate API call
    console.log("Saving configuration...", config)
    setHasChanges(false)
    // Show success message
  }

  const handleTestEmail = async () => {
    setIsTestingEmail(true)
    // Simulate email test
    setTimeout(() => {
      setIsTestingEmail(false)
      console.log("Email test completed")
    }, 2000)
  }

  const handleExportConfig = () => {
    const dataStr = JSON.stringify(config, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = "system-config.json"
    link.click()
  }

  const handleImportConfig = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const importedConfig = JSON.parse(e.target?.result as string)
            setConfig(importedConfig)
            setHasChanges(true)
          } catch (error) {
            console.error("Error importing config:", error)
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Configurações Globais</h1>
            <p className="text-muted-foreground">Configure todos os aspectos do sistema de forma centralizada</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleImportConfig}>
              <Upload className="h-4 w-4 mr-2" />
              Importar
            </Button>
            <Button variant="outline" onClick={handleExportConfig}>
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
            <Button onClick={handleSave} disabled={!hasChanges}>
              <Save className="h-4 w-4 mr-2" />
              Salvar Alterações
            </Button>
          </div>
        </div>

        {/* Changes Alert */}
        {hasChanges && (
          <div className="border-l-4 border-l-yellow-500 bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <p className="text-sm font-medium text-yellow-800">
                Você tem alterações não salvas. Clique em "Salvar Alterações" para aplicá-las.
              </p>
            </div>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="geral">Geral</TabsTrigger>
            <TabsTrigger value="seguranca">Segurança</TabsTrigger>
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="notificacoes">Notificações</TabsTrigger>
            <TabsTrigger value="aparencia">Aparência</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="integracoes">Integrações</TabsTrigger>
          </TabsList>

          <TabsContent value="geral" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Configurações Gerais
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="companyName">Nome da Empresa</Label>
                    <Input
                      id="companyName"
                      value={config.general.companyName}
                      onChange={(e) => updateConfig("general", "companyName", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="timezone">Fuso Horário</Label>
                    <Select
                      value={config.general.timezone}
                      onValueChange={(value) => updateConfig("general", "timezone", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/Sao_Paulo">São Paulo (UTC-3)</SelectItem>
                        <SelectItem value="America/New_York">New York (UTC-5)</SelectItem>
                        <SelectItem value="Europe/London">London (UTC+0)</SelectItem>
                        <SelectItem value="Asia/Tokyo">Tokyo (UTC+9)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="language">Idioma</Label>
                    <Select
                      value={config.general.language}
                      onValueChange={(value) => updateConfig("general", "language", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                        <SelectItem value="en-US">English (US)</SelectItem>
                        <SelectItem value="es-ES">Español</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="currency">Moeda</Label>
                    <Select
                      value={config.general.currency}
                      onValueChange={(value) => updateConfig("general", "currency", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BRL">Real (R$)</SelectItem>
                        <SelectItem value="USD">Dólar ($)</SelectItem>
                        <SelectItem value="EUR">Euro (€)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dateFormat">Formato de Data</Label>
                    <Select
                      value={config.general.dateFormat}
                      onValueChange={(value) => updateConfig("general", "dateFormat", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="fiscalYear">Início do Ano Fiscal</Label>
                    <Input
                      id="fiscalYear"
                      value={config.general.fiscalYearStart}
                      onChange={(e) => updateConfig("general", "fiscalYearStart", e.target.value)}
                      placeholder="DD/MM"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="seguranca" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Políticas de Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="passwordLength">Tamanho mínimo da senha</Label>
                      <div className="flex items-center gap-4 mt-2">
                        <Slider
                          value={[config.security.passwordMinLength]}
                          onValueChange={(value) => updateConfig("security", "passwordMinLength", value[0])}
                          max={20}
                          min={4}
                          step={1}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium w-8">{config.security.passwordMinLength}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="requireSpecial">Caracteres especiais obrigatórios</Label>
                        <Switch
                          id="requireSpecial"
                          checked={config.security.passwordRequireSpecial}
                          onCheckedChange={(checked) => updateConfig("security", "passwordRequireSpecial", checked)}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="requireNumbers">Números obrigatórios</Label>
                        <Switch
                          id="requireNumbers"
                          checked={config.security.passwordRequireNumbers}
                          onCheckedChange={(checked) => updateConfig("security", "passwordRequireNumbers", checked)}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="requireUppercase">Maiúsculas obrigatórias</Label>
                        <Switch
                          id="requireUppercase"
                          checked={config.security.passwordRequireUppercase}
                          onCheckedChange={(checked) => updateConfig("security", "passwordRequireUppercase", checked)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="sessionTimeout">Timeout de sessão (minutos)</Label>
                      <Select
                        value={config.security.sessionTimeout.toString()}
                        onValueChange={(value) => updateConfig("security", "sessionTimeout", Number(value))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutos</SelectItem>
                          <SelectItem value="30">30 minutos</SelectItem>
                          <SelectItem value="60">1 hora</SelectItem>
                          <SelectItem value="120">2 horas</SelectItem>
                          <SelectItem value="480">8 horas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="maxAttempts">Máximo de tentativas de login</Label>
                      <Select
                        value={config.security.maxLoginAttempts.toString()}
                        onValueChange={(value) => updateConfig("security", "maxLoginAttempts", Number(value))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3">3 tentativas</SelectItem>
                          <SelectItem value="5">5 tentativas</SelectItem>
                          <SelectItem value="10">10 tentativas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="twoFactorRequired">2FA obrigatório</Label>
                      <Switch
                        id="twoFactorRequired"
                        checked={config.security.twoFactorRequired}
                        onCheckedChange={(checked) => updateConfig("security", "twoFactorRequired", checked)}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label htmlFor="ipWhitelist">Lista de IPs Permitidos</Label>
                  <Textarea
                    id="ipWhitelist"
                    placeholder="192.168.1.0/24&#10;10.0.0.0/8&#10;172.16.0.0/12"
                    className="mt-2"
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Um IP ou range por linha. Deixe vazio para permitir todos os IPs.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="email" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Configurações de Email
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="smtpHost">Servidor SMTP</Label>
                    <Input
                      id="smtpHost"
                      value={config.email.smtpHost}
                      onChange={(e) => updateConfig("email", "smtpHost", e.target.value)}
                      placeholder="smtp.gmail.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="smtpPort">Porta SMTP</Label>
                    <Input
                      id="smtpPort"
                      type="number"
                      value={config.email.smtpPort}
                      onChange={(e) => updateConfig("email", "smtpPort", Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="smtpUser">Usuário SMTP</Label>
                    <Input
                      id="smtpUser"
                      value={config.email.smtpUser}
                      onChange={(e) => updateConfig("email", "smtpUser", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="smtpPassword">Senha SMTP</Label>
                    <Input
                      id="smtpPassword"
                      type="password"
                      value={config.email.smtpPassword}
                      onChange={(e) => updateConfig("email", "smtpPassword", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="smtpEncryption">Criptografia</Label>
                    <Select
                      value={config.email.smtpEncryption}
                      onValueChange={(value) => updateConfig("email", "smtpEncryption", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TLS">TLS</SelectItem>
                        <SelectItem value="SSL">SSL</SelectItem>
                        <SelectItem value="NONE">Nenhuma</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="fromEmail">Email de Origem</Label>
                    <Input
                      id="fromEmail"
                      type="email"
                      value={config.email.fromEmail}
                      onChange={(e) => updateConfig("email", "fromEmail", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="fromName">Nome de Origem</Label>
                    <Input
                      id="fromName"
                      value={config.email.fromName}
                      onChange={(e) => updateConfig("email", "fromName", e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleTestEmail} disabled={isTestingEmail}>
                    {isTestingEmail ? (
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Mail className="h-4 w-4 mr-2" />
                    )}
                    Testar Configuração
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notificacoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Configurações de Notificações
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="emailNotifications">Notificações por Email</Label>
                      <p className="text-sm text-muted-foreground">Enviar notificações importantes por email</p>
                    </div>
                    <Switch
                      id="emailNotifications"
                      checked={config.notifications.emailEnabled}
                      onCheckedChange={(checked) => updateConfig("notifications", "emailEnabled", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="smsNotifications">Notificações por SMS</Label>
                      <p className="text-sm text-muted-foreground">Enviar alertas críticos por SMS</p>
                    </div>
                    <Switch
                      id="smsNotifications"
                      checked={config.notifications.smsEnabled}
                      onCheckedChange={(checked) => updateConfig("notifications", "smsEnabled", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="pushNotifications">Notificações Push</Label>
                      <p className="text-sm text-muted-foreground">Notificações em tempo real no navegador</p>
                    </div>
                    <Switch
                      id="pushNotifications"
                      checked={config.notifications.pushEnabled}
                      onCheckedChange={(checked) => updateConfig("notifications", "pushEnabled", checked)}
                    />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="slackWebhook">Webhook do Slack</Label>
                    <Input
                      id="slackWebhook"
                      value={config.notifications.slackWebhook}
                      onChange={(e) => updateConfig("notifications", "slackWebhook", e.target.value)}
                      placeholder="https://hooks.slack.com/services/..."
                    />
                  </div>

                  <div>
                    <Label htmlFor="teamsWebhook">Webhook do Microsoft Teams</Label>
                    <Input
                      id="teamsWebhook"
                      value={config.notifications.teamsWebhook}
                      onChange={(e) => updateConfig("notifications", "teamsWebhook", e.target.value)}
                      placeholder="https://outlook.office.com/webhook/..."
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="aparencia" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Personalização Visual
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="theme">Tema</Label>
                      <Select
                        value={config.appearance.theme}
                        onValueChange={(value) => updateConfig("appearance", "theme", value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Claro</SelectItem>
                          <SelectItem value="dark">Escuro</SelectItem>
                          <SelectItem value="auto">Automático</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="primaryColor">Cor Primária</Label>
                      <div className="flex items-center gap-2 mt-2">
                        <Input
                          id="primaryColor"
                          type="color"
                          value={config.appearance.primaryColor}
                          onChange={(e) => updateConfig("appearance", "primaryColor", e.target.value)}
                          className="w-16 h-10 p-1"
                        />
                        <Input
                          value={config.appearance.primaryColor}
                          onChange={(e) => updateConfig("appearance", "primaryColor", e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="secondaryColor">Cor Secundária</Label>
                      <div className="flex items-center gap-2 mt-2">
                        <Input
                          id="secondaryColor"
                          type="color"
                          value={config.appearance.secondaryColor}
                          onChange={(e) => updateConfig("appearance", "secondaryColor", e.target.value)}
                          className="w-16 h-10 p-1"
                        />
                        <Input
                          value={config.appearance.secondaryColor}
                          onChange={(e) => updateConfig("appearance", "secondaryColor", e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="logo">Logo da Empresa</Label>
                      <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">Clique para fazer upload do logo</p>
                        <p className="text-xs text-gray-500">PNG, JPG até 2MB</p>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="favicon">Favicon</Label>
                      <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <Upload className="h-6 w-6 mx-auto text-gray-400 mb-1" />
                        <p className="text-xs text-gray-600">Upload favicon (16x16 ou 32x32)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="customCSS">CSS Personalizado</Label>
                  <Textarea
                    id="customCSS"
                    value={config.appearance.customCSS}
                    onChange={(e) => updateConfig("appearance", "customCSS", e.target.value)}
                    placeholder="/* Adicione seu CSS personalizado aqui */"
                    className="mt-2 font-mono"
                    rows={6}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Configurações de Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="cacheEnabled">Cache Habilitado</Label>
                        <p className="text-sm text-muted-foreground">Melhora a performance do sistema</p>
                      </div>
                      <Switch
                        id="cacheEnabled"
                        checked={config.performance.cacheEnabled}
                        onCheckedChange={(checked) => updateConfig("performance", "cacheEnabled", checked)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="cacheTimeout">Timeout do Cache (segundos)</Label>
                      <Select
                        value={config.performance.cacheTimeout.toString()}
                        onValueChange={(value) => updateConfig("performance", "cacheTimeout", Number(value))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="300">5 minutos</SelectItem>
                          <SelectItem value="900">15 minutos</SelectItem>
                          <SelectItem value="1800">30 minutos</SelectItem>
                          <SelectItem value="3600">1 hora</SelectItem>
                          <SelectItem value="7200">2 horas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="maxFileSize">Tamanho máximo de arquivo (MB)</Label>
                      <div className="flex items-center gap-4 mt-2">
                        <Slider
                          value={[config.performance.maxFileSize]}
                          onValueChange={(value) => updateConfig("performance", "maxFileSize", value[0])}
                          max={100}
                          min={1}
                          step={1}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium w-12">{config.performance.maxFileSize}MB</span>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="maxUsers">Máximo de usuários simultâneos</Label>
                      <Input
                        id="maxUsers"
                        type="number"
                        value={config.performance.maxUsers}
                        onChange={(e) => updateConfig("performance", "maxUsers", Number(e.target.value))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="apiRateLimit">Limite de requisições API (por minuto)</Label>
                      <Input
                        id="apiRateLimit"
                        type="number"
                        value={config.performance.apiRateLimit}
                        onChange={(e) => updateConfig("performance", "apiRateLimit", Number(e.target.value))}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="integracoes" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Webhooks e Integrações</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nova Integração
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Nova Integração</DialogTitle>
                    <DialogDescription>Configure uma nova integração ou webhook</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="integrationName">Nome</Label>
                      <Input id="integrationName" placeholder="Nome da integração" />
                    </div>
                    <div>
                      <Label htmlFor="integrationUrl">URL</Label>
                      <Input id="integrationUrl" placeholder="https://api.example.com/webhook" />
                    </div>
                    <div>
                      <Label htmlFor="integrationEvents">Eventos</Label>
                      <Textarea id="integrationEvents" placeholder="user.created, user.updated" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button>Criar Integração</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>URL</TableHead>
                      <TableHead>Eventos</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Último Trigger</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {integrations.map((integration) => (
                      <TableRow key={integration.id}>
                        <TableCell className="font-medium">{integration.name}</TableCell>
                        <TableCell className="font-mono text-sm">{integration.url}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {integration.events.map((event) => (
                              <Badge key={event} variant="secondary" className="text-xs">
                                {event}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={integration.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                          >
                            {integration.active ? "Ativo" : "Inativo"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(integration.lastTrigger).toLocaleString("pt-BR")}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                              <Trash2 className="h-4 w-4" />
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
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

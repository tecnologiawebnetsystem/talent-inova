"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import {
  Bell,
  Mail,
  Settings,
  Clock,
  CheckCircle,
  AlertTriangle,
  User,
  Calendar,
  Search,
  Eye,
  Trash2,
  Send,
  Edit,
  Plus,
  BellRing,
  Smartphone,
  Monitor,
} from "lucide-react"

interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  category: string
  timestamp: string
  read: boolean
  actionUrl?: string
  sender?: string
}

interface EmailTemplate {
  id: string
  name: string
  subject: string
  category: string
  active: boolean
  lastModified: string
}

interface NotificationSettings {
  email: boolean
  push: boolean
  desktop: boolean
  mobile: boolean
}

export default function NotificacoesPage() {
  const { user } = useAuth()
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null)
  const [filterType, setFilterType] = useState("todas")
  const [filterCategory, setFilterCategory] = useState("todas")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null)
  const [isEditingTemplate, setIsEditingTemplate] = useState(false)

  const [notificationSettings, setNotificationSettings] = useState<Record<string, NotificationSettings>>({
    chamados: { email: true, push: true, desktop: true, mobile: true },
    projetos: { email: true, push: false, desktop: true, mobile: false },
    financeiro: { email: true, push: true, desktop: false, mobile: true },
    rh: { email: false, push: true, desktop: true, mobile: false },
    sistema: { email: true, push: true, desktop: true, mobile: true },
  })

  const notifications: Notification[] = [
    {
      id: "1",
      title: "Novo chamado atribuído",
      message: "Chamado #TI-005 foi atribuído para você: 'Erro no sistema de relatórios'",
      type: "info",
      category: "chamados",
      timestamp: "2024-01-15 14:30",
      read: false,
      actionUrl: "/gestao-chamados",
      sender: "Sistema de Chamados",
    },
    {
      id: "2",
      title: "SLA próximo do vencimento",
      message: "Chamado #TI-001 vence em 2 horas. Prioridade: Alta",
      type: "warning",
      category: "chamados",
      timestamp: "2024-01-15 13:45",
      read: false,
      actionUrl: "/gestao-chamados",
      sender: "Sistema de SLA",
    },
    {
      id: "3",
      title: "Chamado resolvido",
      message: "Chamado #RH-003 foi marcado como resolvido por Ana Santos",
      type: "success",
      category: "chamados",
      timestamp: "2024-01-15 12:20",
      read: true,
      sender: "Ana Santos",
    },
    {
      id: "4",
      title: "Novo projeto iniciado",
      message: "Projeto 'Sistema de Gestão Avançada' foi iniciado",
      type: "info",
      category: "projetos",
      timestamp: "2024-01-15 10:15",
      read: true,
      actionUrl: "/projetos",
      sender: "João Silva",
    },
    {
      id: "5",
      title: "Pagamento processado",
      message: "Fatura #FAT-2024-015 foi processada com sucesso - R$ 25.000",
      type: "success",
      category: "financeiro",
      timestamp: "2024-01-15 09:30",
      read: true,
      sender: "Sistema Financeiro",
    },
    {
      id: "6",
      title: "Erro no sistema",
      message: "Falha na sincronização de dados. Verificação necessária.",
      type: "error",
      category: "sistema",
      timestamp: "2024-01-15 08:45",
      read: false,
      actionUrl: "/admin/logs",
      sender: "Sistema",
    },
  ]

  const emailTemplates: EmailTemplate[] = [
    {
      id: "1",
      name: "Novo Chamado - Confirmação",
      subject: "Chamado #{ticket_id} recebido - {ticket_subject}",
      category: "chamados",
      active: true,
      lastModified: "2024-01-10",
    },
    {
      id: "2",
      name: "Chamado Atribuído",
      subject: "Chamado #{ticket_id} atribuído para você",
      category: "chamados",
      active: true,
      lastModified: "2024-01-10",
    },
    {
      id: "3",
      name: "SLA Vencendo",
      subject: "URGENTE: Chamado #{ticket_id} próximo do vencimento",
      category: "chamados",
      active: true,
      lastModified: "2024-01-10",
    },
    {
      id: "4",
      name: "Chamado Resolvido",
      subject: "Chamado #{ticket_id} foi resolvido",
      category: "chamados",
      active: true,
      lastModified: "2024-01-10",
    },
    {
      id: "5",
      name: "Projeto Iniciado",
      subject: "Novo projeto iniciado: {project_name}",
      category: "projetos",
      active: true,
      lastModified: "2024-01-08",
    },
  ]

  const filteredNotifications = notifications.filter((notification) => {
    const matchesType = filterType === "todas" || notification.type === filterType
    const matchesCategory = filterCategory === "todas" || notification.category === filterCategory
    const matchesSearch =
      searchTerm === "" ||
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesType && matchesCategory && matchesSearch
  })

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case "error":
        return <AlertTriangle className="w-4 h-4 text-red-600" />
      default:
        return <Bell className="w-4 h-4 text-blue-600" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "success":
        return "border-l-green-500 bg-green-50"
      case "warning":
        return "border-l-yellow-500 bg-yellow-50"
      case "error":
        return "border-l-red-500 bg-red-50"
      default:
        return "border-l-blue-500 bg-blue-50"
    }
  }

  const markAsRead = (id: string) => {
    console.log(`Marcando notificação ${id} como lida`)
    // Aqui seria feita a atualização via API
  }

  const deleteNotification = (id: string) => {
    console.log(`Deletando notificação ${id}`)
    // Aqui seria feita a remoção via API
  }

  const updateNotificationSettings = (category: string, type: keyof NotificationSettings, value: boolean) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [type]: value,
      },
    }))
    console.log(`Atualizando configuração ${category}.${type} para ${value}`)
    // Aqui seria feita a atualização via API
  }

  const sendTestNotification = (category: string) => {
    console.log(`Enviando notificação de teste para categoria ${category}`)
    // Aqui seria enviada uma notificação de teste
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Central de Notificações</h1>
          <p className="text-muted-foreground">Gerencie notificações, emails e alertas do sistema</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-emerald-50">
            {unreadCount} não lidas
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="notificacoes" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="notificacoes">Notificações</TabsTrigger>
          <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
          <TabsTrigger value="templates">Templates Email</TabsTrigger>
          <TabsTrigger value="historico">Histórico</TabsTrigger>
        </TabsList>

        <TabsContent value="notificacoes" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-gray-500" />
                  <Input
                    placeholder="Buscar notificações..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64"
                  />
                </div>

                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todos Tipos</SelectItem>
                    <SelectItem value="info">Informação</SelectItem>
                    <SelectItem value="success">Sucesso</SelectItem>
                    <SelectItem value="warning">Aviso</SelectItem>
                    <SelectItem value="error">Erro</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas</SelectItem>
                    <SelectItem value="chamados">Chamados</SelectItem>
                    <SelectItem value="projetos">Projetos</SelectItem>
                    <SelectItem value="financeiro">Financeiro</SelectItem>
                    <SelectItem value="rh">RH</SelectItem>
                    <SelectItem value="sistema">Sistema</SelectItem>
                  </SelectContent>
                </Select>

                <Badge variant="secondary">{filteredNotifications.length} notificações</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Notifications List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notificações Recentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`border-l-4 rounded-lg p-4 ${getNotificationColor(notification.type)} ${
                      !notification.read ? "shadow-md" : "opacity-75"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{notification.title}</h4>
                            {!notification.read && (
                              <Badge variant="destructive" className="text-xs">
                                Novo
                              </Badge>
                            )}
                            <Badge variant="outline" className="text-xs capitalize">
                              {notification.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{new Date(notification.timestamp).toLocaleString("pt-BR")}</span>
                            </div>
                            {notification.sender && (
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                <span>{notification.sender}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {notification.actionUrl && (
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3 mr-1" />
                            Ver
                          </Button>
                        )}
                        {!notification.read && (
                          <Button variant="outline" size="sm" onClick={() => markAsRead(notification.id)}>
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Marcar como lida
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700 bg-transparent"
                          onClick={() => deleteNotification(notification.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="configuracoes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Preferências de Notificação
              </CardTitle>
              <CardDescription>Configure como e quando receber notificações</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(notificationSettings).map(([category, settings]) => (
                  <div key={category} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-medium capitalize">{category}</h4>
                        <p className="text-sm text-muted-foreground">Configurações para notificações de {category}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => sendTestNotification(category)}
                        className="gap-2"
                      >
                        <Send className="h-3 w-3" />
                        Testar
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center space-x-2">
                        <Switch
                          id={`${category}-email`}
                          checked={settings.email}
                          onCheckedChange={(checked) => updateNotificationSettings(category, "email", checked)}
                        />
                        <div className="flex items-center gap-1">
                          <Mail className="h-4 w-4 text-gray-500" />
                          <Label htmlFor={`${category}-email`} className="text-sm">
                            Email
                          </Label>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch
                          id={`${category}-push`}
                          checked={settings.push}
                          onCheckedChange={(checked) => updateNotificationSettings(category, "push", checked)}
                        />
                        <div className="flex items-center gap-1">
                          <BellRing className="h-4 w-4 text-gray-500" />
                          <Label htmlFor={`${category}-push`} className="text-sm">
                            Push
                          </Label>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch
                          id={`${category}-desktop`}
                          checked={settings.desktop}
                          onCheckedChange={(checked) => updateNotificationSettings(category, "desktop", checked)}
                        />
                        <div className="flex items-center gap-1">
                          <Monitor className="h-4 w-4 text-gray-500" />
                          <Label htmlFor={`${category}-desktop`} className="text-sm">
                            Desktop
                          </Label>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch
                          id={`${category}-mobile`}
                          checked={settings.mobile}
                          onCheckedChange={(checked) => updateNotificationSettings(category, "mobile", checked)}
                        />
                        <div className="flex items-center gap-1">
                          <Smartphone className="h-4 w-4 text-gray-500" />
                          <Label htmlFor={`${category}-mobile`} className="text-sm">
                            Mobile
                          </Label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Templates de Email</h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setSelectedTemplate(null)
                    setIsEditingTemplate(false)
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Template
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{isEditingTemplate ? "Editar" : "Novo"} Template</DialogTitle>
                  <DialogDescription>Configure o template de email</DialogDescription>
                </DialogHeader>
                <EmailTemplateForm template={selectedTemplate} isEditing={isEditingTemplate} />
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {emailTemplates.map((template) => (
              <Card key={template.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{template.name}</h4>
                        <Badge variant={template.active ? "default" : "secondary"}>
                          {template.active ? "Ativo" : "Inativo"}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {template.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{template.subject}</p>
                      <p className="text-xs text-muted-foreground">
                        Última modificação: {new Date(template.lastModified).toLocaleDateString("pt-BR")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedTemplate(template)
                              setIsEditingTemplate(true)
                            }}
                          >
                            <Edit className="h-3 w-3 mr-1" />
                            Editar
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Editar Template</DialogTitle>
                            <DialogDescription>Atualize o template de email</DialogDescription>
                          </DialogHeader>
                          <EmailTemplateForm template={selectedTemplate} isEditing={isEditingTemplate} />
                        </DialogContent>
                      </Dialog>
                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <Send className="h-3 w-3" />
                        Testar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="historico" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Histórico de Notificações
              </CardTitle>
              <CardDescription>Visualize todas as notificações enviadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Histórico completo de notificações será exibido aqui</p>
                <p className="text-sm">Funcionalidade em desenvolvimento</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function EmailTemplateForm({ template, isEditing }: { template: EmailTemplate | null; isEditing: boolean }) {
  const [formData, setFormData] = useState({
    name: template?.name || "",
    subject: template?.subject || "",
    category: template?.category || "chamados",
    active: template?.active || true,
    content: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Salvando template:", formData)
    // Aqui seria feita a atualização via API
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nome do Template</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="category">Categoria</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="chamados">Chamados</SelectItem>
              <SelectItem value="projetos">Projetos</SelectItem>
              <SelectItem value="financeiro">Financeiro</SelectItem>
              <SelectItem value="rh">RH</SelectItem>
              <SelectItem value="sistema">Sistema</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="subject">Assunto do Email</Label>
        <Input
          id="subject"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="Use {variáveis} para personalização"
          required
        />
      </div>

      <div>
        <Label htmlFor="content">Conteúdo do Email</Label>
        <Textarea
          id="content"
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          rows={8}
          placeholder="Conteúdo HTML do email..."
        />
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="active"
          checked={formData.active}
          onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
        />
        <Label htmlFor="active">Template Ativo</Label>
      </div>

      <DialogFooter>
        <Button type="submit">{isEditing ? "Atualizar" : "Criar"} Template</Button>
      </DialogFooter>
    </form>
  )
}

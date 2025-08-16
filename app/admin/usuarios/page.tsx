"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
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
import {
  Users,
  Plus,
  Edit,
  Trash2,
  Shield,
  Eye,
  Clock,
  AlertTriangle,
  CheckCircle,
  UserPlus,
  UserMinus,
  Download,
  Upload,
  Search,
  Key,
  Mail,
  Activity,
} from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: string
  department: string
  status: "active" | "inactive" | "pending" | "suspended"
  lastLogin: string
  createdAt: string
  permissions: string[]
  avatar?: string
  phone?: string
  position?: string
  manager?: string
  onboardingStatus: "completed" | "in-progress" | "not-started"
  securityLevel: "low" | "medium" | "high"
  loginAttempts: number
  twoFactorEnabled: boolean
}

interface AuditLog {
  id: string
  userId: string
  userName: string
  action: string
  details: string
  timestamp: string
  ipAddress: string
  userAgent: string
}

export default function UsuariosPage() {
  const [activeTab, setActiveTab] = useState("usuarios")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isCreateUserOpen, setIsCreateUserOpen] = useState(false)
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false)

  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "João Silva",
      email: "joao@servicospro.com",
      role: "Funcionário",
      department: "TI",
      status: "active",
      lastLogin: "2024-12-15 14:30",
      createdAt: "2024-01-15",
      permissions: ["dashboard", "ponto", "chamados"],
      phone: "(11) 99999-0001",
      position: "Desenvolvedor Senior",
      manager: "Carlos Silva",
      onboardingStatus: "completed",
      securityLevel: "medium",
      loginAttempts: 0,
      twoFactorEnabled: true,
    },
    {
      id: "2",
      name: "Maria Santos",
      email: "maria@servicospro.com",
      role: "Gerente",
      department: "RH",
      status: "active",
      lastLogin: "2024-12-15 09:15",
      createdAt: "2024-01-10",
      permissions: ["dashboard", "gestao_equipe", "relatorios"],
      phone: "(11) 99999-0002",
      position: "Gerente de RH",
      onboardingStatus: "completed",
      securityLevel: "high",
      loginAttempts: 0,
      twoFactorEnabled: true,
    },
    {
      id: "3",
      name: "Pedro Costa",
      email: "pedro@servicospro.com",
      role: "Funcionário",
      department: "Comercial",
      status: "pending",
      lastLogin: "Nunca",
      createdAt: "2024-12-14",
      permissions: ["dashboard", "crm"],
      phone: "(11) 99999-0003",
      position: "Vendedor",
      manager: "Ana Lima",
      onboardingStatus: "in-progress",
      securityLevel: "low",
      loginAttempts: 0,
      twoFactorEnabled: false,
    },
  ])

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    {
      id: "1",
      userId: "1",
      userName: "João Silva",
      action: "Login realizado",
      details: "Login bem-sucedido via web",
      timestamp: "2024-12-15 14:30:25",
      ipAddress: "192.168.1.100",
      userAgent: "Chrome 120.0.0.0",
    },
    {
      id: "2",
      userId: "2",
      userName: "Maria Santos",
      action: "Permissão alterada",
      details: "Adicionada permissão 'admin'",
      timestamp: "2024-12-15 10:15:30",
      ipAddress: "192.168.1.101",
      userAgent: "Firefox 121.0.0.0",
    },
    {
      id: "3",
      userId: "3",
      userName: "Pedro Costa",
      action: "Usuário criado",
      details: "Novo usuário cadastrado no sistema",
      timestamp: "2024-12-14 16:45:12",
      ipAddress: "192.168.1.102",
      userAgent: "Chrome 120.0.0.0",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "suspended":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getOnboardingColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "not-started":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSecurityLevelColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === "all" || user.role === filterRole
    const matchesStatus = filterStatus === "all" || user.status === filterStatus
    return matchesSearch && matchesRole && matchesStatus
  })

  const handleCreateUser = () => {
    // Implementar criação de usuário
    console.log("Criando novo usuário...")
    setIsCreateUserOpen(false)
  }

  const handleBulkAction = (action: string) => {
    // Implementar ações em lote
    console.log(`Executando ação em lote: ${action}`)
  }

  const exportUsers = () => {
    // Implementar exportação
    console.log("Exportando usuários...")
  }

  const importUsers = () => {
    // Implementar importação
    console.log("Importando usuários...")
  }

  const handleAdminPasswordReset = (userId: string) => {
    const user = users.find((u) => u.id === userId)
    if (user) {
      // Gerar senha temporária
      const tempPassword = Math.random().toString(36).slice(-8)
      alert(
        `Senha resetada para ${user.name}!\nSenha temporária: ${tempPassword}\n\nO usuário deve alterar na próxima login.`,
      )
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestão Avançada de Usuários</h1>
          <p className="text-muted-foreground">Controle completo de usuários, permissões e auditoria</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportUsers}>
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button variant="outline" onClick={importUsers}>
            <Upload className="h-4 w-4 mr-2" />
            Importar
          </Button>
          <Dialog open={isCreateUserOpen} onOpenChange={setIsCreateUserOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Novo Usuário
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Criar Novo Usuário</DialogTitle>
                <DialogDescription>Configure um novo usuário no sistema</DialogDescription>
              </DialogHeader>
              <CreateUserForm onSave={handleCreateUser} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{users.length}</p>
                <p className="text-xs text-muted-foreground">Total de Usuários</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{users.filter((u) => u.status === "active").length}</p>
                <p className="text-xs text-muted-foreground">Usuários Ativos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">{users.filter((u) => u.status === "pending").length}</p>
                <p className="text-xs text-muted-foreground">Pendentes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{users.filter((u) => u.twoFactorEnabled).length}</p>
                <p className="text-xs text-muted-foreground">Com 2FA</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="usuarios">Usuários</TabsTrigger>
          <TabsTrigger value="onboarding">Onboarding</TabsTrigger>
          <TabsTrigger value="auditoria">Auditoria</TabsTrigger>
          <TabsTrigger value="seguranca">Segurança</TabsTrigger>
          <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
        </TabsList>

        <TabsContent value="usuarios" className="space-y-6">
          {/* Filters */}
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar usuários..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Cargos</SelectItem>
                <SelectItem value="Administrador">Administrador</SelectItem>
                <SelectItem value="Gerente">Gerente</SelectItem>
                <SelectItem value="Funcionário">Funcionário</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Status</SelectItem>
                <SelectItem value="active">Ativo</SelectItem>
                <SelectItem value="inactive">Inativo</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="suspended">Suspenso</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Users Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuário</TableHead>
                    <TableHead>Cargo/Departamento</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Último Login</TableHead>
                    <TableHead>Segurança</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium">
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{user.role}</p>
                          <p className="text-sm text-muted-foreground">{user.department}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(user.status)}>
                          {user.status === "active"
                            ? "Ativo"
                            : user.status === "inactive"
                              ? "Inativo"
                              : user.status === "pending"
                                ? "Pendente"
                                : "Suspenso"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{user.lastLogin}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge className={getSecurityLevelColor(user.securityLevel)}>
                            {user.securityLevel === "high"
                              ? "Alto"
                              : user.securityLevel === "medium"
                                ? "Médio"
                                : "Baixo"}
                          </Badge>
                          {user.twoFactorEnabled && <Shield className="h-4 w-4 text-green-600" />}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleAdminPasswordReset(user.id)}
                            title="Resetar senha"
                          >
                            <Key className="h-4 w-4" />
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

        <TabsContent value="onboarding" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="h-5 w-5" />
                Onboarding Automatizado
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {users
                .filter((u) => u.onboardingStatus !== "completed")
                .map((user) => (
                  <div key={user.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium">
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium">{user.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {user.position} - {user.department}
                          </p>
                        </div>
                      </div>
                      <Badge className={getOnboardingColor(user.onboardingStatus)}>
                        {user.onboardingStatus === "in-progress" ? "Em Andamento" : "Não Iniciado"}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Progresso do Onboarding</span>
                        <span>{user.onboardingStatus === "in-progress" ? "60%" : "0%"}</span>
                      </div>
                      <Progress value={user.onboardingStatus === "in-progress" ? 60 : 0} className="h-2" />

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm">Conta Criada</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm">Email Enviado</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {user.onboardingStatus === "in-progress" ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <Clock className="h-4 w-4 text-gray-400" />
                          )}
                          <span className="text-sm">Primeiro Login</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">Treinamento</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button size="sm">Enviar Lembrete</Button>
                      <Button size="sm" variant="outline">
                        Reagendar
                      </Button>
                      <Button size="sm" variant="outline">
                        Ver Detalhes
                      </Button>
                    </div>
                  </div>
                ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auditoria" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Log de Auditoria
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuário</TableHead>
                    <TableHead>Ação</TableHead>
                    <TableHead>Detalhes</TableHead>
                    <TableHead>Data/Hora</TableHead>
                    <TableHead>IP</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>
                        <div className="font-medium">{log.userName}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{log.action}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-muted-foreground">{log.details}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{log.timestamp}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-mono">{log.ipAddress}</span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seguranca" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Configurações de Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="forcePasswordChange">Forçar troca de senha</Label>
                  <Switch id="forcePasswordChange" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="twoFactorRequired">2FA obrigatório</Label>
                  <Switch id="twoFactorRequired" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="sessionTimeout">Timeout de sessão</Label>
                  <Select defaultValue="30">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 min</SelectItem>
                      <SelectItem value="30">30 min</SelectItem>
                      <SelectItem value="60">1 hora</SelectItem>
                      <SelectItem value="120">2 horas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="maxLoginAttempts">Máx. tentativas de login</Label>
                  <Select defaultValue="5">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="5">5</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  Alertas de Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="border-l-4 border-red-500 bg-red-50 p-3 rounded">
                  <p className="font-medium text-red-800">3 tentativas de login falharam</p>
                  <p className="text-sm text-red-600">IP: 192.168.1.200 - Há 5 minutos</p>
                </div>
                <div className="border-l-4 border-yellow-500 bg-yellow-50 p-3 rounded">
                  <p className="font-medium text-yellow-800">Usuário sem 2FA há 30 dias</p>
                  <p className="text-sm text-yellow-600">Pedro Costa - Comercial</p>
                </div>
                <div className="border-l-4 border-blue-500 bg-blue-50 p-3 rounded">
                  <p className="font-medium text-blue-800">Login de novo dispositivo</p>
                  <p className="text-sm text-blue-600">Maria Santos - iPhone - Há 2 horas</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="configuracoes" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações Gerais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="defaultRole">Cargo padrão para novos usuários</Label>
                  <Select defaultValue="employee">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="employee">Funcionário</SelectItem>
                      <SelectItem value="supervisor">Supervisor</SelectItem>
                      <SelectItem value="manager">Gerente</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="autoApproval">Aprovação automática</Label>
                  <Switch id="autoApproval" />
                </div>
                <div>
                  <Label htmlFor="emailNotifications">Notificações por email</Label>
                  <Switch id="emailNotifications" defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ações em Lote</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" onClick={() => handleBulkAction("activate")}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Ativar Usuários Selecionados
                </Button>
                <Button
                  className="w-full bg-transparent"
                  variant="outline"
                  onClick={() => handleBulkAction("deactivate")}
                >
                  <UserMinus className="h-4 w-4 mr-2" />
                  Desativar Usuários Selecionados
                </Button>
                <Button
                  className="w-full bg-transparent"
                  variant="outline"
                  onClick={() => handleBulkAction("reset-password")}
                >
                  <Key className="h-4 w-4 mr-2" />
                  Resetar Senhas
                </Button>
                <Button
                  className="w-full bg-transparent"
                  variant="outline"
                  onClick={() => handleBulkAction("send-notification")}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Enviar Notificação
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function CreateUserForm({ onSave }: { onSave: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    department: "",
    position: "",
    manager: "",
    phone: "",
    securityLevel: "medium",
    twoFactorEnabled: false,
    autoOnboarding: true,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nome Completo</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="role">Cargo</Label>
          <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o cargo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Administrador">Administrador</SelectItem>
              <SelectItem value="Gerente">Gerente</SelectItem>
              <SelectItem value="Supervisor">Supervisor</SelectItem>
              <SelectItem value="Funcionário">Funcionário</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="department">Departamento</Label>
          <Select
            value={formData.department}
            onValueChange={(value) => setFormData({ ...formData, department: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione o departamento" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="TI">Tecnologia da Informação</SelectItem>
              <SelectItem value="RH">Recursos Humanos</SelectItem>
              <SelectItem value="Financeiro">Financeiro</SelectItem>
              <SelectItem value="Comercial">Comercial</SelectItem>
              <SelectItem value="Operacional">Operacional</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="position">Posição</Label>
          <Input
            id="position"
            value={formData.position}
            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
            placeholder="Ex: Desenvolvedor Senior"
          />
        </div>
        <div>
          <Label htmlFor="phone">Telefone</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="(11) 99999-0000"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="manager">Gerente Direto</Label>
        <Select value={formData.manager} onValueChange={(value) => setFormData({ ...formData, manager: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o gerente" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Carlos Silva">Carlos Silva</SelectItem>
            <SelectItem value="Ana Santos">Ana Santos</SelectItem>
            <SelectItem value="Roberto Lima">Roberto Lima</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="securityLevel">Nível de Segurança</Label>
          <Select
            value={formData.securityLevel}
            onValueChange={(value) => setFormData({ ...formData, securityLevel: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Baixo</SelectItem>
              <SelectItem value="medium">Médio</SelectItem>
              <SelectItem value="high">Alto</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="twoFactor">Habilitar 2FA</Label>
          <Switch
            id="twoFactor"
            checked={formData.twoFactorEnabled}
            onCheckedChange={(checked) => setFormData({ ...formData, twoFactorEnabled: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="autoOnboarding">Onboarding Automático</Label>
          <Switch
            id="autoOnboarding"
            checked={formData.autoOnboarding}
            onCheckedChange={(checked) => setFormData({ ...formData, autoOnboarding: checked })}
          />
        </div>
      </div>

      <DialogFooter>
        <Button type="submit">Criar Usuário</Button>
      </DialogFooter>
    </form>
  )
}

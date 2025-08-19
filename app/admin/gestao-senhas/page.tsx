"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Key, Shield, Clock, AlertTriangle, CheckCircle, RefreshCw, Mail, History, Settings, Users } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

interface PasswordPolicy {
  minLength: number
  requireUppercase: boolean
  requireLowercase: boolean
  requireNumbers: boolean
  requireSpecialChars: boolean
  maxAge: number
  preventReuse: number
}

interface PasswordHistory {
  id: string
  userId: string
  userName: string
  action: "reset" | "change" | "force_change"
  timestamp: string
  resetBy?: string
  reason?: string
}

export default function GestaoSenhasPage() {
  const [activeTab, setActiveTab] = useState("politicas")
  const [selectedUser, setSelectedUser] = useState("")
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false)

  const [passwordPolicy, setPasswordPolicy] = useState<PasswordPolicy>({
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: false,
    maxAge: 90,
    preventReuse: 5,
  })

  const [passwordHistory, setPasswordHistory] = useState<PasswordHistory[]>([
    {
      id: "1",
      userId: "1",
      userName: "João Silva",
      action: "reset",
      timestamp: "2024-12-15 14:30",
      resetBy: "Admin",
      reason: "Solicitação do usuário",
    },
    {
      id: "2",
      userId: "2",
      userName: "Maria Santos",
      action: "change",
      timestamp: "2024-12-14 09:15",
    },
    {
      id: "3",
      userId: "3",
      userName: "Pedro Costa",
      action: "force_change",
      timestamp: "2024-12-13 16:45",
      resetBy: "Sistema",
      reason: "Senha expirada",
    },
  ])

  const users = [
    { id: "1", name: "João Silva", email: "joao@servicospro.com", lastPasswordChange: "2024-11-15", status: "active" },
    {
      id: "2",
      name: "Maria Santos",
      email: "maria@servicospro.com",
      lastPasswordChange: "2024-12-14",
      status: "active",
    },
    {
      id: "3",
      name: "Pedro Costa",
      email: "pedro@servicospro.com",
      lastPasswordChange: "2024-10-20",
      status: "expired",
    },
  ]

  const handleBulkPasswordReset = () => {
    alert("Senhas resetadas em lote! Emails enviados aos usuários.")
  }

  const handleForcePasswordChange = () => {
    alert("Usuários selecionados serão obrigados a alterar senha no próximo login.")
  }

  const handleIndividualReset = () => {
    const user = users.find((u) => u.id === selectedUser)
    if (user) {
      const tempPassword = Math.random().toString(36).slice(-8)
      alert(`Senha resetada para ${user.name}!\nSenha temporária: ${tempPassword}`)
      setIsResetDialogOpen(false)
    }
  }

  const getPasswordStatus = (lastChange: string) => {
    const daysSince = Math.floor((new Date().getTime() - new Date(lastChange).getTime()) / (1000 * 60 * 60 * 24))
    if (daysSince > passwordPolicy.maxAge) return "expired"
    if (daysSince > passwordPolicy.maxAge - 7) return "expiring"
    return "valid"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "valid":
        return "bg-green-100 text-green-800"
      case "expiring":
        return "bg-yellow-100 text-yellow-800"
      case "expired":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Gestão de Senhas</h1>
            <p className="text-muted-foreground">Controle de políticas, reset e histórico de senhas</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleBulkPasswordReset}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset em Lote
            </Button>
            <Button onClick={handleForcePasswordChange}>
              <Shield className="h-4 w-4 mr-2" />
              Forçar Alteração
            </Button>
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
                  <p className="text-2xl font-bold">
                    {users.filter((u) => getPasswordStatus(u.lastPasswordChange) === "valid").length}
                  </p>
                  <p className="text-xs text-muted-foreground">Senhas Válidas</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-yellow-600" />
                <div>
                  <p className="text-2xl font-bold">
                    {users.filter((u) => getPasswordStatus(u.lastPasswordChange) === "expiring").length}
                  </p>
                  <p className="text-xs text-muted-foreground">Expirando</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <div>
                  <p className="text-2xl font-bold">
                    {users.filter((u) => getPasswordStatus(u.lastPasswordChange) === "expired").length}
                  </p>
                  <p className="text-xs text-muted-foreground">Expiradas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="politicas">Políticas</TabsTrigger>
            <TabsTrigger value="usuarios">Usuários</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
            <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="politicas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Política de Senhas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="minLength">Comprimento Mínimo</Label>
                      <Select
                        value={passwordPolicy.minLength.toString()}
                        onValueChange={(value) =>
                          setPasswordPolicy({ ...passwordPolicy, minLength: Number.parseInt(value) })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="6">6 caracteres</SelectItem>
                          <SelectItem value="8">8 caracteres</SelectItem>
                          <SelectItem value="10">10 caracteres</SelectItem>
                          <SelectItem value="12">12 caracteres</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="maxAge">Validade da Senha (dias)</Label>
                      <Select
                        value={passwordPolicy.maxAge.toString()}
                        onValueChange={(value) =>
                          setPasswordPolicy({ ...passwordPolicy, maxAge: Number.parseInt(value) })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30">30 dias</SelectItem>
                          <SelectItem value="60">60 dias</SelectItem>
                          <SelectItem value="90">90 dias</SelectItem>
                          <SelectItem value="180">180 dias</SelectItem>
                          <SelectItem value="365">1 ano</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="preventReuse">Prevenir Reutilização</Label>
                      <Select
                        value={passwordPolicy.preventReuse.toString()}
                        onValueChange={(value) =>
                          setPasswordPolicy({ ...passwordPolicy, preventReuse: Number.parseInt(value) })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3">Últimas 3 senhas</SelectItem>
                          <SelectItem value="5">Últimas 5 senhas</SelectItem>
                          <SelectItem value="10">Últimas 10 senhas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="requireUppercase">Letras Maiúsculas</Label>
                      <Switch
                        id="requireUppercase"
                        checked={passwordPolicy.requireUppercase}
                        onCheckedChange={(checked) =>
                          setPasswordPolicy({ ...passwordPolicy, requireUppercase: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="requireLowercase">Letras Minúsculas</Label>
                      <Switch
                        id="requireLowercase"
                        checked={passwordPolicy.requireLowercase}
                        onCheckedChange={(checked) =>
                          setPasswordPolicy({ ...passwordPolicy, requireLowercase: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="requireNumbers">Números</Label>
                      <Switch
                        id="requireNumbers"
                        checked={passwordPolicy.requireNumbers}
                        onCheckedChange={(checked) => setPasswordPolicy({ ...passwordPolicy, requireNumbers: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="requireSpecialChars">Caracteres Especiais</Label>
                      <Switch
                        id="requireSpecialChars"
                        checked={passwordPolicy.requireSpecialChars}
                        onCheckedChange={(checked) =>
                          setPasswordPolicy({ ...passwordPolicy, requireSpecialChars: checked })
                        }
                      />
                    </div>
                  </div>
                </div>

                <Button>Salvar Política</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="usuarios" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Status das Senhas por Usuário
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Usuário</TableHead>
                      <TableHead>Última Alteração</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Dias Restantes</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => {
                      const status = getPasswordStatus(user.lastPasswordChange)
                      const daysSince = Math.floor(
                        (new Date().getTime() - new Date(user.lastPasswordChange).getTime()) / (1000 * 60 * 60 * 24),
                      )
                      const daysRemaining = passwordPolicy.maxAge - daysSince

                      return (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{user.name}</p>
                              <p className="text-sm text-muted-foreground">{user.email}</p>
                            </div>
                          </TableCell>
                          <TableCell>{user.lastPasswordChange}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(status)}>
                              {status === "valid" ? "Válida" : status === "expiring" ? "Expirando" : "Expirada"}
                            </Badge>
                          </TableCell>
                          <TableCell>{daysRemaining > 0 ? `${daysRemaining} dias` : "Expirada"}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" size="sm" onClick={() => setSelectedUser(user.id)}>
                                    <Key className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Resetar Senha</DialogTitle>
                                    <DialogDescription>Resetar senha para {user.name}</DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <p>Uma senha temporária será gerada e enviada por email.</p>
                                    <p className="text-sm text-muted-foreground">
                                      O usuário será obrigado a alterar a senha no próximo login.
                                    </p>
                                  </div>
                                  <DialogFooter>
                                    <Button onClick={handleIndividualReset}>Resetar Senha</Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                              <Button variant="outline" size="sm">
                                <Mail className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="historico" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Histórico de Alterações
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Usuário</TableHead>
                      <TableHead>Ação</TableHead>
                      <TableHead>Data/Hora</TableHead>
                      <TableHead>Executado Por</TableHead>
                      <TableHead>Motivo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {passwordHistory.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell>{entry.userName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {entry.action === "reset"
                              ? "Reset"
                              : entry.action === "change"
                                ? "Alteração"
                                : "Forçar Alteração"}
                          </Badge>
                        </TableCell>
                        <TableCell>{entry.timestamp}</TableCell>
                        <TableCell>{entry.resetBy || "Próprio usuário"}</TableCell>
                        <TableCell>{entry.reason || "-"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="configuracoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configurações Avançadas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="autoNotify">Notificar sobre expiração</Label>
                  <Switch id="autoNotify" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="allowSelfReset">Permitir auto-reset</Label>
                  <Switch id="allowSelfReset" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="logAllChanges">Log todas as alterações</Label>
                  <Switch id="logAllChanges" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="requireAdminApproval">Aprovação admin para reset</Label>
                  <Switch id="requireAdminApproval" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

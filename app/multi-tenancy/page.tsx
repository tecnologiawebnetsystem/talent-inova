"use client"

import { useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Building2,
  Users,
  DollarSign,
  Settings,
  Palette,
  Database,
  Shield,
  TrendingUp,
  Plus,
  Edit,
  Eye,
  BarChart3,
  Server,
  Zap,
} from "lucide-react"

export default function MultiTenancyPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isNovoTenantOpen, setIsNovoTenantOpen] = useState(false)
  const [isConfiguracaoOpen, setIsConfiguracaoOpen] = useState(false)

  // Mock data para tenants
  const tenants = [
    {
      id: 1,
      nome: "TechCorp Solutions",
      dominio: "techcorp.servicos.app",
      plano: "Enterprise",
      usuarios: 150,
      status: "Ativo",
      faturamento: "R$ 12.500,00",
      ultimoAcesso: "2024-11-25",
      armazenamento: 85,
      cpu: 45,
      memoria: 62,
      customizacao: {
        logo: "/placeholder.svg?height=40&width=120",
        corPrimaria: "#3B82F6",
        corSecundaria: "#10B981",
      },
    },
    {
      id: 2,
      nome: "Indústria Moderna Ltda",
      dominio: "moderna.servicos.app",
      plano: "Professional",
      usuarios: 85,
      status: "Ativo",
      faturamento: "R$ 7.800,00",
      ultimoAcesso: "2024-11-24",
      armazenamento: 62,
      cpu: 32,
      memoria: 48,
      customizacao: {
        logo: "/placeholder.svg?height=40&width=120",
        corPrimaria: "#EF4444",
        corSecundaria: "#F59E0B",
      },
    },
    {
      id: 3,
      nome: "StartupTech Inc",
      dominio: "startup.servicos.app",
      plano: "Starter",
      usuarios: 25,
      status: "Trial",
      faturamento: "R$ 2.400,00",
      ultimoAcesso: "2024-11-25",
      armazenamento: 28,
      cpu: 18,
      memoria: 25,
      customizacao: {
        logo: "/placeholder.svg?height=40&width=120",
        corPrimaria: "#8B5CF6",
        corSecundaria: "#EC4899",
      },
    },
  ]

  const planos = [
    {
      nome: "Starter",
      preco: "R$ 99,00",
      usuarios: "Até 50 usuários",
      armazenamento: "100GB",
      suporte: "Email",
      features: ["Dashboard básico", "Relatórios simples", "API limitada"],
    },
    {
      nome: "Professional",
      preco: "R$ 299,00",
      usuarios: "Até 200 usuários",
      armazenamento: "500GB",
      suporte: "Chat + Email",
      features: ["Todos os módulos", "Relatórios avançados", "API completa", "White label"],
    },
    {
      nome: "Enterprise",
      preco: "R$ 599,00",
      usuarios: "Usuários ilimitados",
      armazenamento: "2TB",
      suporte: "Dedicado 24/7",
      features: ["Customização total", "SLA garantido", "Backup automático", "Integração premium"],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-800"
      case "Trial":
        return "bg-blue-100 text-blue-800"
      case "Suspenso":
        return "bg-red-100 text-red-800"
      case "Inativo":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPlanoColor = (plano: string) => {
    switch (plano) {
      case "Enterprise":
        return "bg-purple-100 text-purple-800"
      case "Professional":
        return "bg-blue-100 text-blue-800"
      case "Starter":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Multi-Tenancy Empresarial</h1>
            <p className="text-gray-600 mt-1">Gerencie múltiplas empresas clientes com isolamento completo</p>
          </div>

          <div className="flex gap-2">
            <Dialog open={isConfiguracaoOpen} onOpenChange={setIsConfiguracaoOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Configurações Globais
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Configurações Globais</DialogTitle>
                  <DialogDescription>Configure parâmetros gerais do sistema multi-tenant</DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="maxTenants">Máximo de Tenants</Label>
                      <Input id="maxTenants" type="number" defaultValue="100" />
                    </div>
                    <div>
                      <Label htmlFor="backupFreq">Frequência de Backup</Label>
                      <Select defaultValue="daily">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hourly">A cada hora</SelectItem>
                          <SelectItem value="daily">Diário</SelectItem>
                          <SelectItem value="weekly">Semanal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="autoScaling">Auto Scaling</Label>
                      <Switch id="autoScaling" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="monitoring">Monitoramento Avançado</Label>
                      <Switch id="monitoring" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="analytics">Analytics Globais</Label>
                      <Switch id="analytics" defaultChecked />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsConfiguracaoOpen(false)}>
                    Cancelar
                  </Button>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Salvar Configurações</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog open={isNovoTenantOpen} onOpenChange={setIsNovoTenantOpen}>
              <DialogTrigger asChild>
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Tenant
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Criar Novo Tenant</DialogTitle>
                  <DialogDescription>Configure uma nova empresa cliente no sistema</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nomeEmpresa">Nome da Empresa</Label>
                      <Input id="nomeEmpresa" placeholder="Ex: TechCorp Solutions" />
                    </div>
                    <div>
                      <Label htmlFor="dominio">Subdomínio</Label>
                      <div className="flex">
                        <Input id="dominio" placeholder="techcorp" className="rounded-r-none" />
                        <div className="px-3 py-2 bg-gray-100 border border-l-0 rounded-r text-sm text-gray-600">
                          .servicos.app
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="plano">Plano</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o plano" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="starter">Starter - R$ 99/mês</SelectItem>
                          <SelectItem value="professional">Professional - R$ 299/mês</SelectItem>
                          <SelectItem value="enterprise">Enterprise - R$ 599/mês</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="usuarios">Limite de Usuários</Label>
                      <Input id="usuarios" type="number" placeholder="50" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="adminEmail">Email do Administrador</Label>
                    <Input id="adminEmail" type="email" placeholder="admin@techcorp.com" />
                  </div>
                  <div>
                    <Label htmlFor="observacoes">Observações</Label>
                    <Textarea id="observacoes" placeholder="Notas sobre o cliente..." rows={3} />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsNovoTenantOpen(false)}>
                    Cancelar
                  </Button>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Criar Tenant</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="tenants">Tenants</TabsTrigger>
            <TabsTrigger value="planos">Planos</TabsTrigger>
            <TabsTrigger value="recursos">Recursos</TabsTrigger>
            <TabsTrigger value="faturamento">Faturamento</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* KPIs Globais */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total de Tenants</CardTitle>
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">24</div>
                  <p className="text-xs text-muted-foreground">+3 este mês</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Usuários Ativos</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2,847</div>
                  <p className="text-xs text-muted-foreground">+12% vs mês anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Receita Mensal</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">R$ 89.4K</div>
                  <p className="text-xs text-muted-foreground">+18% vs mês anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Uptime Médio</CardTitle>
                  <Server className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">99.9%</div>
                  <p className="text-xs text-muted-foreground">SLA garantido</p>
                </CardContent>
              </Card>
            </div>

            {/* Gráficos e Métricas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                    Crescimento de Tenants
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Novembro 2024</span>
                        <span>8 novos</span>
                      </div>
                      <Progress value={80} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Outubro 2024</span>
                        <span>6 novos</span>
                      </div>
                      <Progress value={60} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Setembro 2024</span>
                        <span>4 novos</span>
                      </div>
                      <Progress value={40} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-600" />
                    Uso de Recursos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>CPU Global</span>
                        <span>68%</span>
                      </div>
                      <Progress value={68} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Memória</span>
                        <span>54%</span>
                      </div>
                      <Progress value={54} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Armazenamento</span>
                        <span>72%</span>
                      </div>
                      <Progress value={72} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tenants" className="space-y-6">
            <div className="space-y-4">
              {tenants.map((tenant) => (
                <Card key={tenant.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: tenant.customizacao.corPrimaria + "20" }}
                        >
                          <Building2 className="h-6 w-6" style={{ color: tenant.customizacao.corPrimaria }} />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{tenant.nome}</h3>
                          <p className="text-gray-600">{tenant.dominio}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(tenant.status)}>{tenant.status}</Badge>
                        <Badge className={getPlanoColor(tenant.plano)}>{tenant.plano}</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm mb-4">
                      <div>
                        <span className="font-medium text-gray-500">Usuários:</span>
                        <p className="font-semibold mt-1">{tenant.usuarios}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">Faturamento:</span>
                        <p className="font-semibold mt-1 text-green-600">{tenant.faturamento}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">Último Acesso:</span>
                        <p className="mt-1">{new Date(tenant.ultimoAcesso).toLocaleDateString("pt-BR")}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">CPU:</span>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress value={tenant.cpu} className="h-1 flex-1" />
                          <span className="text-xs">{tenant.cpu}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">Storage:</span>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress value={tenant.armazenamento} className="h-1 flex-1" />
                          <span className="text-xs">{tenant.armazenamento}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: tenant.customizacao.corPrimaria }}
                      ></div>
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: tenant.customizacao.corSecundaria }}
                      ></div>
                      <span className="text-xs text-gray-500 ml-2">Cores personalizadas</span>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Visualizar
                      </Button>
                      <Button variant="outline" size="sm">
                        <Palette className="h-4 w-4 mr-2" />
                        Customizar
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4 mr-2" />
                        Configurar
                      </Button>
                      <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                        <Edit className="h-4 w-4 mr-2" />
                        Gerenciar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="planos" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {planos.map((plano, index) => (
                <Card
                  key={index}
                  className={`relative ${plano.nome === "Professional" ? "border-emerald-500 border-2" : ""}`}
                >
                  {plano.nome === "Professional" && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-emerald-600 text-white">Mais Popular</Badge>
                    </div>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl">{plano.nome}</CardTitle>
                    <div className="text-3xl font-bold text-emerald-600">{plano.preco}</div>
                    <CardDescription>por mês</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{plano.usuarios}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Database className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">{plano.armazenamento} de armazenamento</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-gray-500" />
                        <span className="text-sm">Suporte {plano.suporte}</span>
                      </div>
                    </div>
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2">Recursos inclusos:</h4>
                      <ul className="space-y-1">
                        {plano.features.map((feature, idx) => (
                          <li key={idx} className="text-sm text-gray-600">
                            • {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Selecionar Plano</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="recursos" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Server className="h-5 w-5 text-blue-600" />
                    Infraestrutura
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">8</div>
                      <div className="text-sm text-gray-600">Servidores Ativos</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">99.9%</div>
                      <div className="text-sm text-gray-600">Uptime</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>CPU Total</span>
                      <span>68% utilizado</span>
                    </div>
                    <Progress value={68} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-purple-600" />
                    Banco de Dados
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">24</div>
                      <div className="text-sm text-gray-600">Databases</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">2.4TB</div>
                      <div className="text-sm text-gray-600">Dados Totais</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Armazenamento</span>
                      <span>72% utilizado</span>
                    </div>
                    <Progress value={72} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="faturamento" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Receita por Mês
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span className="font-medium">Novembro 2024</span>
                      <span className="font-bold text-green-600">R$ 89.400,00</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">Outubro 2024</span>
                      <span className="font-bold">R$ 76.200,00</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">Setembro 2024</span>
                      <span className="font-bold">R$ 68.900,00</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-blue-600" />
                    Métricas Financeiras
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500">MRR (Receita Recorrente)</div>
                    <div className="text-2xl font-bold text-blue-600">R$ 89.4K</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">ARR (Receita Anual)</div>
                    <div className="text-2xl font-bold">R$ 1.07M</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Churn Rate</div>
                    <div className="text-2xl font-bold text-red-600">2.1%</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  FileText,
  PenTool,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Search,
  Plus,
  Download,
  Eye,
  Edit,
  Copy,
  Brain,
  Zap,
  BarChart3,
} from "lucide-react"

export default function ContratosPage() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Contratos Inteligentes</h1>
            <p className="text-slate-600 mt-1">Geração automática, assinatura digital e gestão completa</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Relatório
            </Button>
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4" />
              Novo Contrato
            </Button>
          </div>
        </div>

        {/* KPIs Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contratos Ativos</CardTitle>
              <FileText className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">47</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600">+8</span> este mês
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 3.2M</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-emerald-600">+15%</span> vs mês anterior
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Renovações</CardTitle>
              <Calendar className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-orange-600">Próximos 30 dias</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taxa Renovação</CardTitle>
              <Brain className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-purple-600">Previsão IA</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="contratos">Contratos</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="assinaturas">Assinaturas</TabsTrigger>
            <TabsTrigger value="renovacoes">Renovações</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Contratos por Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Contratos por Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { status: "Ativos", count: 47, percentage: 65, color: "bg-emerald-500" },
                      { status: "Aguardando Assinatura", count: 12, percentage: 17, color: "bg-orange-500" },
                      { status: "Em Negociação", count: 8, percentage: 11, color: "bg-blue-500" },
                      { status: "Vencidos", count: 5, percentage: 7, color: "bg-red-500" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                          <span className="text-sm">{item.status}</span>
                        </div>
                        <div className="flex items-center gap-3 flex-1 ml-4">
                          <Progress value={item.percentage} className="flex-1 h-2" />
                          <span className="text-sm font-medium w-8">{item.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Geração Automática */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-600" />
                    Geração Automática IA
                  </CardTitle>
                  <CardDescription>Contratos gerados automaticamente este mês</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-600 mb-2">23</div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Economia de tempo</span>
                      <span className="font-medium">156 horas</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Precisão</span>
                      <span className="font-medium">98.5%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Aprovação automática</span>
                      <span className="font-medium">87%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Alertas e Notificações */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  Alertas e Ações Necessárias
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      type: "warning",
                      message: "5 contratos vencem em 15 dias",
                      action: "Iniciar renovação",
                      value: "R$ 450K",
                      urgent: true,
                    },
                    {
                      type: "info",
                      message: "3 assinaturas pendentes há 7 dias",
                      action: "Enviar lembrete",
                      value: "R$ 180K",
                      urgent: true,
                    },
                    {
                      type: "success",
                      message: "12 contratos renovados automaticamente",
                      action: "Revisar",
                      value: "R$ 890K",
                      urgent: false,
                    },
                    {
                      type: "warning",
                      message: "Template de serviços precisa atualização",
                      action: "Atualizar",
                      value: "",
                      urgent: false,
                    },
                  ].map((alert, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        alert.urgent ? "bg-orange-50 border-orange-200" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {alert.type === "warning" && <AlertTriangle className="h-4 w-4 text-orange-600" />}
                        {alert.type === "info" && <Clock className="h-4 w-4 text-blue-600" />}
                        {alert.type === "success" && <CheckCircle className="h-4 w-4 text-emerald-600" />}
                        <div>
                          <div className="text-sm">{alert.message}</div>
                          {alert.value && <div className="text-xs text-muted-foreground">{alert.value}</div>}
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        {alert.action}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contratos Tab */}
          <TabsContent value="contratos" className="space-y-6">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar contratos..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="ativo">Ativo</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="vencido">Vencido</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Cliente" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos Clientes</SelectItem>
                  <SelectItem value="tech-corp">Tech Corp</SelectItem>
                  <SelectItem value="inovacao">Inovação Ltda</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Lista de Contratos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: "CTR-2024-001",
                      client: "Tech Corp",
                      service: "Desenvolvimento de Sistema",
                      value: "R$ 85.000",
                      start: "01/01/2024",
                      end: "31/12/2024",
                      status: "Ativo",
                      renewal: "Auto",
                    },
                    {
                      id: "CTR-2024-002",
                      client: "Inovação Ltda",
                      service: "Consultoria em TI",
                      value: "R$ 45.000",
                      start: "15/01/2024",
                      end: "15/07/2024",
                      status: "Ativo",
                      renewal: "Manual",
                    },
                    {
                      id: "CTR-2024-003",
                      client: "Digital Solutions",
                      service: "Suporte Técnico",
                      value: "R$ 24.000",
                      start: "01/02/2024",
                      end: "01/02/2025",
                      status: "Aguardando Assinatura",
                      renewal: "Auto",
                    },
                    {
                      id: "CTR-2024-004",
                      client: "StartUp Inc",
                      service: "Desenvolvimento Mobile",
                      value: "R$ 120.000",
                      start: "10/01/2024",
                      end: "10/06/2024",
                      status: "Em Negociação",
                      renewal: "Manual",
                    },
                  ].map((contract, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <FileText className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium">{contract.id}</div>
                          <div className="text-sm text-muted-foreground">{contract.client}</div>
                          <div className="text-xs text-muted-foreground">{contract.service}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-sm font-medium">{contract.value}</div>
                          <div className="text-xs text-muted-foreground">
                            {contract.start} - {contract.end}
                          </div>
                        </div>
                        <div className="text-center">
                          <Badge
                            variant={
                              contract.status === "Ativo"
                                ? "default"
                                : contract.status === "Aguardando Assinatura"
                                  ? "secondary"
                                  : contract.status === "Em Negociação"
                                    ? "outline"
                                    : "destructive"
                            }
                          >
                            {contract.status}
                          </Badge>
                          <div className="text-xs text-muted-foreground mt-1">Renovação: {contract.renewal}</div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Copy className="h-5 w-5" />
                  Templates de Contratos
                </CardTitle>
                <CardDescription>Templates inteligentes para geração automática</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      name: "Desenvolvimento de Software",
                      description: "Template para projetos de desenvolvimento",
                      usage: 23,
                      lastUpdate: "15/01/2024",
                      ai: true,
                    },
                    {
                      name: "Consultoria em TI",
                      description: "Serviços de consultoria e assessoria",
                      usage: 18,
                      lastUpdate: "12/01/2024",
                      ai: true,
                    },
                    {
                      name: "Suporte Técnico",
                      description: "Contratos de suporte e manutenção",
                      usage: 31,
                      lastUpdate: "10/01/2024",
                      ai: false,
                    },
                    {
                      name: "Licenciamento de Software",
                      description: "Licenças e direitos de uso",
                      usage: 12,
                      lastUpdate: "08/01/2024",
                      ai: true,
                    },
                    {
                      name: "Treinamento Corporativo",
                      description: "Cursos e capacitação empresarial",
                      usage: 8,
                      lastUpdate: "05/01/2024",
                      ai: false,
                    },
                    {
                      name: "Integração de Sistemas",
                      description: "Projetos de integração e APIs",
                      usage: 15,
                      lastUpdate: "03/01/2024",
                      ai: true,
                    },
                  ].map((template, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">{template.name}</CardTitle>
                          {template.ai && (
                            <Badge variant="secondary" className="gap-1">
                              <Brain className="h-3 w-3" />
                              IA
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-xs">{template.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="space-y-2 text-xs text-muted-foreground">
                          <div className="flex justify-between">
                            <span>Usado</span>
                            <span>{template.usage}x</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Atualizado</span>
                            <span>{template.lastUpdate}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                            <Eye className="h-3 w-3 mr-1" />
                            Ver
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                            <Edit className="h-3 w-3 mr-1" />
                            Editar
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Assinaturas Tab */}
          <TabsContent value="assinaturas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PenTool className="h-5 w-5" />
                  Assinaturas Digitais
                </CardTitle>
                <CardDescription>Contratos aguardando assinatura</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      contract: "CTR-2024-003",
                      client: "Digital Solutions",
                      sent: "10/01/2024",
                      expires: "25/01/2024",
                      status: "Pendente",
                      signers: ["Cliente", "Gerente"],
                      signed: 1,
                    },
                    {
                      contract: "CTR-2024-005",
                      client: "Nova Empresa",
                      sent: "12/01/2024",
                      expires: "27/01/2024",
                      status: "Pendente",
                      signers: ["Cliente", "Diretor", "Jurídico"],
                      signed: 2,
                    },
                    {
                      contract: "CTR-2024-006",
                      client: "Tech Startup",
                      sent: "14/01/2024",
                      expires: "29/01/2024",
                      status: "Assinado",
                      signers: ["Cliente", "Gerente"],
                      signed: 2,
                    },
                  ].map((signature, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <PenTool className="h-4 w-4 text-purple-600" />
                        </div>
                        <div>
                          <div className="font-medium">{signature.contract}</div>
                          <div className="text-sm text-muted-foreground">{signature.client}</div>
                          <div className="text-xs text-muted-foreground">
                            Enviado: {signature.sent} • Expira: {signature.expires}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-sm font-medium">
                            {signature.signed}/{signature.signers.length}
                          </div>
                          <div className="text-xs text-muted-foreground">assinaturas</div>
                          <Progress
                            value={(signature.signed / signature.signers.length) * 100}
                            className="w-16 h-1 mt-1"
                          />
                        </div>
                        <Badge
                          variant={
                            signature.status === "Assinado"
                              ? "default"
                              : signature.status === "Pendente"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {signature.status}
                        </Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            Lembrete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Renovações Tab */}
          <TabsContent value="renovacoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Renovações Automáticas
                </CardTitle>
                <CardDescription>Contratos com renovação programada</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      contract: "CTR-2024-001",
                      client: "Tech Corp",
                      current: "R$ 85.000",
                      renewal: "R$ 92.000",
                      date: "31/12/2024",
                      days: 345,
                      auto: true,
                      probability: 95,
                    },
                    {
                      contract: "CTR-2023-045",
                      client: "Empresa ABC",
                      current: "R$ 65.000",
                      renewal: "R$ 68.000",
                      date: "15/02/2024",
                      days: 30,
                      auto: true,
                      probability: 87,
                    },
                    {
                      contract: "CTR-2023-052",
                      client: "Consultoria XYZ",
                      current: "R$ 45.000",
                      renewal: "R$ 48.000",
                      date: "28/02/2024",
                      days: 43,
                      auto: false,
                      probability: 72,
                    },
                  ].map((renewal, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                          <Calendar className="h-4 w-4 text-emerald-600" />
                        </div>
                        <div>
                          <div className="font-medium">{renewal.contract}</div>
                          <div className="text-sm text-muted-foreground">{renewal.client}</div>
                          <div className="text-xs text-muted-foreground">
                            Renovação em {renewal.days} dias ({renewal.date})
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Atual</div>
                          <div className="font-medium">{renewal.current}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Renovação</div>
                          <div className="font-medium text-emerald-600">{renewal.renewal}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-muted-foreground">Probabilidade</div>
                          <div className="flex items-center gap-1">
                            <Brain className="h-3 w-3 text-purple-600" />
                            <span className="text-sm font-medium">{renewal.probability}%</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={renewal.auto ? "default" : "secondary"}>
                            {renewal.auto ? "Auto" : "Manual"}
                          </Badge>
                          <Button size="sm" variant="outline">
                            Configurar
                          </Button>
                        </div>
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

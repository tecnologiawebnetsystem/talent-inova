import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Users,
  Target,
  DollarSign,
  Phone,
  Mail,
  Star,
  Brain,
  Filter,
  Search,
  Plus,
  BarChart3,
  PieChart,
  Activity,
} from "lucide-react"

export default function CRMPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">CRM Avançado</h1>
            <p className="text-slate-600 mt-1">Gestão inteligente de relacionamento com clientes</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4" />
              Novo Lead
            </Button>
          </div>
        </div>

        {/* KPIs Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Leads Ativos</CardTitle>
              <Users className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-emerald-600">+12%</span> vs mês anterior
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taxa Conversão</CardTitle>
              <Target className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24.8%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600">+3.2%</span> vs mês anterior
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Pipeline</CardTitle>
              <DollarSign className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 2.4M</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-purple-600">+18%</span> vs mês anterior
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Previsão IA</CardTitle>
              <Brain className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 890K</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-orange-600">87%</span> confiança
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="pipeline" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
            <TabsTrigger value="leads">Leads</TabsTrigger>
            <TabsTrigger value="clientes">Clientes</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="automacao">Automação</TabsTrigger>
          </TabsList>

          {/* Pipeline Tab */}
          <TabsContent value="pipeline" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {[
                { stage: "Prospecção", count: 45, value: "R$ 450K", color: "bg-slate-100" },
                { stage: "Qualificação", count: 32, value: "R$ 380K", color: "bg-blue-100" },
                { stage: "Proposta", count: 18, value: "R$ 290K", color: "bg-yellow-100" },
                { stage: "Negociação", count: 12, value: "R$ 180K", color: "bg-orange-100" },
                { stage: "Fechamento", count: 8, value: "R$ 120K", color: "bg-emerald-100" },
              ].map((stage, index) => (
                <Card key={index} className={`${stage.color} border-0`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">{stage.stage}</CardTitle>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{stage.count}</span>
                      <span className="text-sm text-muted-foreground">{stage.value}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {Array.from({ length: Math.min(stage.count, 3) }).map((_, i) => (
                      <div key={i} className="p-2 bg-white rounded border text-xs">
                        <div className="font-medium">Cliente {i + 1}</div>
                        <div className="text-muted-foreground">R$ {(Math.random() * 50 + 10).toFixed(0)}K</div>
                      </div>
                    ))}
                    {stage.count > 3 && (
                      <div className="text-xs text-center text-muted-foreground">+{stage.count - 3} mais</div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Leads Tab */}
          <TabsContent value="leads" className="space-y-6">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar leads..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="novo">Novo</SelectItem>
                  <SelectItem value="qualificado">Qualificado</SelectItem>
                  <SelectItem value="oportunidade">Oportunidade</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Leads Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "João Silva", company: "Tech Corp", score: 92, status: "Quente", value: "R$ 45K" },
                    { name: "Maria Santos", company: "Inovação Ltda", score: 78, status: "Morno", value: "R$ 32K" },
                    { name: "Pedro Costa", company: "Digital Solutions", score: 65, status: "Frio", value: "R$ 28K" },
                    { name: "Ana Oliveira", company: "StartUp Inc", score: 88, status: "Quente", value: "R$ 52K" },
                  ].map((lead, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                          <span className="text-emerald-600 font-medium">{lead.name[0]}</span>
                        </div>
                        <div>
                          <div className="font-medium">{lead.name}</div>
                          <div className="text-sm text-muted-foreground">{lead.company}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-sm font-medium">Score IA</div>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            <span className="text-sm">{lead.score}</span>
                          </div>
                        </div>
                        <Badge
                          variant={
                            lead.status === "Quente" ? "default" : lead.status === "Morno" ? "secondary" : "outline"
                          }
                        >
                          {lead.status}
                        </Badge>
                        <div className="text-right">
                          <div className="font-medium">{lead.value}</div>
                          <div className="text-sm text-muted-foreground">Potencial</div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Mail className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Performance de Vendas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {["Jan", "Fev", "Mar", "Abr", "Mai"].map((month, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{month}</span>
                        <div className="flex items-center gap-3 flex-1 ml-4">
                          <Progress value={(index + 1) * 20} className="flex-1" />
                          <span className="text-sm text-muted-foreground">R$ {(index + 1) * 150}K</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Origem dos Leads
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { source: "Website", percentage: 35, color: "bg-emerald-500" },
                      { source: "Indicação", percentage: 28, color: "bg-blue-500" },
                      { source: "Redes Sociais", percentage: 22, color: "bg-purple-500" },
                      { source: "Email Marketing", percentage: 15, color: "bg-orange-500" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                        <span className="text-sm flex-1">{item.source}</span>
                        <span className="text-sm font-medium">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Automação Tab */}
          <TabsContent value="automacao" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Automações Ativas
                </CardTitle>
                <CardDescription>Fluxos automatizados para nutrição e conversão de leads</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Welcome Series", trigger: "Novo Lead", status: "Ativo", leads: 156 },
                    { name: "Follow-up Proposta", trigger: "Proposta Enviada", status: "Ativo", leads: 43 },
                    { name: "Reativação", trigger: "Lead Inativo 30d", status: "Pausado", leads: 89 },
                    { name: "Upsell Clientes", trigger: "Cliente Ativo", status: "Ativo", leads: 234 },
                  ].map((automation, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <div className="font-medium">{automation.name}</div>
                        <div className="text-sm text-muted-foreground">{automation.trigger}</div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-sm font-medium">{automation.leads}</div>
                          <div className="text-xs text-muted-foreground">leads</div>
                        </div>
                        <Badge variant={automation.status === "Ativo" ? "default" : "secondary"}>
                          {automation.status}
                        </Badge>
                        <Button size="sm" variant="outline">
                          Editar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

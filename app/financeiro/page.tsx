import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Clock,
  Calculator,
  PieChart,
  BarChart3,
  Search,
  Plus,
  Download,
  Upload,
  Brain,
} from "lucide-react"

export default function FinanceiroPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Gestão Financeira</h1>
            <p className="text-slate-600 mt-1">Controle completo das finanças empresariais</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              Exportar
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Upload className="h-4 w-4" />
              Importar
            </Button>
            <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4" />
              Nova Transação
            </Button>
          </div>
        </div>

        {/* KPIs Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Mensal</CardTitle>
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 847.2K</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-emerald-600">+15.2%</span> vs mês anterior
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Despesas Mensais</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 523.8K</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-red-600">+3.1%</span> vs mês anterior
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fluxo de Caixa</CardTitle>
              <DollarSign className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 1.2M</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600">Saldo atual</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Previsão IA</CardTitle>
              <Brain className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 1.8M</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-orange-600">Próximos 90 dias</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="contas-receber">A Receber</TabsTrigger>
            <TabsTrigger value="contas-pagar">A Pagar</TabsTrigger>
            <TabsTrigger value="fluxo-caixa">Fluxo de Caixa</TabsTrigger>
            <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
            <TabsTrigger value="conciliacao">Conciliação</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Gráfico de Receitas vs Despesas */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Receitas vs Despesas (6 meses)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"].map((month, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{month}</span>
                          <span>R$ {(800 + index * 50).toFixed(0)}K</span>
                        </div>
                        <div className="flex gap-1">
                          <div className="flex-1 bg-emerald-200 rounded-full overflow-hidden">
                            <div
                              className="h-2 bg-emerald-500 rounded-full"
                              style={{ width: `${70 + index * 5}%` }}
                            ></div>
                          </div>
                          <div className="flex-1 bg-red-200 rounded-full overflow-hidden">
                            <div className="h-2 bg-red-500 rounded-full" style={{ width: `${50 + index * 3}%` }}></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Distribuição de Despesas */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Distribuição de Despesas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { category: "Folha de Pagamento", amount: "R$ 280K", percentage: 53, color: "bg-blue-500" },
                      { category: "Fornecedores", amount: "R$ 120K", percentage: 23, color: "bg-emerald-500" },
                      { category: "Infraestrutura", amount: "R$ 80K", percentage: 15, color: "bg-purple-500" },
                      { category: "Marketing", amount: "R$ 44K", percentage: 9, color: "bg-orange-500" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                          <span className="text-sm">{item.category}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{item.amount}</div>
                          <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Alertas Financeiros */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  Alertas e Notificações
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: "warning", message: "5 faturas vencem em 3 dias", amount: "R$ 45.2K", urgent: true },
                    { type: "info", message: "Conciliação bancária pendente", amount: "R$ 12.8K", urgent: false },
                    { type: "success", message: "Meta de receita atingida", amount: "R$ 847K", urgent: false },
                    { type: "warning", message: "Fluxo de caixa baixo previsto", amount: "R$ 89K", urgent: true },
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
                        <span className="text-sm">{alert.message}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium">{alert.amount}</span>
                        <Button size="sm" variant="outline">
                          Ver
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contas a Receber Tab */}
          <TabsContent value="contas-receber" className="space-y-6">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar faturas..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="vencido">Vencido</SelectItem>
                  <SelectItem value="pago">Pago</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Contas a Receber
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      client: "Tech Corp",
                      invoice: "FAT-2024-001",
                      amount: "R$ 45.000",
                      due: "15/01/2024",
                      status: "Pendente",
                      days: 3,
                    },
                    {
                      client: "Inovação Ltda",
                      invoice: "FAT-2024-002",
                      amount: "R$ 32.500",
                      due: "12/01/2024",
                      status: "Vencido",
                      days: -2,
                    },
                    {
                      client: "Digital Solutions",
                      invoice: "FAT-2024-003",
                      amount: "R$ 28.750",
                      due: "20/01/2024",
                      status: "Pendente",
                      days: 8,
                    },
                    {
                      client: "StartUp Inc",
                      invoice: "FAT-2024-004",
                      amount: "R$ 52.000",
                      due: "10/01/2024",
                      status: "Pago",
                      days: 0,
                    },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-medium">{item.client[0]}</span>
                        </div>
                        <div>
                          <div className="font-medium">{item.client}</div>
                          <div className="text-sm text-muted-foreground">{item.invoice}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-medium">{item.amount}</div>
                          <div className="text-sm text-muted-foreground">Venc: {item.due}</div>
                        </div>
                        <Badge
                          variant={
                            item.status === "Pago" ? "default" : item.status === "Vencido" ? "destructive" : "secondary"
                          }
                        >
                          {item.status}
                        </Badge>
                        <div className="text-center">
                          <div className="text-sm font-medium">{Math.abs(item.days)}d</div>
                          <div className="text-xs text-muted-foreground">
                            {item.days > 0 ? "restam" : item.days < 0 ? "atraso" : "hoje"}
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          Ações
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fluxo de Caixa Tab */}
          <TabsContent value="fluxo-caixa" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Saldo Atual</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-emerald-600">R$ 1.247.890</div>
                  <p className="text-xs text-muted-foreground mt-1">Atualizado em tempo real</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Previsão 30 dias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">R$ 1.456.230</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    <span className="text-emerald-600">+16.7%</span> vs atual
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Previsão 90 dias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">R$ 1.834.560</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    <span className="text-emerald-600">+47.0%</span> vs atual
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Projeção de Fluxo de Caixa (IA)
                </CardTitle>
                <CardDescription>Análise preditiva baseada em histórico e tendências</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { period: "Semana 1", entrada: 280, saida: 180, saldo: 1347, confidence: 95 },
                    { period: "Semana 2", entrada: 320, saida: 220, saldo: 1447, confidence: 92 },
                    { period: "Semana 3", entrada: 290, saida: 190, saldo: 1547, confidence: 88 },
                    { period: "Semana 4", entrada: 350, saida: 240, saldo: 1657, confidence: 85 },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="text-sm font-medium w-20">{item.period}</div>
                        <div className="flex gap-6">
                          <div className="text-center">
                            <div className="text-xs text-muted-foreground">Entrada</div>
                            <div className="text-sm font-medium text-emerald-600">R$ {item.entrada}K</div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs text-muted-foreground">Saída</div>
                            <div className="text-sm font-medium text-red-600">R$ {item.saida}K</div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs text-muted-foreground">Saldo</div>
                            <div className="text-sm font-medium">R$ {item.saldo}K</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Brain className="h-3 w-3 text-orange-600" />
                        <span className="text-xs">{item.confidence}% confiança</span>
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

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  Target,
  TrendingUp,
  Users,
  Building2,
  Calendar,
  Plus,
  Edit,
  Eye,
  Filter,
  Download,
  ArrowRight,
  ArrowDown,
  Zap,
  Award,
  BarChart3,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function OKRsPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedCycle, setSelectedCycle] = useState("Q1-2024")
  const [selectedLevel, setSelectedLevel] = useState("todos")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState("")

  // Mock data para OKRs
  const companyOKRs = [
    {
      id: "1",
      objective: "Acelerar o crescimento da receita",
      description: "Expandir nossa base de clientes e aumentar o valor médio por cliente",
      owner: "CEO",
      level: "company",
      progress: 75,
      confidence: 85,
      keyResults: [
        {
          id: "kr1",
          description: "Aumentar receita recorrente em 40%",
          target: 2000000,
          current: 1500000,
          unit: "BRL",
          progress: 75,
        },
        {
          id: "kr2",
          description: "Adquirir 200 novos clientes",
          target: 200,
          current: 145,
          unit: "clientes",
          progress: 72.5,
        },
        {
          id: "kr3",
          description: "Aumentar NPS para 70",
          target: 70,
          current: 62,
          unit: "pontos",
          progress: 88.6,
        },
      ],
    },
    {
      id: "2",
      objective: "Construir uma cultura de excelência operacional",
      description: "Melhorar processos internos e eficiência organizacional",
      owner: "COO",
      level: "company",
      progress: 68,
      confidence: 78,
      keyResults: [
        {
          id: "kr4",
          description: "Reduzir tempo de entrega em 30%",
          target: 30,
          current: 18,
          unit: "%",
          progress: 60,
        },
        {
          id: "kr5",
          description: "Atingir 95% de satisfação interna",
          target: 95,
          current: 87,
          unit: "%",
          progress: 91.6,
        },
        {
          id: "kr6",
          description: "Implementar 5 melhorias de processo",
          target: 5,
          current: 3,
          unit: "processos",
          progress: 60,
        },
      ],
    },
  ]

  const departmentOKRs = [
    {
      id: "d1",
      department: "Tecnologia",
      objective: "Acelerar entrega de produtos",
      description: "Melhorar velocidade e qualidade do desenvolvimento",
      owner: "CTO",
      level: "department",
      progress: 82,
      confidence: 90,
      parentOKR: "2",
      keyResults: [
        {
          id: "dkr1",
          description: "Reduzir tempo de deploy para 15min",
          target: 15,
          current: 22,
          unit: "minutos",
          progress: 68,
        },
        {
          id: "dkr2",
          description: "Atingir 90% cobertura de testes",
          target: 90,
          current: 78,
          unit: "%",
          progress: 86.7,
        },
      ],
    },
    {
      id: "d2",
      department: "Vendas",
      objective: "Expandir base de clientes enterprise",
      description: "Focar em clientes de maior valor e potencial",
      owner: "VP Vendas",
      level: "department",
      progress: 71,
      confidence: 80,
      parentOKR: "1",
      keyResults: [
        {
          id: "dkr3",
          description: "Fechar 50 deals enterprise",
          target: 50,
          current: 32,
          unit: "deals",
          progress: 64,
        },
        {
          id: "dkr4",
          description: "Aumentar ticket médio em 25%",
          target: 25,
          current: 18,
          unit: "%",
          progress: 72,
        },
      ],
    },
  ]

  const individualOKRs = [
    {
      id: "i1",
      employee: "João Silva",
      role: "Tech Lead",
      department: "Tecnologia",
      objective: "Liderar transformação técnica da equipe",
      description: "Implementar melhores práticas e mentoria técnica",
      level: "individual",
      progress: 78,
      confidence: 85,
      parentOKR: "d1",
      keyResults: [
        {
          id: "ikr1",
          description: "Mentorar 3 desenvolvedores júnior",
          target: 3,
          current: 2,
          unit: "pessoas",
          progress: 67,
        },
        {
          id: "ikr2",
          description: "Implementar 2 novas práticas DevOps",
          target: 2,
          current: 1,
          unit: "práticas",
          progress: 50,
        },
      ],
    },
  ]

  // Analytics data
  const cycleProgress = [
    { cycle: "Q4-2023", completion: 85, confidence: 78 },
    { cycle: "Q1-2024", completion: 75, confidence: 82 },
    { cycle: "Q2-2024", completion: 0, confidence: 0 },
  ]

  const alignmentData = [
    { level: "Empresa", total: 6, aligned: 6, percentage: 100 },
    { level: "Departamentos", total: 12, aligned: 10, percentage: 83 },
    { level: "Individual", total: 45, aligned: 38, percentage: 84 },
  ]

  const confidenceDistribution = [
    { range: "90-100%", count: 8, color: "#10B981" },
    { range: "70-89%", count: 15, color: "#3B82F6" },
    { range: "50-69%", count: 12, color: "#F59E0B" },
    { range: "0-49%", count: 3, color: "#EF4444" },
  ]

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "text-green-600"
    if (progress >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "bg-green-100 text-green-800"
    if (confidence >= 60) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  const formatValue = (value: number, unit: string) => {
    if (unit === "BRL") {
      return `R$ ${(value / 1000000).toFixed(1)}M`
    }
    return `${value} ${unit}`
  }

  const openDialog = (type: string) => {
    setDialogType(type)
    setIsDialogOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">OKRs - Objectives & Key Results</h1>
            <p className="text-muted-foreground">Alinhamento estratégico e execução com foco em resultados</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedCycle} onValueChange={setSelectedCycle}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Q1-2024">Q1 2024</SelectItem>
                <SelectItem value="Q4-2023">Q4 2023</SelectItem>
                <SelectItem value="Q3-2023">Q3 2023</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os Níveis</SelectItem>
                <SelectItem value="company">Empresa</SelectItem>
                <SelectItem value="department">Departamentos</SelectItem>
                <SelectItem value="individual">Individual</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
            <Button onClick={() => openDialog("okr")}>
              <Plus className="h-4 w-4 mr-2" />
              Novo OKR
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">OKRs Ativos</p>
                  <p className="text-2xl font-bold">63</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Progresso Médio</p>
                  <p className="text-2xl font-bold text-green-600">75%</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confiança Média</p>
                  <p className="text-2xl font-bold text-purple-600">82%</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Zap className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Alinhamento</p>
                  <p className="text-2xl font-bold text-orange-600">84%</p>
                </div>
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Award className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="company">Empresa</TabsTrigger>
            <TabsTrigger value="departments">Departamentos</TabsTrigger>
            <TabsTrigger value="individual">Individual</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Cycle Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Progresso por Ciclo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={cycleProgress}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="cycle" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="completion" fill="#10B981" name="Conclusão %" />
                      <Bar dataKey="confidence" fill="#3B82F6" name="Confiança %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Alignment Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Alinhamento Organizacional
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {alignmentData.map((item, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium">{item.level}</span>
                          <span className="text-sm text-muted-foreground">
                            {item.aligned}/{item.total} ({item.percentage}%)
                          </span>
                        </div>
                        <Progress value={item.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top OKRs Summary */}
            <Card>
              <CardHeader>
                <CardTitle>OKRs Principais - Q1 2024</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {companyOKRs.slice(0, 2).map((okr) => (
                    <div key={okr.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{okr.objective}</h4>
                          <p className="text-sm text-muted-foreground">{okr.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getConfidenceColor(okr.confidence)}>{okr.confidence}% confiança</Badge>
                          <span className={`text-lg font-bold ${getProgressColor(okr.progress)}`}>{okr.progress}%</span>
                        </div>
                      </div>
                      <Progress value={okr.progress} className="h-2 mb-3" />
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                        {okr.keyResults.map((kr) => (
                          <div key={kr.id} className="bg-gray-50 p-2 rounded">
                            <p className="font-medium text-xs mb-1">{kr.description}</p>
                            <div className="flex justify-between">
                              <span>{formatValue(kr.current, kr.unit)}</span>
                              <span className="text-muted-foreground">/ {formatValue(kr.target, kr.unit)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="company" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">OKRs da Empresa</h2>
              <Button onClick={() => openDialog("company-okr")}>
                <Plus className="h-4 w-4 mr-2" />
                Novo OKR Empresa
              </Button>
            </div>

            <div className="space-y-6">
              {companyOKRs.map((okr) => (
                <Card key={okr.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">{okr.objective}</h3>
                        <p className="text-muted-foreground mb-3">{okr.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Owner: {okr.owner}</span>
                          <span>Ciclo: {selectedCycle}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getConfidenceColor(okr.confidence)}>{okr.confidence}% confiança</Badge>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${getProgressColor(okr.progress)}`}>{okr.progress}%</div>
                          <div className="text-sm text-muted-foreground">progresso</div>
                        </div>
                      </div>
                    </div>

                    <Progress value={okr.progress} className="h-3 mb-4" />

                    <div className="space-y-3">
                      <h4 className="font-medium">Key Results</h4>
                      {okr.keyResults.map((kr) => (
                        <div key={kr.id} className="border rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{kr.description}</span>
                            <span className={`font-bold ${getProgressColor(kr.progress)}`}>
                              {kr.progress.toFixed(1)}%
                            </span>
                          </div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">
                              {formatValue(kr.current, kr.unit)} / {formatValue(kr.target, kr.unit)}
                            </span>
                          </div>
                          <Progress value={kr.progress} className="h-2" />
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver Detalhes
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button variant="outline" size="sm">
                        <ArrowDown className="h-4 w-4 mr-1" />
                        Ver Cascateamento
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="departments" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">OKRs Departamentais</h2>
              <Button onClick={() => openDialog("department-okr")}>
                <Plus className="h-4 w-4 mr-2" />
                Novo OKR Departamento
              </Button>
            </div>

            <div className="space-y-6">
              {departmentOKRs.map((okr) => (
                <Card key={okr.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{okr.department}</Badge>
                          {okr.parentOKR && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <ArrowRight className="h-3 w-3" />
                              <span>Alinhado com OKR #{okr.parentOKR}</span>
                            </div>
                          )}
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{okr.objective}</h3>
                        <p className="text-muted-foreground mb-3">{okr.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Owner: {okr.owner}</span>
                          <span>Departamento: {okr.department}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getConfidenceColor(okr.confidence)}>{okr.confidence}% confiança</Badge>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${getProgressColor(okr.progress)}`}>{okr.progress}%</div>
                          <div className="text-sm text-muted-foreground">progresso</div>
                        </div>
                      </div>
                    </div>

                    <Progress value={okr.progress} className="h-3 mb-4" />

                    <div className="space-y-3">
                      <h4 className="font-medium">Key Results</h4>
                      {okr.keyResults.map((kr) => (
                        <div key={kr.id} className="border rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{kr.description}</span>
                            <span className={`font-bold ${getProgressColor(kr.progress)}`}>
                              {kr.progress.toFixed(1)}%
                            </span>
                          </div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">
                              {formatValue(kr.current, kr.unit)} / {formatValue(kr.target, kr.unit)}
                            </span>
                          </div>
                          <Progress value={kr.progress} className="h-2" />
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver Detalhes
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button variant="outline" size="sm">
                        <Users className="h-4 w-4 mr-1" />
                        Ver Equipe
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="individual" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">OKRs Individuais</h2>
              <Button onClick={() => openDialog("individual-okr")}>
                <Plus className="h-4 w-4 mr-2" />
                Novo OKR Individual
              </Button>
            </div>

            <div className="space-y-6">
              {individualOKRs.map((okr) => (
                <Card key={okr.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{okr.employee}</Badge>
                          <Badge variant="secondary">{okr.role}</Badge>
                          {okr.parentOKR && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <ArrowRight className="h-3 w-3" />
                              <span>Alinhado com {okr.department}</span>
                            </div>
                          )}
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{okr.objective}</h3>
                        <p className="text-muted-foreground mb-3">{okr.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Funcionário: {okr.employee}</span>
                          <span>Departamento: {okr.department}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getConfidenceColor(okr.confidence)}>{okr.confidence}% confiança</Badge>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${getProgressColor(okr.progress)}`}>{okr.progress}%</div>
                          <div className="text-sm text-muted-foreground">progresso</div>
                        </div>
                      </div>
                    </div>

                    <Progress value={okr.progress} className="h-3 mb-4" />

                    <div className="space-y-3">
                      <h4 className="font-medium">Key Results</h4>
                      {okr.keyResults.map((kr) => (
                        <div key={kr.id} className="border rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{kr.description}</span>
                            <span className={`font-bold ${getProgressColor(kr.progress)}`}>
                              {kr.progress.toFixed(1)}%
                            </span>
                          </div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-muted-foreground">
                              {formatValue(kr.current, kr.unit)} / {formatValue(kr.target, kr.unit)}
                            </span>
                          </div>
                          <Progress value={kr.progress} className="h-2" />
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Ver Detalhes
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button variant="outline" size="sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        Check-in
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Confidence Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Distribuição de Confiança</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={confidenceDistribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3B82F6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Progress Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Tendência de Progresso</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={cycleProgress}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="cycle" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="completion" stroke="#10B981" strokeWidth={2} name="Conclusão" />
                      <Line type="monotone" dataKey="confidence" stroke="#3B82F6" strokeWidth={2} name="Confiança" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Performance Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Resumo de Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
                    <div className="text-sm text-muted-foreground">Taxa de Conclusão Média</div>
                    <Progress value={85} className="h-2 mt-2" />
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">82%</div>
                    <div className="text-sm text-muted-foreground">Confiança Média</div>
                    <Progress value={82} className="h-2 mt-2" />
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">84%</div>
                    <div className="text-sm text-muted-foreground">Alinhamento Organizacional</div>
                    <Progress value={84} className="h-2 mt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Dialog for New OKR */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>
                {dialogType === "okr"
                  ? "Novo OKR"
                  : dialogType === "company-okr"
                    ? "Novo OKR da Empresa"
                    : dialogType === "department-okr"
                      ? "Novo OKR Departamental"
                      : "Novo OKR Individual"}
              </DialogTitle>
              <DialogDescription>Defina um objetivo claro e resultados-chave mensuráveis</DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="objective">Objetivo (Objective)</Label>
                  <Input id="objective" placeholder="Ex: Acelerar crescimento da receita" />
                </div>
                <div>
                  <Label htmlFor="owner">Responsável</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ceo">CEO</SelectItem>
                      <SelectItem value="cto">CTO</SelectItem>
                      <SelectItem value="coo">COO</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea id="description" placeholder="Descreva o contexto e importância deste objetivo..." />
              </div>

              <div className="space-y-4">
                <Label>Key Results (Resultados-Chave)</Label>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="grid grid-cols-4 gap-2 p-3 border rounded-lg">
                    <div className="col-span-2">
                      <Input placeholder={`Key Result ${i}`} />
                    </div>
                    <div>
                      <Input placeholder="Meta" type="number" />
                    </div>
                    <div>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Unidade" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="percent">%</SelectItem>
                          <SelectItem value="brl">R$</SelectItem>
                          <SelectItem value="units">Unidades</SelectItem>
                          <SelectItem value="points">Pontos</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="cycle">Ciclo</Label>
                  <Select defaultValue="Q1-2024">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Q1-2024">Q1 2024</SelectItem>
                      <SelectItem value="Q2-2024">Q2 2024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="confidence">Confiança Inicial (%)</Label>
                  <Input id="confidence" type="number" placeholder="80" min="0" max="100" />
                </div>
                <div>
                  <Label htmlFor="parent">OKR Pai (Alinhamento)</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Opcional" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Acelerar crescimento da receita</SelectItem>
                      <SelectItem value="2">Construir cultura de excelência</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button>Criar OKR</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}

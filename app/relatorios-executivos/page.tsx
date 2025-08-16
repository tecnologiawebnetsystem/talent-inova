"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  FileText,
  Plus,
  Edit,
  Trash2,
  Download,
  Share,
  Eye,
  Copy,
  Settings,
  BarChart3,
  PieChartIcon,
  TableIcon,
  Search,
  Play,
  Pause,
  MoreHorizontal,
} from "lucide-react"

interface Report {
  id: string
  name: string
  description: string
  category: string
  type: "table" | "chart" | "dashboard"
  status: "active" | "draft" | "archived"
  lastRun: string
  nextRun?: string
  frequency: "manual" | "daily" | "weekly" | "monthly"
  createdBy: string
  createdAt: string
  views: number
  exports: number
}

interface ReportTemplate {
  id: string
  name: string
  description: string
  category: string
  preview: string
  fields: string[]
  chartType?: string
}

export default function RelatoriosExecutivosPage() {
  const [activeTab, setActiveTab] = useState("relatorios")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [isBuilderOpen, setIsBuilderOpen] = useState(false)
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)

  const [reports, setReports] = useState<Report[]>([
    {
      id: "1",
      name: "Vendas Mensais por Região",
      description: "Análise detalhada das vendas por região geográfica",
      category: "Vendas",
      type: "chart",
      status: "active",
      lastRun: "2024-12-15 08:00:00",
      nextRun: "2024-12-16 08:00:00",
      frequency: "daily",
      createdBy: "Ana Santos",
      createdAt: "2024-11-01",
      views: 247,
      exports: 45,
    },
    {
      id: "2",
      name: "Relatório Financeiro Consolidado",
      description: "Demonstrativo financeiro completo com DRE e fluxo de caixa",
      category: "Financeiro",
      type: "dashboard",
      status: "active",
      lastRun: "2024-12-15 06:00:00",
      nextRun: "2024-12-22 06:00:00",
      frequency: "weekly",
      createdBy: "Roberto Lima",
      createdAt: "2024-10-15",
      views: 189,
      exports: 78,
    },
    {
      id: "3",
      name: "Performance de Funcionários",
      description: "Métricas de desempenho e produtividade por departamento",
      category: "RH",
      type: "table",
      status: "draft",
      lastRun: "2024-12-10 14:30:00",
      frequency: "monthly",
      createdBy: "Maria Santos",
      createdAt: "2024-12-01",
      views: 23,
      exports: 5,
    },
    {
      id: "4",
      name: "Análise de Projetos",
      description: "Status e métricas de todos os projetos em andamento",
      category: "Projetos",
      type: "dashboard",
      status: "active",
      lastRun: "2024-12-15 12:00:00",
      nextRun: "2024-12-16 12:00:00",
      frequency: "daily",
      createdBy: "Carlos Silva",
      createdAt: "2024-11-20",
      views: 156,
      exports: 32,
    },
  ])

  const [templates, setTemplates] = useState<ReportTemplate[]>([
    {
      id: "1",
      name: "Vendas por Período",
      description: "Relatório de vendas com filtros de data e região",
      category: "Vendas",
      preview: "/sales-chart.png",
      fields: ["Data", "Região", "Vendedor", "Valor", "Produto"],
      chartType: "bar",
    },
    {
      id: "2",
      name: "Fluxo de Caixa",
      description: "Análise de entradas e saídas financeiras",
      category: "Financeiro",
      preview: "/cash-flow-chart.png",
      fields: ["Data", "Tipo", "Categoria", "Valor", "Descrição"],
      chartType: "line",
    },
    {
      id: "3",
      name: "Relatório de Funcionários",
      description: "Dados de RH e performance dos colaboradores",
      category: "RH",
      preview: "/employee-table.png",
      fields: ["Nome", "Departamento", "Cargo", "Salário", "Performance"],
    },
    {
      id: "4",
      name: "Dashboard de Projetos",
      description: "Visão geral do status de todos os projetos",
      category: "Projetos",
      preview: "/project-dashboard.png",
      fields: ["Projeto", "Status", "Progresso", "Prazo", "Responsável"],
      chartType: "pie",
    },
  ])

  const categories = ["Vendas", "Financeiro", "RH", "Projetos", "Operacional", "Marketing"]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "archived":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "chart":
        return <BarChart3 className="h-4 w-4" />
      case "table":
        return <TableIcon className="h-4 w-4" />
      case "dashboard":
        return <PieChartIcon className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === "all" || report.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const handleRunReport = (reportId: string) => {
    console.log(`Running report ${reportId}`)
    // Update last run time
    setReports((prev) =>
      prev.map((report) => (report.id === reportId ? { ...report, lastRun: new Date().toISOString() } : report)),
    )
  }

  const handleExportReport = (reportId: string, format: string) => {
    console.log(`Exporting report ${reportId} as ${format}`)
    // Update export count
    setReports((prev) =>
      prev.map((report) => (report.id === reportId ? { ...report, exports: report.exports + 1 } : report)),
    )
  }

  const handleCreateFromTemplate = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId)
    if (template) {
      console.log(`Creating report from template: ${template.name}`)
      setIsBuilderOpen(true)
    }
  }

  // Mock data for charts
  const salesData = [
    { month: "Jan", vendas: 45000, meta: 50000 },
    { month: "Fev", vendas: 52000, meta: 50000 },
    { month: "Mar", vendas: 48000, meta: 50000 },
    { month: "Abr", vendas: 61000, meta: 55000 },
    { month: "Mai", vendas: 55000, meta: 55000 },
    { month: "Jun", vendas: 67000, meta: 60000 },
  ]

  const departmentData = [
    { name: "Vendas", value: 35, color: "#3B82F6" },
    { name: "Marketing", value: 25, color: "#10B981" },
    { name: "TI", value: 20, color: "#F59E0B" },
    { name: "RH", value: 20, color: "#8B5CF6" },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Relatórios Executivos</h1>
          <p className="text-muted-foreground">Crie, customize e agende relatórios personalizados</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isBuilderOpen} onOpenChange={setIsBuilderOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Novo Relatório
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Builder de Relatórios</DialogTitle>
                <DialogDescription>Crie um relatório personalizado usando nosso builder visual</DialogDescription>
              </DialogHeader>
              <ReportBuilder onSave={() => setIsBuilderOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{reports.length}</p>
                <p className="text-xs text-muted-foreground">Total de Relatórios</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Play className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{reports.filter((r) => r.status === "active").length}</p>
                <p className="text-xs text-muted-foreground">Relatórios Ativos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{reports.reduce((sum, r) => sum + r.views, 0)}</p>
                <p className="text-xs text-muted-foreground">Total de Visualizações</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{reports.reduce((sum, r) => sum + r.exports, 0)}</p>
                <p className="text-xs text-muted-foreground">Total de Exportações</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="relatorios">Meus Relatórios</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="agendados">Agendados</TabsTrigger>
          <TabsTrigger value="historico">Histórico</TabsTrigger>
        </TabsList>

        <TabsContent value="relatorios" className="space-y-6">
          {/* Filters */}
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar relatórios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Categorias</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report) => (
              <Card key={report.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(report.type)}
                      <div>
                        <CardTitle className="text-lg">{report.name}</CardTitle>
                        <Badge variant="outline" className="mt-1">
                          {report.category}
                        </Badge>
                      </div>
                    </div>
                    <Badge className={getStatusColor(report.status)}>
                      {report.status === "active" ? "Ativo" : report.status === "draft" ? "Rascunho" : "Arquivado"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{report.description}</p>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-muted-foreground">Última execução:</span>
                      <p className="mt-1">{new Date(report.lastRun).toLocaleString("pt-BR")}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Frequência:</span>
                      <p className="mt-1 capitalize">{report.frequency === "manual" ? "Manual" : report.frequency}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{report.views} visualizações</span>
                    <span>{report.exports} exportações</span>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleRunReport(report.id)}>
                      <Play className="h-4 w-4 mr-1" />
                      Executar
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-1" />
                          Exportar
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleExportReport(report.id, "pdf")}>PDF</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleExportReport(report.id, "excel")}>
                          Excel
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleExportReport(report.id, "csv")}>CSV</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="sm" variant="outline">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Copy className="h-4 w-4 mr-2" />
                          Duplicar
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share className="h-4 w-4 mr-2" />
                          Compartilhar
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <Card key={template.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">
                        {template.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                    <img
                      src={template.preview || "/placeholder.svg"}
                      alt={template.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>

                  <p className="text-sm text-muted-foreground">{template.description}</p>

                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Campos inclusos:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {template.fields.slice(0, 3).map((field) => (
                        <Badge key={field} variant="secondary" className="text-xs">
                          {field}
                        </Badge>
                      ))}
                      {template.fields.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{template.fields.length - 3} mais
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Button className="w-full" onClick={() => handleCreateFromTemplate(template.id)}>
                    Usar Template
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="agendados" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Relatórios Agendados</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Relatório</TableHead>
                    <TableHead>Frequência</TableHead>
                    <TableHead>Próxima Execução</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports
                    .filter((r) => r.frequency !== "manual")
                    .map((report) => (
                      <TableRow key={report.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getTypeIcon(report.type)}
                            <div>
                              <p className="font-medium">{report.name}</p>
                              <p className="text-sm text-muted-foreground">{report.category}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="capitalize">{report.frequency}</TableCell>
                        <TableCell>{report.nextRun ? new Date(report.nextRun).toLocaleString("pt-BR") : "-"}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(report.status)}>
                            {report.status === "active" ? "Ativo" : "Inativo"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Settings className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              {report.status === "active" ? (
                                <Pause className="h-4 w-4" />
                              ) : (
                                <Play className="h-4 w-4" />
                              )}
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

        <TabsContent value="historico" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Histórico de Execuções</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reports.map((report) => (
                  <div key={report.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(report.type)}
                        <h4 className="font-medium">{report.name}</h4>
                        <Badge variant="outline">{report.category}</Badge>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(report.lastRun).toLocaleString("pt-BR")}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Executado por:</span>
                        <p className="font-medium">{report.createdBy}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Tempo de execução:</span>
                        <p className="font-medium">2.3s</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Registros:</span>
                        <p className="font-medium">1,247</p>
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
  )
}

function ReportBuilder({ onSave }: { onSave: () => void }) {
  const [reportName, setReportName] = useState("")
  const [reportDescription, setReportDescription] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedDataSource, setSelectedDataSource] = useState("")
  const [selectedFields, setSelectedFields] = useState<string[]>([])
  const [chartType, setChartType] = useState("table")

  const dataSources = [
    { id: "vendas", name: "Vendas", fields: ["Data", "Produto", "Valor", "Cliente", "Vendedor", "Região"] },
    { id: "financeiro", name: "Financeiro", fields: ["Data", "Tipo", "Categoria", "Valor", "Descrição", "Conta"] },
    { id: "rh", name: "Recursos Humanos", fields: ["Nome", "Departamento", "Cargo", "Salário", "Data Admissão"] },
    { id: "projetos", name: "Projetos", fields: ["Nome", "Status", "Progresso", "Prazo", "Responsável", "Cliente"] },
  ]

  const currentDataSource = dataSources.find((ds) => ds.id === selectedDataSource)

  const handleFieldToggle = (field: string) => {
    setSelectedFields((prev) => (prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]))
  }

  const handleSave = () => {
    console.log("Saving report:", {
      name: reportName,
      description: reportDescription,
      category: selectedCategory,
      dataSource: selectedDataSource,
      fields: selectedFields,
      chartType,
    })
    onSave()
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="reportName">Nome do Relatório</Label>
          <Input
            id="reportName"
            value={reportName}
            onChange={(e) => setReportName(e.target.value)}
            placeholder="Ex: Vendas por Região"
          />
        </div>
        <div>
          <Label htmlFor="category">Categoria</Label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione a categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Vendas">Vendas</SelectItem>
              <SelectItem value="Financeiro">Financeiro</SelectItem>
              <SelectItem value="RH">RH</SelectItem>
              <SelectItem value="Projetos">Projetos</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          value={reportDescription}
          onChange={(e) => setReportDescription(e.target.value)}
          placeholder="Descreva o objetivo deste relatório..."
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="dataSource">Fonte de Dados</Label>
          <Select value={selectedDataSource} onValueChange={setSelectedDataSource}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione a fonte" />
            </SelectTrigger>
            <SelectContent>
              {dataSources.map((source) => (
                <SelectItem key={source.id} value={source.id}>
                  {source.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="chartType">Tipo de Visualização</Label>
          <Select value={chartType} onValueChange={setChartType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="table">Tabela</SelectItem>
              <SelectItem value="bar">Gráfico de Barras</SelectItem>
              <SelectItem value="line">Gráfico de Linhas</SelectItem>
              <SelectItem value="pie">Gráfico de Pizza</SelectItem>
              <SelectItem value="area">Gráfico de Área</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {currentDataSource && (
        <div>
          <Label>Campos Disponíveis</Label>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {currentDataSource.fields.map((field) => (
              <div key={field} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id={field}
                  checked={selectedFields.includes(field)}
                  onChange={() => handleFieldToggle(field)}
                  className="rounded"
                />
                <Label htmlFor={field} className="text-sm">
                  {field}
                </Label>
              </div>
            ))}
          </div>
        </div>
      )}

      <Separator />

      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-medium mb-2">Preview do Relatório</h4>
        <div className="bg-white border rounded p-4 min-h-32 flex items-center justify-center text-muted-foreground">
          {selectedFields.length > 0 ? (
            <div className="text-center">
              <p>Relatório: {reportName || "Sem nome"}</p>
              <p className="text-sm">Campos: {selectedFields.join(", ")}</p>
              <p className="text-sm">Visualização: {chartType}</p>
            </div>
          ) : (
            "Selecione os campos para ver o preview"
          )}
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onSave}>
          Cancelar
        </Button>
        <Button onClick={handleSave} disabled={!reportName || !selectedDataSource || selectedFields.length === 0}>
          Criar Relatório
        </Button>
      </DialogFooter>
    </div>
  )
}

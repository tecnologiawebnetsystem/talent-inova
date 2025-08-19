"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useAuth } from "@/lib/auth-context"
import { ProductivityCharts } from "@/components/productivity-charts"
import {
  BarChart3,
  Download,
  Clock,
  TrendingUp,
  Users,
  Activity,
  Target,
  FileText,
  Filter,
  RefreshCw,
} from "lucide-react"

export default function RelatoriosProdutivERPPage() {
  const { user } = useAuth()
  const [dateRange, setDateRange] = useState("7")
  const [reportType, setReportType] = useState("individual")
  const [selectedUser, setSelectedUser] = useState("todos")
  const [selectedProject, setSelectedProject] = useState("todos")

  const productivityData = {
    totalHours: 168.5,
    productiveHours: 142.3,
    productivityRate: 84.4,
    averageDaily: 8.2,
    topActivity: "Desenvolvimento",
    screenshotsTaken: 1247,
    activitiesTracked: 23,
    projectsWorked: 5,
  }

  const weeklyData = [
    { day: "Seg", productive: 7.2, total: 8.5, rate: 84.7 },
    { day: "Ter", productive: 6.8, total: 8.0, rate: 85.0 },
    { day: "Qua", productive: 7.5, total: 8.2, rate: 91.5 },
    { day: "Qui", productive: 6.9, total: 8.1, rate: 85.2 },
    { day: "Sex", productive: 7.1, total: 8.3, rate: 85.5 },
    { day: "Sáb", productive: 4.2, total: 5.0, rate: 84.0 },
    { day: "Dom", productive: 2.1, total: 2.5, rate: 84.0 },
  ]

  const activityBreakdown = [
    { activity: "Desenvolvimento", hours: 45.2, percentage: 31.8, color: "bg-blue-500" },
    { activity: "Reuniões", hours: 28.5, percentage: 20.0, color: "bg-green-500" },
    { activity: "Documentação", hours: 22.1, percentage: 15.5, color: "bg-yellow-500" },
    { activity: "Testes", hours: 18.7, percentage: 13.1, color: "bg-purple-500" },
    { activity: "Análise", hours: 15.3, percentage: 10.8, color: "bg-orange-500" },
    { activity: "Suporte", hours: 12.5, percentage: 8.8, color: "bg-red-500" },
  ]

  const teamData = [
    { name: "João Silva", hours: 42.5, productivity: 87.2, activities: 12, status: "Ativo" },
    { name: "Maria Santos", hours: 40.1, productivity: 91.5, activities: 15, status: "Ativo" },
    { name: "Pedro Costa", hours: 38.7, productivity: 83.1, activities: 10, status: "Ativo" },
    { name: "Ana Ferreira", hours: 41.2, productivity: 89.3, activities: 14, status: "Ativo" },
  ]

  const handleExportReport = (format: string) => {
    console.log(`Exportando relatório em formato ${format}`)
    // Implementar exportação
  }

  const handleRefreshData = () => {
    console.log("Atualizando dados...")
    // Implementar atualização
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Relatórios de Produtividade</h1>
            <p className="text-muted-foreground">Análise detalhada de tempo e produtividade</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleRefreshData}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Atualizar
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <Label className="text-sm font-medium">Filtros:</Label>
              </div>

              <div className="flex items-center gap-2">
                <Label className="text-sm">Período:</Label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Hoje</SelectItem>
                    <SelectItem value="7">7 dias</SelectItem>
                    <SelectItem value="30">30 dias</SelectItem>
                    <SelectItem value="90">90 dias</SelectItem>
                    <SelectItem value="custom">Personalizado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Label className="text-sm">Tipo:</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">Individual</SelectItem>
                    <SelectItem value="team">Equipe</SelectItem>
                    <SelectItem value="project">Por Projeto</SelectItem>
                    <SelectItem value="activity">Por Atividade</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {(user?.role === "admin" || user?.role === "manager") && (
                <div className="flex items-center gap-2">
                  <Label className="text-sm">Usuário:</Label>
                  <Select value={selectedUser} onValueChange={setSelectedUser}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="joao">João Silva</SelectItem>
                      <SelectItem value="maria">Maria Santos</SelectItem>
                      <SelectItem value="pedro">Pedro Costa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Label className="text-sm">Projeto:</Label>
                <Select value={selectedProject} onValueChange={setSelectedProject}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="erp">ERP</SelectItem>
                    <SelectItem value="crm">CRM</SelectItem>
                    <SelectItem value="mobile">Mobile</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Horas Totais</p>
                  <p className="text-2xl font-bold">{productivityData.totalHours}h</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Produtividade</p>
                  <p className="text-2xl font-bold">{productivityData.productivityRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Activity className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Atividades</p>
                  <p className="text-2xl font-bold">{productivityData.activitiesTracked}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Target className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Média Diária</p>
                  <p className="text-2xl font-bold">{productivityData.averageDaily}h</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProductivityCharts title="Produtividade Semanal" data={weeklyData} type="weekly" />
          <ProductivityCharts title="Distribuição por Atividade" data={activityBreakdown} type="activity" />
        </div>

        {/* Activity Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Detalhamento por Atividade
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activityBreakdown.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className={`w-4 h-4 rounded ${item.color}`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">{item.activity}</span>
                      <span className="text-sm text-muted-foreground">
                        {item.hours}h ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Team Performance (Admin/Manager only) */}
        {(user?.role === "admin" || user?.role === "manager") && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Performance da Equipe
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Funcionário</th>
                      <th className="text-left p-2">Horas</th>
                      <th className="text-left p-2">Produtividade</th>
                      <th className="text-left p-2">Atividades</th>
                      <th className="text-left p-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teamData.map((member, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-2 font-medium">{member.name}</td>
                        <td className="p-2">{member.hours}h</td>
                        <td className="p-2">
                          <div className="flex items-center gap-2">
                            <span>{member.productivity}%</span>
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div
                                className="h-2 bg-green-500 rounded-full"
                                style={{ width: `${member.productivity}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="p-2">{member.activities}</td>
                        <td className="p-2">
                          <Badge variant="outline" className="bg-green-50 text-green-700">
                            {member.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Export Options */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Exportar Relatório
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => handleExportReport("pdf")}>
                <Download className="h-4 w-4 mr-2" />
                PDF
              </Button>
              <Button variant="outline" onClick={() => handleExportReport("excel")}>
                <Download className="h-4 w-4 mr-2" />
                Excel
              </Button>
              <Button variant="outline" onClick={() => handleExportReport("csv")}>
                <Download className="h-4 w-4 mr-2" />
                CSV
              </Button>
              <Button variant="outline" onClick={() => handleExportReport("json")}>
                <Download className="h-4 w-4 mr-2" />
                JSON
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

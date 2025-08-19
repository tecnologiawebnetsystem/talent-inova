"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import {
  Shield,
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Download,
  Filter,
  User,
  Lock,
  Award,
  BarChart3,
  Clock,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function CompliancePage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isRelatorioOpen, setIsRelatorioOpen] = useState(false)
  const [isPoliticaOpen, setIsPoliticaOpen] = useState(false)

  // Mock data para auditoria
  const trilhaAuditoria = [
    {
      id: 1,
      timestamp: "2024-11-25 14:30:25",
      usuario: "João Silva",
      acao: "Login no sistema",
      modulo: "Autenticação",
      ip: "192.168.1.100",
      status: "Sucesso",
      detalhes: "Login realizado com sucesso",
    },
    {
      id: 2,
      timestamp: "2024-11-25 14:28:15",
      usuario: "Maria Santos",
      acao: "Alteração de dados pessoais",
      modulo: "LGPD",
      ip: "192.168.1.105",
      status: "Sucesso",
      detalhes: "Dados de endereço atualizados",
    },
    {
      id: 3,
      timestamp: "2024-11-25 14:25:10",
      usuario: "Admin Sistema",
      acao: "Backup automático",
      modulo: "Sistema",
      ip: "127.0.0.1",
      status: "Sucesso",
      detalhes: "Backup realizado com sucesso",
    },
    {
      id: 4,
      timestamp: "2024-11-25 14:20:05",
      usuario: "Pedro Costa",
      acao: "Tentativa de acesso negada",
      modulo: "Segurança",
      ip: "192.168.1.110",
      status: "Falha",
      detalhes: "Credenciais inválidas",
    },
  ]

  const certificacoes = [
    {
      nome: "ISO 27001",
      status: "Ativo",
      validade: "2025-06-30",
      progresso: 95,
      proximaAuditoria: "2024-12-15",
      categoria: "Segurança da Informação",
    },
    {
      nome: "ISO 9001",
      status: "Ativo",
      validade: "2025-03-20",
      progresso: 88,
      proximaAuditoria: "2024-12-20",
      categoria: "Qualidade",
    },
    {
      nome: "LGPD",
      status: "Conforme",
      validade: "Permanente",
      progresso: 100,
      proximaAuditoria: "2025-01-10",
      categoria: "Proteção de Dados",
    },
    {
      nome: "SOX",
      status: "Em Progresso",
      validade: "2025-12-31",
      progresso: 72,
      proximaAuditoria: "2024-12-30",
      categoria: "Financeiro",
    },
  ]

  const politicas = [
    {
      id: 1,
      nome: "Política de Segurança da Informação",
      versao: "v2.1",
      dataAtualizacao: "2024-10-15",
      status: "Ativo",
      categoria: "Segurança",
      proximaRevisao: "2025-04-15",
    },
    {
      id: 2,
      nome: "Política de Privacidade LGPD",
      versao: "v1.3",
      dataAtualizacao: "2024-11-01",
      status: "Ativo",
      categoria: "Privacidade",
      proximaRevisao: "2025-05-01",
    },
    {
      id: 3,
      nome: "Código de Conduta Empresarial",
      versao: "v3.0",
      dataAtualizacao: "2024-09-20",
      status: "Ativo",
      categoria: "Ética",
      proximaRevisao: "2025-03-20",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo":
      case "Conforme":
      case "Sucesso":
        return "bg-green-100 text-green-800"
      case "Em Progresso":
        return "bg-yellow-100 text-yellow-800"
      case "Falha":
      case "Vencido":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Sucesso":
      case "Ativo":
      case "Conforme":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Falha":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "Em Progresso":
        return <Clock className="h-4 w-4 text-yellow-600" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Compliance e Auditoria</h1>
            <p className="text-muted-foreground mt-1">Monitoramento, conformidade e trilha de auditoria completa</p>
          </div>

          <div className="flex gap-2">
            <Dialog open={isPoliticaOpen} onOpenChange={setIsPoliticaOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Nova Política
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Nova Política</DialogTitle>
                  <DialogDescription>Crie uma nova política ou procedimento</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nomePolitica">Nome da Política</Label>
                      <Input id="nomePolitica" placeholder="Ex: Política de Backup" />
                    </div>
                    <div>
                      <Label htmlFor="categoria">Categoria</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="seguranca">Segurança</SelectItem>
                          <SelectItem value="privacidade">Privacidade</SelectItem>
                          <SelectItem value="etica">Ética</SelectItem>
                          <SelectItem value="qualidade">Qualidade</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="descricao">Descrição</Label>
                    <Textarea id="descricao" placeholder="Descreva a política..." rows={4} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="versao">Versão</Label>
                      <Input id="versao" placeholder="v1.0" />
                    </div>
                    <div>
                      <Label htmlFor="proximaRevisao">Próxima Revisão</Label>
                      <Input type="date" id="proximaRevisao" />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsPoliticaOpen(false)}>
                    Cancelar
                  </Button>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Criar Política</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog open={isRelatorioOpen} onOpenChange={setIsRelatorioOpen}>
              <DialogTrigger asChild>
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  <Download className="h-4 w-4 mr-2" />
                  Gerar Relatório
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Gerar Relatório de Auditoria</DialogTitle>
                  <DialogDescription>Configure os parâmetros do relatório</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="tipoRelatorio">Tipo de Relatório</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auditoria">Trilha de Auditoria</SelectItem>
                        <SelectItem value="compliance">Status de Compliance</SelectItem>
                        <SelectItem value="lgpd">Relatório LGPD</SelectItem>
                        <SelectItem value="seguranca">Segurança</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dataInicio">Data Início</Label>
                      <Input type="date" id="dataInicio" />
                    </div>
                    <div>
                      <Label htmlFor="dataFim">Data Fim</Label>
                      <Input type="date" id="dataFim" />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsRelatorioOpen(false)}>
                    Cancelar
                  </Button>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Gerar Relatório</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="auditoria">Trilha de Auditoria</TabsTrigger>
            <TabsTrigger value="certificacoes">Certificações</TabsTrigger>
            <TabsTrigger value="politicas">Políticas</TabsTrigger>
            <TabsTrigger value="lgpd">LGPD</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* KPIs de Compliance */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Status Geral</CardTitle>
                  <Shield className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">98.5%</div>
                  <p className="text-xs text-muted-foreground">Conformidade geral</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Certificações Ativas</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4</div>
                  <p className="text-xs text-muted-foreground">ISO, LGPD, SOX</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Eventos de Auditoria</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,247</div>
                  <p className="text-xs text-muted-foreground">Últimas 24h</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Alertas Críticos</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">2</div>
                  <p className="text-xs text-muted-foreground">Requer atenção</p>
                </CardContent>
              </Card>
            </div>

            {/* Status das Certificações */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-emerald-600" />
                    Status das Certificações
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {certificacoes.slice(0, 3).map((cert, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(cert.status)}
                        <div>
                          <p className="font-semibold text-sm">{cert.nome}</p>
                          <p className="text-xs text-gray-600">{cert.categoria}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(cert.status)}>{cert.status}</Badge>
                        <p className="text-xs text-gray-500 mt-1">{cert.progresso}% completo</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    Alertas e Pendências
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                    <XCircle className="h-5 w-5 text-red-600" />
                    <div>
                      <p className="font-semibold text-sm">2 tentativas de acesso negadas</p>
                      <p className="text-xs text-gray-600">Últimas 2 horas</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    <div>
                      <p className="font-semibold text-sm">Auditoria ISO 27001 em 20 dias</p>
                      <p className="text-xs text-gray-600">Preparar documentação</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold text-sm">3 políticas para revisão</p>
                      <p className="text-xs text-gray-600">Vencimento próximo</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="auditoria" className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <Input placeholder="Buscar eventos de auditoria..." className="max-w-sm" />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </Button>
            </div>

            <div className="space-y-4">
              {trilhaAuditoria.map((evento) => (
                <Card key={evento.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(evento.status)}
                        <div>
                          <h4 className="font-semibold">{evento.acao}</h4>
                          <p className="text-sm text-gray-600">{evento.modulo}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(evento.status)}>{evento.status}</Badge>
                        <p className="text-xs text-gray-500 mt-1">{evento.timestamp}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-500">Usuário:</span>
                        <p className="flex items-center gap-1 mt-1">
                          <User className="h-3 w-3" />
                          {evento.usuario}
                        </p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">IP:</span>
                        <p className="mt-1">{evento.ip}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">Detalhes:</span>
                        <p className="mt-1">{evento.detalhes}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="certificacoes" className="space-y-6">
            <div className="space-y-4">
              {certificacoes.map((cert, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                          <Award className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{cert.nome}</h3>
                          <p className="text-gray-600">{cert.categoria}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(cert.status)}>{cert.status}</Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div>
                        <span className="font-medium text-gray-500">Validade:</span>
                        <p className="mt-1">{cert.validade}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">Progresso:</span>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress value={cert.progresso} className="h-2 flex-1" />
                          <span className="text-xs">{cert.progresso}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">Próxima Auditoria:</span>
                        <p className="mt-1">{new Date(cert.proximaAuditoria).toLocaleDateString("pt-BR")}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">Status:</span>
                        <p className="mt-1 font-semibold">{cert.status}</p>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Detalhes
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Certificado
                      </Button>
                      <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                        Gerenciar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="politicas" className="space-y-6">
            <div className="space-y-4">
              {politicas.map((politica) => (
                <Card key={politica.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg">{politica.nome}</h3>
                        <p className="text-gray-600">
                          {politica.categoria} • {politica.versao}
                        </p>
                      </div>
                      <Badge className={getStatusColor(politica.status)}>{politica.status}</Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                      <div>
                        <span className="font-medium text-gray-500">Última Atualização:</span>
                        <p className="mt-1">{new Date(politica.dataAtualizacao).toLocaleDateString("pt-BR")}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">Próxima Revisão:</span>
                        <p className="mt-1">{new Date(politica.proximaRevisao).toLocaleDateString("pt-BR")}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-500">Versão:</span>
                        <p className="mt-1 font-semibold">{politica.versao}</p>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Visualizar
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                        Editar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="lgpd" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5 text-blue-600" />
                    Status LGPD
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-6 bg-green-50 rounded-lg">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-600">100%</div>
                    <div className="text-sm text-gray-600">Conformidade LGPD</div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Mapeamento de Dados</span>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Consentimentos Válidos</span>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Política de Privacidade</span>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Relatório de Impacto</span>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-600" />
                    Métricas de Privacidade
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">847</div>
                      <div className="text-sm text-gray-600">Consentimentos Ativos</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">23</div>
                      <div className="text-sm text-gray-600">Solicitações de Dados</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Taxa de Consentimento</span>
                      <span>94.2%</span>
                    </div>
                    <Progress value={94} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tempo Médio de Resposta</span>
                      <span>2.3 dias</span>
                    </div>
                    <Progress value={85} className="h-2" />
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

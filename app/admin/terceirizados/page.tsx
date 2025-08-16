"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Building2,
  Users,
  FileText,
  AlertTriangle,
  Star,
  DollarSign,
  Shield,
  Search,
  Filter,
  Download,
  Plus,
  Edit,
  Eye,
  Clock,
} from "lucide-react"

export default function TerceirizadosPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedPrestador, setSelectedPrestador] = useState(null)
  const [selectedContrato, setSelectedContrato] = useState(null)

  // Dados mockados
  const kpis = {
    prestadoresAtivos: 45,
    funcionariosTerceirizados: 128,
    contratosVigentes: 32,
    documentosVencendo: 8,
    avaliacaoMedia: 4.2,
    custoMensal: 485000,
  }

  const prestadores = [
    {
      id: 1,
      nome: "TechSolutions Ltda",
      cnpj: "12.345.678/0001-90",
      area: "Tecnologia da Informação",
      funcionarios: 15,
      contratoVigente: "2024-12-31",
      avaliacao: 4.8,
      status: "Ativo",
      documentosOk: 95,
      custoMensal: 85000,
      ultimaAvaliacao: "2024-01-10",
    },
    {
      id: 2,
      nome: "CleanService Corp",
      cnpj: "98.765.432/0001-10",
      area: "Limpeza e Conservação",
      funcionarios: 25,
      contratoVigente: "2024-08-15",
      avaliacao: 4.2,
      status: "Ativo",
      documentosOk: 88,
      custoMensal: 32000,
      ultimaAvaliacao: "2024-01-05",
    },
    {
      id: 3,
      nome: "SecureGuard Segurança",
      cnpj: "11.222.333/0001-44",
      area: "Segurança Patrimonial",
      funcionarios: 12,
      contratoVigente: "2024-06-30",
      avaliacao: 4.5,
      status: "Ativo",
      documentosOk: 92,
      custoMensal: 48000,
      ultimaAvaliacao: "2024-01-12",
    },
  ]

  const contratos = [
    {
      id: 1,
      prestador: "TechSolutions Ltda",
      tipo: "Desenvolvimento de Software",
      valor: 85000,
      inicio: "2023-01-01",
      fim: "2024-12-31",
      status: "Vigente",
      renovacaoAutomatica: true,
      proximaRenovacao: "2024-10-01",
    },
    {
      id: 2,
      prestador: "CleanService Corp",
      tipo: "Limpeza e Conservação",
      valor: 32000,
      inicio: "2023-08-15",
      fim: "2024-08-15",
      status: "Vigente",
      renovacaoAutomatica: true,
      proximaRenovacao: "2024-06-15",
    },
    {
      id: 3,
      prestador: "SecureGuard Segurança",
      tipo: "Segurança Patrimonial",
      valor: 48000,
      inicio: "2023-07-01",
      fim: "2024-06-30",
      status: "Vencendo",
      renovacaoAutomatica: false,
      proximaRenovacao: "2024-04-30",
    },
  ]

  const documentos = [
    {
      prestador: "TechSolutions Ltda",
      tipo: "Certidão Negativa FGTS",
      vencimento: "2024-03-15",
      status: "Válido",
      diasVencimento: 45,
    },
    {
      prestador: "TechSolutions Ltda",
      tipo: "Certidão Negativa INSS",
      vencimento: "2024-02-28",
      status: "Vencendo",
      diasVencimento: 15,
    },
    {
      prestador: "CleanService Corp",
      tipo: "Seguro Responsabilidade Civil",
      vencimento: "2024-01-30",
      status: "Vencido",
      diasVencimento: -5,
    },
    {
      prestador: "SecureGuard Segurança",
      tipo: "Alvará de Funcionamento",
      vencimento: "2024-05-20",
      status: "Válido",
      diasVencimento: 90,
    },
  ]

  const funcionariosTerceirizados = [
    {
      id: 1,
      nome: "João Silva Santos",
      prestador: "TechSolutions Ltda",
      funcao: "Desenvolvedor Senior",
      dataInicio: "2023-06-15",
      status: "Ativo",
      treinamentosOk: 100,
      documentosOk: 95,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      nome: "Maria Oliveira Costa",
      prestador: "CleanService Corp",
      funcao: "Auxiliar de Limpeza",
      dataInicio: "2023-08-20",
      status: "Ativo",
      treinamentosOk: 85,
      documentosOk: 90,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      nome: "Carlos Eduardo Lima",
      prestador: "SecureGuard Segurança",
      funcao: "Vigilante",
      dataInicio: "2023-07-10",
      status: "Ativo",
      treinamentosOk: 95,
      documentosOk: 88,
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const avaliacoes = [
    {
      prestador: "TechSolutions Ltda",
      data: "2024-01-10",
      avaliador: "Ana Silva",
      qualidade: 5,
      prazo: 5,
      comunicacao: 4,
      custobeneficio: 5,
      geral: 4.8,
      comentarios: "Excelente qualidade técnica e cumprimento de prazos.",
    },
    {
      prestador: "CleanService Corp",
      data: "2024-01-05",
      avaliador: "Carlos Santos",
      qualidade: 4,
      prazo: 4,
      comunicacao: 4,
      custobeneficio: 5,
      geral: 4.2,
      comentarios: "Bom serviço, mas pode melhorar a comunicação.",
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "Ativo":
      case "Vigente":
      case "Válido":
        return "bg-green-100 text-green-800"
      case "Inativo":
      case "Vencido":
        return "bg-red-100 text-red-800"
      case "Vencendo":
        return "bg-yellow-100 text-yellow-800"
      case "Suspenso":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getDocumentoStatusColor = (diasVencimento) => {
    if (diasVencimento < 0) return "bg-red-100 text-red-800"
    if (diasVencimento <= 30) return "bg-yellow-100 text-yellow-800"
    return "bg-green-100 text-green-800"
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
      />
    ))
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Gestão de Terceirizados</h2>
        <div className="flex items-center space-x-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Novo Prestador
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="prestadores">Prestadores</TabsTrigger>
          <TabsTrigger value="contratos">Contratos</TabsTrigger>
          <TabsTrigger value="documentos">Documentação</TabsTrigger>
          <TabsTrigger value="funcionarios">Funcionários</TabsTrigger>
          <TabsTrigger value="avaliacoes">Avaliações</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          {/* KPIs Dashboard */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Prestadores Ativos</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.prestadoresAtivos}</div>
                <p className="text-xs text-muted-foreground">+3 novos este mês</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Funcionários Terceirizados</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.funcionariosTerceirizados}</div>
                <p className="text-xs text-muted-foreground">+8% vs mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Contratos Vigentes</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.contratosVigentes}</div>
                <p className="text-xs text-muted-foreground">5 renovações pendentes</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Documentos Vencendo</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{kpis.documentosVencendo}</div>
                <p className="text-xs text-muted-foreground">Próximos 30 dias</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.avaliacaoMedia}/5</div>
                <p className="text-xs text-muted-foreground">Qualidade dos serviços</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Custo Mensal</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(kpis.custoMensal)}</div>
                <p className="text-xs text-muted-foreground">+5.2% vs mês anterior</p>
              </CardContent>
            </Card>
          </div>

          {/* Alertas e Ações */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Alertas Críticos</CardTitle>
                <CardDescription>Situações que requerem atenção imediata</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg bg-red-50">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                      <div>
                        <p className="font-medium">Documentos Vencidos</p>
                        <p className="text-sm text-muted-foreground">3 documentos precisam ser renovados</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Ver Detalhes
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg bg-yellow-50">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-yellow-600" />
                      <div>
                        <p className="font-medium">Contratos Vencendo</p>
                        <p className="text-sm text-muted-foreground">2 contratos vencem em 30 dias</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Ver Detalhes
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg bg-blue-50">
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Treinamentos Pendentes</p>
                        <p className="text-sm text-muted-foreground">12 funcionários precisam de treinamento</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Prestadores</CardTitle>
                <CardDescription>Melhores avaliações do mês</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {prestadores
                    .sort((a, b) => b.avaliacao - a.avaliacao)
                    .slice(0, 3)
                    .map((prestador, index) => (
                      <div key={prestador.id} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full">
                            <span className="text-sm font-bold text-blue-600">{index + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium">{prestador.nome}</p>
                            <p className="text-sm text-muted-foreground">{prestador.area}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex">{renderStars(prestador.avaliacao)}</div>
                          <span className="text-sm font-medium">{prestador.avaliacao}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="prestadores" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Input placeholder="Buscar prestadores..." className="w-[300px]" />
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filtrar por área" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todas as áreas</SelectItem>
                  <SelectItem value="ti">Tecnologia</SelectItem>
                  <SelectItem value="limpeza">Limpeza</SelectItem>
                  <SelectItem value="seguranca">Segurança</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Search className="h-4 w-4" />
              </Button>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Prestador
            </Button>
          </div>

          <div className="grid gap-4">
            {prestadores.map((prestador) => (
              <Card key={prestador.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">{prestador.nome}</h3>
                        <Badge className={getStatusColor(prestador.status)}>{prestador.status}</Badge>
                      </div>
                      <p className="text-muted-foreground">CNPJ: {prestador.cnpj}</p>
                      <p className="text-sm">{prestador.area}</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Funcionários</p>
                          <p className="font-medium">{prestador.funcionarios}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Contrato até</p>
                          <p className="font-medium">{prestador.contratoVigente}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Custo Mensal</p>
                          <p className="font-medium">{formatCurrency(prestador.custoMensal)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Documentos</p>
                          <div className="flex items-center space-x-1">
                            <Progress value={prestador.documentosOk} className="w-16 h-2" />
                            <span className="text-xs">{prestador.documentosOk}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div className="flex items-center space-x-1">
                        {renderStars(prestador.avaliacao)}
                        <span className="text-sm font-medium ml-2">{prestador.avaliacao}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Última avaliação: {prestador.ultimaAvaliacao}</p>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          Ver
                        </Button>
                        <Button size="sm">
                          <Edit className="mr-2 h-4 w-4" />
                          Editar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="contratos" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Input placeholder="Buscar contratos..." className="w-[300px]" />
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="vigente">Vigente</SelectItem>
                  <SelectItem value="vencendo">Vencendo</SelectItem>
                  <SelectItem value="vencido">Vencido</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>

          <div className="grid gap-4">
            {contratos.map((contrato) => (
              <Card key={contrato.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">{contrato.prestador}</h3>
                        <Badge className={getStatusColor(contrato.status)}>{contrato.status}</Badge>
                        {contrato.renovacaoAutomatica && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700">
                            Renovação Automática
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground">{contrato.tipo}</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Valor Mensal</p>
                          <p className="font-medium">{formatCurrency(contrato.valor)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Início</p>
                          <p className="font-medium">{contrato.inicio}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Fim</p>
                          <p className="font-medium">{contrato.fim}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Próxima Renovação</p>
                          <p className="font-medium">{contrato.proximaRenovacao}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="mr-2 h-4 w-4" />
                        Ver Contrato
                      </Button>
                      <Button size="sm">
                        <Edit className="mr-2 h-4 w-4" />
                        Renovar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="documentos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Controle de Documentação</CardTitle>
              <CardDescription>Acompanhe a validade dos documentos obrigatórios</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documentos.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <h4 className="font-medium">{doc.prestador}</h4>
                      <p className="text-sm text-muted-foreground">{doc.tipo}</p>
                      <p className="text-sm">Vencimento: {doc.vencimento}</p>
                    </div>
                    <div className="text-right space-y-2">
                      <Badge className={getDocumentoStatusColor(doc.diasVencimento)}>{doc.status}</Badge>
                      <p className="text-xs text-muted-foreground">
                        {doc.diasVencimento > 0
                          ? `${doc.diasVencimento} dias restantes`
                          : doc.diasVencimento === 0
                            ? "Vence hoje"
                            : `Vencido há ${Math.abs(doc.diasVencimento)} dias`}
                      </p>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          Ver
                        </Button>
                        <Button size="sm">Renovar</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Documentos por Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Válidos</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={70} className="w-20" />
                      <span className="text-sm">70%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Vencendo (30 dias)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={20} className="w-20" />
                      <span className="text-sm">20%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Vencidos</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={10} className="w-20" />
                      <span className="text-sm">10%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alertas de Vencimento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded bg-red-50">
                    <div>
                      <p className="font-medium text-red-800">Documentos Vencidos</p>
                      <p className="text-sm text-red-600">3 documentos</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Ação Urgente
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded bg-yellow-50">
                    <div>
                      <p className="font-medium text-yellow-800">Vencendo em 30 dias</p>
                      <p className="text-sm text-yellow-600">8 documentos</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Agendar Renovação
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="funcionarios" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Input placeholder="Buscar funcionários..." className="w-[300px]" />
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Prestador" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="tech">TechSolutions</SelectItem>
                  <SelectItem value="clean">CleanService</SelectItem>
                  <SelectItem value="security">SecureGuard</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>

          <div className="grid gap-4">
            {funcionariosTerceirizados.map((funcionario) => (
              <Card key={funcionario.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <Avatar>
                        <AvatarImage src={funcionario.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {funcionario.nome
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-lg font-semibold">{funcionario.nome}</h3>
                          <Badge className={getStatusColor(funcionario.status)}>{funcionario.status}</Badge>
                        </div>
                        <p className="text-muted-foreground">{funcionario.funcao}</p>
                        <p className="text-sm">{funcionario.prestador}</p>
                        <p className="text-sm text-muted-foreground">Início: {funcionario.dataInicio}</p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Treinamentos</p>
                            <div className="flex items-center space-x-1">
                              <Progress value={funcionario.treinamentosOk} className="w-16 h-2" />
                              <span className="text-xs">{funcionario.treinamentosOk}%</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Documentos</p>
                            <div className="flex items-center space-x-1">
                              <Progress value={funcionario.documentosOk} className="w-16 h-2" />
                              <span className="text-xs">{funcionario.documentosOk}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="mr-2 h-4 w-4" />
                        Perfil
                      </Button>
                      <Button size="sm">
                        <Shield className="mr-2 h-4 w-4" />
                        Treinamentos
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="avaliacoes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sistema de Avaliações</CardTitle>
              <CardDescription>Avalie a qualidade dos serviços prestados</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {avaliacoes.map((avaliacao, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-medium">{avaliacao.prestador}</h4>
                        <p className="text-sm text-muted-foreground">
                          Avaliado por {avaliacao.avaliador} em {avaliacao.data}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex">{renderStars(avaliacao.geral)}</div>
                        <span className="text-lg font-bold">{avaliacao.geral}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Qualidade</p>
                        <div className="flex justify-center">{renderStars(avaliacao.qualidade)}</div>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Prazo</p>
                        <div className="flex justify-center">{renderStars(avaliacao.prazo)}</div>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Comunicação</p>
                        <div className="flex justify-center">{renderStars(avaliacao.comunicacao)}</div>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Custo-Benefício</p>
                        <div className="flex justify-center">{renderStars(avaliacao.custobeneficio)}</div>
                      </div>
                    </div>
                    <div className="p-3 bg-muted rounded">
                      <p className="text-sm">{avaliacao.comentarios}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Ranking de Prestadores</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {prestadores
                    .sort((a, b) => b.avaliacao - a.avaliacao)
                    .map((prestador, index) => (
                      <div key={prestador.id} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full">
                            <span className="text-sm font-bold text-blue-600">{index + 1}º</span>
                          </div>
                          <div>
                            <p className="font-medium">{prestador.nome}</p>
                            <p className="text-sm text-muted-foreground">{prestador.area}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex">{renderStars(prestador.avaliacao)}</div>
                          <span className="text-sm font-medium">{prestador.avaliacao}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Métricas de Avaliação</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Qualidade Média</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={88} className="w-20" />
                      <span className="text-sm">4.4/5</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Cumprimento de Prazos</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={92} className="w-20" />
                      <span className="text-sm">4.6/5</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Comunicação</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={80} className="w-20" />
                      <span className="text-sm">4.0/5</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Custo-Benefício</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={96} className="w-20" />
                      <span className="text-sm">4.8/5</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

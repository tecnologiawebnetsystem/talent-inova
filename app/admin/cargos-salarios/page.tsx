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
  Users,
  TrendingUp,
  DollarSign,
  Target,
  Search,
  Plus,
  Edit,
  Eye,
  ArrowUp,
  Briefcase,
  Star,
  Filter,
  Download,
} from "lucide-react"

export default function CargosSalariosPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedCargo, setSelectedCargo] = useState(null)
  const [selectedFuncionario, setSelectedFuncionario] = useState(null)

  // Dados mockados
  const kpis = {
    totalCargos: 45,
    funcionariosAtivos: 247,
    mediasSalariais: "R$ 8.500",
    promocoesMes: 8,
    equidadeSalarial: 92,
    satisfacaoCarreira: 4.3,
  }

  const cargos = [
    {
      id: 1,
      titulo: "Desenvolvedor Full Stack",
      nivel: "Pleno",
      departamento: "Tecnologia",
      funcionarios: 12,
      salarioMin: 8000,
      salarioMax: 12000,
      salarioMedio: 10000,
      mercadoMin: 7500,
      mercadoMax: 13000,
      competencias: ["React", "Node.js", "TypeScript", "AWS"],
      proximoNivel: "Desenvolvedor Senior",
      status: "Ativo",
    },
    {
      id: 2,
      titulo: "Analista de Marketing",
      nivel: "Junior",
      departamento: "Marketing",
      funcionarios: 8,
      salarioMin: 4000,
      salarioMax: 6000,
      salarioMedio: 5000,
      mercadoMin: 3800,
      mercadoMax: 6500,
      competencias: ["Google Ads", "Analytics", "SEO", "Social Media"],
      proximoNivel: "Analista de Marketing Pleno",
      status: "Ativo",
    },
    {
      id: 3,
      titulo: "Gerente de Vendas",
      nivel: "Senior",
      departamento: "Comercial",
      funcionarios: 5,
      salarioMin: 12000,
      salarioMax: 18000,
      salarioMedio: 15000,
      mercadoMin: 11000,
      mercadoMax: 20000,
      competencias: ["Gestão de Equipes", "CRM", "Negociação", "B2B"],
      proximoNivel: "Diretor Comercial",
      status: "Ativo",
    },
  ]

  const funcionarios = [
    {
      id: 1,
      nome: "Ana Silva Santos",
      cargo: "Desenvolvedor Full Stack Pleno",
      departamento: "Tecnologia",
      salarioAtual: 10500,
      tempoNoCargo: "2 anos",
      proximaRevisao: "2024-06-15",
      performance: 4.5,
      competenciasAtendidas: 85,
      prontoPromocao: true,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      nome: "Carlos Oliveira",
      cargo: "Analista de Marketing Junior",
      departamento: "Marketing",
      salarioAtual: 5200,
      tempoNoCargo: "1 ano",
      proximaRevisao: "2024-08-20",
      performance: 4.2,
      competenciasAtendidas: 70,
      prontoPromocao: false,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      nome: "Mariana Costa",
      cargo: "Gerente de Vendas Senior",
      departamento: "Comercial",
      salarioAtual: 16000,
      tempoNoCargo: "3 anos",
      proximaRevisao: "2024-04-10",
      performance: 4.8,
      competenciasAtendidas: 95,
      prontoPromocao: true,
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const trilhasCarreira = [
    {
      area: "Tecnologia",
      niveis: [
        { cargo: "Desenvolvedor Junior", salario: "R$ 4.000 - R$ 6.000", tempo: "0-2 anos" },
        { cargo: "Desenvolvedor Pleno", salario: "R$ 8.000 - R$ 12.000", tempo: "2-5 anos" },
        { cargo: "Desenvolvedor Senior", salario: "R$ 12.000 - R$ 18.000", tempo: "5-8 anos" },
        { cargo: "Tech Lead", salario: "R$ 18.000 - R$ 25.000", tempo: "8+ anos" },
        { cargo: "Arquiteto de Software", salario: "R$ 25.000 - R$ 35.000", tempo: "10+ anos" },
      ],
    },
    {
      area: "Marketing",
      niveis: [
        { cargo: "Analista Junior", salario: "R$ 3.500 - R$ 5.500", tempo: "0-2 anos" },
        { cargo: "Analista Pleno", salario: "R$ 6.000 - R$ 9.000", tempo: "2-4 anos" },
        { cargo: "Analista Senior", salario: "R$ 9.000 - R$ 13.000", tempo: "4-7 anos" },
        { cargo: "Coordenador", salario: "R$ 13.000 - R$ 18.000", tempo: "7-10 anos" },
        { cargo: "Gerente", salario: "R$ 18.000 - R$ 25.000", tempo: "10+ anos" },
      ],
    },
  ]

  const pesquisaMercado = [
    {
      cargo: "Desenvolvedor Full Stack Pleno",
      nossaFaixa: "R$ 8.000 - R$ 12.000",
      mercado25: "R$ 7.500",
      mercado50: "R$ 10.000",
      mercado75: "R$ 13.500",
      posicao: "Competitivo",
      recomendacao: "Manter faixa atual",
    },
    {
      cargo: "Analista Marketing Junior",
      nossaFaixa: "R$ 4.000 - R$ 6.000",
      mercado25: "R$ 3.800",
      mercado50: "R$ 5.200",
      mercado75: "R$ 6.800",
      posicao: "Abaixo do mercado",
      recomendacao: "Revisar faixa salarial",
    },
    {
      cargo: "Gerente de Vendas Senior",
      nossaFaixa: "R$ 12.000 - R$ 18.000",
      mercado25: "R$ 11.000",
      mercado50: "R$ 15.000",
      mercado75: "R$ 20.000",
      posicao: "Competitivo",
      recomendacao: "Manter faixa atual",
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-800"
      case "Inativo":
        return "bg-gray-100 text-gray-800"
      case "Em Revisão":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPosicaoMercadoColor = (posicao) => {
    switch (posicao) {
      case "Competitivo":
        return "bg-green-100 text-green-800"
      case "Acima do mercado":
        return "bg-blue-100 text-blue-800"
      case "Abaixo do mercado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Gestão de Cargos e Salários</h2>
        <div className="flex items-center space-x-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Novo Cargo
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="cargos">Plano de Cargos</TabsTrigger>
          <TabsTrigger value="funcionarios">Gestão Salarial</TabsTrigger>
          <TabsTrigger value="trilhas">Trilhas de Carreira</TabsTrigger>
          <TabsTrigger value="mercado">Pesquisa de Mercado</TabsTrigger>
          <TabsTrigger value="competencias">Competências</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          {/* KPIs Dashboard */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total de Cargos</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.totalCargos}</div>
                <p className="text-xs text-muted-foreground">+3 novos este mês</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Funcionários Ativos</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.funcionariosAtivos}</div>
                <p className="text-xs text-muted-foreground">+8% vs mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Média Salarial</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.mediasSalariais}</div>
                <p className="text-xs text-muted-foreground">+5.2% vs ano anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Promoções (Mês)</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.promocoesMes}</div>
                <p className="text-xs text-muted-foreground">Meta: 10 promoções</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Equidade Salarial</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.equidadeSalarial}%</div>
                <p className="text-xs text-muted-foreground">Índice de equidade</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Satisfação Carreira</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.satisfacaoCarreira}/5</div>
                <p className="text-xs text-muted-foreground">Pesquisa interna</p>
              </CardContent>
            </Card>
          </div>

          {/* Alertas e Ações */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Funcionários Prontos para Promoção</CardTitle>
                <CardDescription>Baseado em performance e competências</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {funcionarios
                    .filter((f) => f.prontoPromocao)
                    .map((funcionario) => (
                      <div key={funcionario.id} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex items-center space-x-3">
                          <Avatar>
                            <AvatarImage src={funcionario.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {funcionario.nome
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{funcionario.nome}</p>
                            <p className="text-sm text-muted-foreground">{funcionario.cargo}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800">
                            <Star className="mr-1 h-3 w-3" />
                            {funcionario.performance}
                          </Badge>
                          <Button size="sm">Promover</Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revisões Salariais Pendentes</CardTitle>
                <CardDescription>Funcionários com revisão agendada</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {funcionarios.slice(0, 3).map((funcionario) => (
                    <div key={funcionario.id} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">{funcionario.nome}</p>
                        <p className="text-sm text-muted-foreground">{funcionario.cargo}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{funcionario.proximaRevisao}</p>
                        <p className="text-xs text-muted-foreground">
                          Atual: {formatCurrency(funcionario.salarioAtual)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cargos" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Input placeholder="Buscar cargos..." className="w-[300px]" />
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Departamento" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="tecnologia">Tecnologia</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="comercial">Comercial</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Search className="h-4 w-4" />
              </Button>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Cargo
            </Button>
          </div>

          <div className="grid gap-4">
            {cargos.map((cargo) => (
              <Card key={cargo.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">
                          {cargo.titulo} - {cargo.nivel}
                        </h3>
                        <Badge className={getStatusColor(cargo.status)}>{cargo.status}</Badge>
                      </div>
                      <p className="text-muted-foreground">{cargo.departamento}</p>
                      <div className="flex items-center space-x-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Faixa Salarial</p>
                          <p className="font-medium">
                            {formatCurrency(cargo.salarioMin)} - {formatCurrency(cargo.salarioMax)}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Média Atual</p>
                          <p className="font-medium">{formatCurrency(cargo.salarioMedio)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Funcionários</p>
                          <p className="font-medium">{cargo.funcionarios}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {cargo.competencias.slice(0, 4).map((comp, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {comp}
                          </Badge>
                        ))}
                        {cargo.competencias.length > 4 && (
                          <Badge variant="secondary" className="text-xs">
                            +{cargo.competencias.length - 4}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="text-sm text-muted-foreground">Próximo Nível</p>
                      <p className="font-medium">{cargo.proximoNivel}</p>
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

        <TabsContent value="funcionarios" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Input placeholder="Buscar funcionários..." className="w-[300px]" />
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filtrar por cargo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os cargos</SelectItem>
                  <SelectItem value="dev">Desenvolvedor</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="vendas">Vendas</SelectItem>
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
            {funcionarios.map((funcionario) => (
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
                          {funcionario.prontoPromocao && (
                            <Badge className="bg-green-100 text-green-800">
                              <ArrowUp className="mr-1 h-3 w-3" />
                              Pronto para Promoção
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground">{funcionario.cargo}</p>
                        <p className="text-sm">{funcionario.departamento}</p>
                        <div className="flex items-center space-x-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Salário Atual</p>
                            <p className="font-medium">{formatCurrency(funcionario.salarioAtual)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Tempo no Cargo</p>
                            <p className="font-medium">{funcionario.tempoNoCargo}</p>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Competências Atendidas</span>
                            <span className="text-sm font-medium">{funcionario.competenciasAtendidas}%</span>
                          </div>
                          <Progress value={funcionario.competenciasAtendidas} className="h-2" />
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-lg font-bold">{funcionario.performance}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Performance</p>
                      <p className="text-sm text-muted-foreground">Próxima revisão: {funcionario.proximaRevisao}</p>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          Perfil
                        </Button>
                        <Button size="sm">
                          <Edit className="mr-2 h-4 w-4" />
                          Revisar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trilhas" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Trilhas de Carreira por Área</CardTitle>
              <CardDescription>Visualize as possibilidades de crescimento em cada departamento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {trilhasCarreira.map((trilha, index) => (
                  <div key={index} className="space-y-4">
                    <h3 className="text-lg font-semibold">{trilha.area}</h3>
                    <div className="grid gap-4 md:grid-cols-5">
                      {trilha.niveis.map((nivel, nivelIndex) => (
                        <Card key={nivelIndex} className="relative">
                          <CardContent className="p-4">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <Badge variant="outline">{nivel.tempo}</Badge>
                                {nivelIndex < trilha.niveis.length - 1 && (
                                  <ArrowUp className="h-4 w-4 text-muted-foreground" />
                                )}
                              </div>
                              <h4 className="font-medium text-sm">{nivel.cargo}</h4>
                              <p className="text-xs text-muted-foreground">{nivel.salario}</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Progressões Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Ana Silva Santos</p>
                      <p className="text-sm text-muted-foreground">Desenvolvedor Pleno → Desenvolvedor Senior</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Promovida</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">João Santos</p>
                      <p className="text-sm text-muted-foreground">Analista Junior → Analista Pleno</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Promovido</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Metas de Desenvolvimento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Certificações Técnicas</span>
                      <span className="text-sm font-medium">75%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Competências Comportamentais</span>
                      <span className="text-sm font-medium">60%</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Liderança</span>
                      <span className="text-sm font-medium">40%</span>
                    </div>
                    <Progress value={40} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="mercado" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Benchmarking Salarial</CardTitle>
              <CardDescription>Comparação com o mercado baseada em pesquisas salariais</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pesquisaMercado.map((item, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{item.cargo}</h4>
                      <Badge className={getPosicaoMercadoColor(item.posicao)}>{item.posicao}</Badge>
                    </div>
                    <div className="grid gap-4 md:grid-cols-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Nossa Faixa</p>
                        <p className="font-medium">{item.nossaFaixa}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mercado P25</p>
                        <p className="font-medium">{item.mercado25}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mercado P50</p>
                        <p className="font-medium">{item.mercado50}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mercado P75</p>
                        <p className="font-medium">{item.mercado75}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">{item.recomendacao}</p>
                      <Button size="sm" variant="outline">
                        Ver Detalhes
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Análise de Equidade</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Equidade de Gênero</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={92} className="w-20" />
                      <span className="text-sm">92%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Equidade Racial</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={88} className="w-20" />
                      <span className="text-sm">88%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Equidade por Idade</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={95} className="w-20" />
                      <span className="text-sm">95%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Projeção de Custos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Folha Atual</span>
                    <span className="font-medium">R$ 2.1M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Projeção 2024</span>
                    <span className="font-medium">R$ 2.4M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Crescimento Previsto</span>
                    <span className="font-medium text-green-600">+14.3%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Impacto Promoções</span>
                    <span className="font-medium">R$ 180K</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="competencias" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Matriz de Competências</CardTitle>
              <CardDescription>Competências técnicas e comportamentais por cargo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {cargos.map((cargo) => (
                  <div key={cargo.id} className="p-4 border rounded-lg space-y-3">
                    <h4 className="font-medium">
                      {cargo.titulo} - {cargo.nivel}
                    </h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h5 className="text-sm font-medium mb-2">Competências Técnicas</h5>
                        <div className="flex flex-wrap gap-1">
                          {cargo.competencias.map((comp, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {comp}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h5 className="text-sm font-medium mb-2">Competências Comportamentais</h5>
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline" className="text-xs">
                            Comunicação
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            Trabalho em Equipe
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            Resolução de Problemas
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            Adaptabilidade
                          </Badge>
                        </div>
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
                <CardTitle>Gap Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">React/Frontend</span>
                      <span className="text-sm font-medium">15 funcionários</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    <p className="text-xs text-muted-foreground">25% precisam de desenvolvimento</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Liderança</span>
                      <span className="text-sm font-medium">8 funcionários</span>
                    </div>
                    <Progress value={40} className="h-2" />
                    <p className="text-xs text-muted-foreground">60% precisam de desenvolvimento</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Gestão de Projetos</span>
                      <span className="text-sm font-medium">12 funcionários</span>
                    </div>
                    <Progress value={60} className="h-2" />
                    <p className="text-xs text-muted-foreground">40% precisam de desenvolvimento</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Planos de Desenvolvimento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Curso de React Avançado</p>
                      <p className="text-sm text-muted-foreground">15 inscritos</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Em Andamento</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Workshop de Liderança</p>
                      <p className="text-sm text-muted-foreground">8 inscritos</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">Planejado</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Certificação PMP</p>
                      <p className="text-sm text-muted-foreground">5 inscritos</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Concluído</Badge>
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

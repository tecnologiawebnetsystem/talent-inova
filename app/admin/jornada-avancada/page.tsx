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
  Clock,
  Calendar,
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Search,
  Filter,
  Download,
  Plus,
  Edit,
  Eye,
  Home,
  Building,
  Zap,
} from "lucide-react"

export default function JornadaAvancadaPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedFuncionario, setSelectedFuncionario] = useState(null)
  const [selectedEscala, setSelectedEscala] = useState(null)

  // Dados mockados
  const kpis = {
    funcionariosAtivos: 247,
    horasTrabalhadasMes: 41280,
    horasExtrasAcumuladas: 1240,
    conformidadeLegal: 96,
    produtividadeMedia: 87,
    satisfacaoJornada: 4.2,
  }

  const escalas = [
    {
      id: 1,
      nome: "Escala Comercial",
      tipo: "Fixa",
      horarioInicio: "08:00",
      horarioFim: "18:00",
      intervalo: "1h",
      diasSemana: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"],
      funcionarios: 45,
      status: "Ativa",
    },
    {
      id: 2,
      nome: "Escala Flexível TI",
      tipo: "Flexível",
      horarioInicio: "07:00-10:00",
      horarioFim: "16:00-19:00",
      intervalo: "1h",
      diasSemana: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"],
      funcionarios: 32,
      status: "Ativa",
    },
    {
      id: 3,
      nome: "Plantão 24h",
      tipo: "Rotativa",
      horarioInicio: "Variável",
      horarioFim: "Variável",
      intervalo: "2h",
      diasSemana: ["Todos"],
      funcionarios: 18,
      status: "Ativa",
    },
  ]

  const funcionarios = [
    {
      id: 1,
      nome: "Ana Silva Santos",
      cargo: "Desenvolvedor Full Stack",
      escala: "Escala Flexível TI",
      modalidade: "Híbrido",
      bancoHoras: 12.5,
      horasMes: 176,
      produtividade: 92,
      conformidade: 98,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      nome: "Carlos Oliveira",
      cargo: "Analista de Marketing",
      escala: "Escala Comercial",
      modalidade: "Presencial",
      bancoHoras: -4.0,
      horasMes: 168,
      produtividade: 85,
      conformidade: 94,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      nome: "Mariana Costa",
      cargo: "Suporte Técnico",
      escala: "Plantão 24h",
      modalidade: "Presencial",
      bancoHoras: 8.0,
      horasMes: 180,
      produtividade: 88,
      conformidade: 96,
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const relatorios = [
    {
      tipo: "Espelho de Ponto",
      descricao: "Relatório detalhado de registros de ponto",
      periodo: "Mensal",
      formato: "PDF",
      status: "Disponível",
    },
    {
      tipo: "Banco de Horas",
      descricao: "Saldos e movimentações do banco de horas",
      periodo: "Mensal",
      formato: "Excel",
      status: "Disponível",
    },
    {
      tipo: "Conformidade Trabalhista",
      descricao: "Análise de conformidade com legislação",
      periodo: "Mensal",
      formato: "PDF",
      status: "Disponível",
    },
    {
      tipo: "Produtividade por Jornada",
      descricao: "Análise de produtividade vs. horas trabalhadas",
      periodo: "Mensal",
      formato: "Excel",
      status: "Disponível",
    },
  ]

  const intervalos = [
    {
      funcionario: "Ana Silva Santos",
      data: "2024-01-15",
      intervalos: [
        { tipo: "Almoço", inicio: "12:00", fim: "13:00", duracao: "1h", status: "Cumprido" },
        { tipo: "Pausa", inicio: "15:30", fim: "15:45", duracao: "15min", status: "Cumprido" },
      ],
      conformidade: 100,
    },
    {
      funcionario: "Carlos Oliveira",
      data: "2024-01-15",
      intervalos: [
        { tipo: "Almoço", inicio: "12:00", fim: "13:30", duracao: "1h30min", status: "Excedido" },
        { tipo: "Pausa", inicio: "15:30", fim: "15:45", duracao: "15min", status: "Cumprido" },
      ],
      conformidade: 75,
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "Ativa":
        return "bg-green-100 text-green-800"
      case "Inativa":
        return "bg-gray-100 text-gray-800"
      case "Pausada":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getModalidadeIcon = (modalidade) => {
    switch (modalidade) {
      case "Presencial":
        return <Building className="h-4 w-4" />
      case "Home Office":
        return <Home className="h-4 w-4" />
      case "Híbrido":
        return <Zap className="h-4 w-4" />
      default:
        return <Building className="h-4 w-4" />
    }
  }

  const getBancoHorasColor = (horas) => {
    if (horas > 0) return "text-green-600"
    if (horas < 0) return "text-red-600"
    return "text-gray-600"
  }

  const formatHoras = (horas) => {
    const sinal = horas >= 0 ? "+" : ""
    return `${sinal}${horas.toFixed(1)}h`
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Controle de Jornada Avançado</h2>
        <div className="flex items-center space-x-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nova Escala
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="escalas">Escalas de Trabalho</TabsTrigger>
          <TabsTrigger value="banco-horas">Banco de Horas</TabsTrigger>
          <TabsTrigger value="intervalos">Controle de Intervalos</TabsTrigger>
          <TabsTrigger value="jornada-flexivel">Jornada Flexível</TabsTrigger>
          <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          {/* KPIs Dashboard */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Funcionários Ativos</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.funcionariosAtivos}</div>
                <p className="text-xs text-muted-foreground">+5% vs mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Horas Trabalhadas (Mês)</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.horasTrabalhadasMes.toLocaleString()}h</div>
                <p className="text-xs text-muted-foreground">Meta: 43.000h</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Horas Extras Acumuladas</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.horasExtrasAcumuladas}h</div>
                <p className="text-xs text-muted-foreground">-8% vs mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conformidade Legal</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.conformidadeLegal}%</div>
                <p className="text-xs text-muted-foreground">Dentro dos padrões</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Produtividade Média</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.produtividadeMedia}%</div>
                <p className="text-xs text-muted-foreground">+3% vs mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Satisfação Jornada</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.satisfacaoJornada}/5</div>
                <p className="text-xs text-muted-foreground">Pesquisa interna</p>
              </CardContent>
            </Card>
          </div>

          {/* Alertas e Ações */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Alertas de Conformidade</CardTitle>
                <CardDescription>Situações que requerem atenção</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg bg-yellow-50">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      <div>
                        <p className="font-medium">Horas extras excessivas</p>
                        <p className="text-sm text-muted-foreground">8 funcionários acima do limite</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Ver Detalhes
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg bg-red-50">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                      <div>
                        <p className="font-medium">Intervalos não cumpridos</p>
                        <p className="text-sm text-muted-foreground">3 funcionários com irregularidades</p>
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
                <CardTitle>Resumo por Modalidade</CardTitle>
                <CardDescription>Distribuição dos funcionários</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Building className="h-4 w-4 text-blue-600" />
                      <span>Presencial</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={60} className="w-20" />
                      <span className="text-sm font-medium">148 (60%)</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Zap className="h-4 w-4 text-purple-600" />
                      <span>Híbrido</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={30} className="w-20" />
                      <span className="text-sm font-medium">74 (30%)</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Home className="h-4 w-4 text-green-600" />
                      <span>Home Office</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={10} className="w-20" />
                      <span className="text-sm font-medium">25 (10%)</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="escalas" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Input placeholder="Buscar escalas..." className="w-[300px]" />
              <Button variant="outline" size="icon">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nova Escala
            </Button>
          </div>

          <div className="grid gap-4">
            {escalas.map((escala) => (
              <Card key={escala.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">{escala.nome}</h3>
                        <Badge className={getStatusColor(escala.status)}>{escala.status}</Badge>
                        <Badge variant="outline">{escala.tipo}</Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Horário</p>
                          <p className="font-medium">
                            {escala.horarioInicio} - {escala.horarioFim}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Intervalo</p>
                          <p className="font-medium">{escala.intervalo}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Dias</p>
                          <p className="font-medium">{escala.diasSemana.join(", ")}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Funcionários</p>
                          <p className="font-medium">{escala.funcionarios}</p>
                        </div>
                      </div>
                    </div>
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
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="banco-horas" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Input placeholder="Buscar funcionários..." className="w-[300px]" />
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filtrar por saldo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="positivo">Saldo Positivo</SelectItem>
                  <SelectItem value="negativo">Saldo Negativo</SelectItem>
                  <SelectItem value="zerado">Saldo Zerado</SelectItem>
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
                        <h3 className="text-lg font-semibold">{funcionario.nome}</h3>
                        <p className="text-muted-foreground">{funcionario.cargo}</p>
                        <div className="flex items-center space-x-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Escala</p>
                            <p className="font-medium">{funcionario.escala}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Modalidade</p>
                            <div className="flex items-center space-x-1">
                              {getModalidadeIcon(funcionario.modalidade)}
                              <span className="font-medium">{funcionario.modalidade}</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Horas/Mês</p>
                            <p className="font-medium">{funcionario.horasMes}h</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div>
                        <p className="text-sm text-muted-foreground">Banco de Horas</p>
                        <p className={`text-2xl font-bold ${getBancoHorasColor(funcionario.bancoHoras)}`}>
                          {formatHoras(funcionario.bancoHoras)}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          Histórico
                        </Button>
                        <Button size="sm">
                          <Edit className="mr-2 h-4 w-4" />
                          Ajustar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="intervalos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Controle de Intervalos</CardTitle>
              <CardDescription>Monitoramento de cumprimento de intervalos obrigatórios</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {intervalos.map((registro, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-medium">{registro.funcionario}</h4>
                        <p className="text-sm text-muted-foreground">{registro.data}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">Conformidade:</span>
                        <Badge
                          className={
                            registro.conformidade >= 90
                              ? "bg-green-100 text-green-800"
                              : registro.conformidade >= 70
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                          }
                        >
                          {registro.conformidade}%
                        </Badge>
                      </div>
                    </div>
                    <div className="grid gap-3">
                      {registro.intervalos.map((intervalo, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded">
                          <div className="flex items-center space-x-4">
                            <Badge variant="outline">{intervalo.tipo}</Badge>
                            <span className="text-sm">
                              {intervalo.inicio} - {intervalo.fim}
                            </span>
                            <span className="text-sm font-medium">({intervalo.duracao})</span>
                          </div>
                          <Badge
                            className={
                              intervalo.status === "Cumprido"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }
                          >
                            {intervalo.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="jornada-flexivel" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Configurações de Flexibilidade</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Horário Flexível</p>
                      <p className="text-sm text-muted-foreground">Entrada entre 7h-10h</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Home Office</p>
                      <p className="text-sm text-muted-foreground">Até 3 dias por semana</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Banco de Horas</p>
                      <p className="text-sm text-muted-foreground">Compensação automática</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Métricas de Flexibilidade</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Adesão ao Home Office</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={65} className="w-20" />
                      <span className="text-sm">65%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Uso de Horário Flexível</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={78} className="w-20" />
                      <span className="text-sm">78%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Satisfação com Flexibilidade</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={92} className="w-20" />
                      <span className="text-sm">4.6/5</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Funcionários em Jornada Flexível</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {funcionarios
                  .filter((f) => f.modalidade !== "Presencial")
                  .map((funcionario) => (
                    <div key={funcionario.id} className="flex items-center justify-between p-4 border rounded">
                      <div className="flex items-center space-x-4">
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
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          {getModalidadeIcon(funcionario.modalidade)}
                          <span className="text-sm">{funcionario.modalidade}</span>
                        </div>
                        <Badge variant="outline">Produtividade: {funcionario.produtividade}%</Badge>
                        <Button size="sm" variant="outline">
                          Configurar
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="relatorios" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Relatórios Trabalhistas</CardTitle>
              <CardDescription>Relatórios para conformidade legal e análise de produtividade</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {relatorios.map((relatorio, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{relatorio.tipo}</h4>
                        <p className="text-sm text-muted-foreground">{relatorio.descricao}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">{relatorio.status}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm">
                        <span>Período: {relatorio.periodo}</span>
                        <span>Formato: {relatorio.formato}</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          Visualizar
                        </Button>
                        <Button size="sm">
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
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
                <CardTitle>Relatórios Agendados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Espelho de Ponto Mensal</p>
                      <p className="text-sm text-muted-foreground">Todo dia 1º do mês</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Agendado</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Relatório de Horas Extras</p>
                      <p className="text-sm text-muted-foreground">Toda sexta-feira</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Agendado</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Configurações de Relatório</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Envio automático por email</span>
                    <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Assinatura digital</span>
                    <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Backup automático</span>
                    <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                  </div>
                  <Button className="w-full">Configurar Relatórios</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

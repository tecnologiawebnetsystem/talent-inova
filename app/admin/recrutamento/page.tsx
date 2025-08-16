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
  Briefcase,
  Search,
  Calendar,
  TrendingUp,
  Star,
  Clock,
  CheckCircle,
  Eye,
  MessageSquare,
  Download,
  Filter,
  Plus,
  BarChart3,
  Target,
  Zap,
  Brain,
} from "lucide-react"

export default function RecrutamentoPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedVaga, setSelectedVaga] = useState(null)
  const [selectedCandidato, setSelectedCandidato] = useState(null)

  // Dados mockados
  const kpis = {
    vagasAbertas: 12,
    candidatosAtivos: 247,
    entrevistasAgendadas: 18,
    contratacoesMes: 5,
    tempoMedioContratacao: 22,
    taxaConversao: 8.5,
  }

  const vagas = [
    {
      id: 1,
      titulo: "Desenvolvedor Full Stack Senior",
      departamento: "Tecnologia",
      nivel: "Senior",
      salario: "R$ 12.000 - R$ 15.000",
      candidatos: 45,
      status: "Ativa",
      dataAbertura: "2024-01-15",
      urgencia: "Alta",
    },
    {
      id: 2,
      titulo: "Analista de Marketing Digital",
      departamento: "Marketing",
      nivel: "Pleno",
      salario: "R$ 6.000 - R$ 8.000",
      candidatos: 32,
      status: "Ativa",
      dataAbertura: "2024-01-20",
      urgencia: "Média",
    },
    {
      id: 3,
      titulo: "Gerente de Vendas",
      departamento: "Comercial",
      nivel: "Senior",
      salario: "R$ 10.000 - R$ 13.000",
      candidatos: 28,
      status: "Em Análise",
      dataAbertura: "2024-01-10",
      urgencia: "Alta",
    },
  ]

  const candidatos = [
    {
      id: 1,
      nome: "Ana Silva Santos",
      email: "ana.silva@email.com",
      telefone: "(11) 99999-9999",
      cargo: "Desenvolvedor Full Stack Senior",
      experiencia: "8 anos",
      score: 95,
      status: "Entrevista Agendada",
      dataAplicacao: "2024-01-22",
      skills: ["React", "Node.js", "TypeScript", "AWS"],
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      nome: "Carlos Oliveira",
      email: "carlos.oliveira@email.com",
      telefone: "(11) 88888-8888",
      cargo: "Analista de Marketing Digital",
      experiencia: "5 anos",
      score: 88,
      status: "Triagem",
      dataAplicacao: "2024-01-21",
      skills: ["Google Ads", "Facebook Ads", "Analytics", "SEO"],
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      nome: "Mariana Costa",
      email: "mariana.costa@email.com",
      telefone: "(11) 77777-7777",
      cargo: "Gerente de Vendas",
      experiencia: "10 anos",
      score: 92,
      status: "Aprovado",
      dataAplicacao: "2024-01-18",
      skills: ["Gestão de Equipes", "CRM", "Negociação", "B2B"],
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const processoSeletivo = [
    { etapa: "Triagem de Currículo", candidatos: 247, aprovados: 89, taxa: 36 },
    { etapa: "Teste Técnico", candidatos: 89, aprovados: 34, taxa: 38 },
    { etapa: "Entrevista RH", candidatos: 34, aprovados: 18, taxa: 53 },
    { etapa: "Entrevista Técnica", candidatos: 18, aprovados: 12, taxa: 67 },
    { etapa: "Aprovação Final", candidatos: 12, aprovados: 5, taxa: 42 },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "Ativa":
        return "bg-green-100 text-green-800"
      case "Em Análise":
        return "bg-yellow-100 text-yellow-800"
      case "Pausada":
        return "bg-gray-100 text-gray-800"
      case "Finalizada":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCandidatoStatusColor = (status) => {
    switch (status) {
      case "Aprovado":
        return "bg-green-100 text-green-800"
      case "Entrevista Agendada":
        return "bg-blue-100 text-blue-800"
      case "Triagem":
        return "bg-yellow-100 text-yellow-800"
      case "Reprovado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getUrgenciaColor = (urgencia) => {
    switch (urgencia) {
      case "Alta":
        return "bg-red-100 text-red-800"
      case "Média":
        return "bg-yellow-100 text-yellow-800"
      case "Baixa":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Banco de Talentos e Recrutamento</h2>
        <div className="flex items-center space-x-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nova Vaga
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="vagas">Gestão de Vagas</TabsTrigger>
          <TabsTrigger value="candidatos">Banco de Candidatos</TabsTrigger>
          <TabsTrigger value="processo">Processo Seletivo</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          {/* KPIs Dashboard */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Vagas Abertas</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.vagasAbertas}</div>
                <p className="text-xs text-muted-foreground">+2 novas esta semana</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Candidatos Ativos</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.candidatosAtivos}</div>
                <p className="text-xs text-muted-foreground">+15% vs mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Entrevistas Agendadas</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.entrevistasAgendadas}</div>
                <p className="text-xs text-muted-foreground">Próximas 7 dias</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Contratações (Mês)</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.contratacoesMes}</div>
                <p className="text-xs text-muted-foreground">Meta: 8 contratações</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tempo Médio</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.tempoMedioContratacao} dias</div>
                <p className="text-xs text-muted-foreground">Para contratação</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpis.taxaConversao}%</div>
                <p className="text-xs text-muted-foreground">Candidato → Contratação</p>
              </CardContent>
            </Card>
          </div>

          {/* Vagas em Destaque */}
          <Card>
            <CardHeader>
              <CardTitle>Vagas com Maior Urgência</CardTitle>
              <CardDescription>Vagas que precisam de atenção imediata</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {vagas
                  .filter((v) => v.urgencia === "Alta")
                  .map((vaga) => (
                    <div key={vaga.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <p className="font-medium">{vaga.titulo}</p>
                        <p className="text-sm text-muted-foreground">
                          {vaga.departamento} • {vaga.salario}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getUrgenciaColor(vaga.urgencia)}>{vaga.urgencia}</Badge>
                        <Badge variant="outline">{vaga.candidatos} candidatos</Badge>
                        <Button size="sm">Ver Detalhes</Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vagas" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Input placeholder="Buscar vagas..." className="w-[300px]" />
              <Button variant="outline" size="icon">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nova Vaga
            </Button>
          </div>

          <div className="grid gap-4">
            {vagas.map((vaga) => (
              <Card key={vaga.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold">{vaga.titulo}</h3>
                        <Badge className={getStatusColor(vaga.status)}>{vaga.status}</Badge>
                        <Badge className={getUrgenciaColor(vaga.urgencia)}>{vaga.urgencia}</Badge>
                      </div>
                      <p className="text-muted-foreground">
                        {vaga.departamento} • {vaga.nivel}
                      </p>
                      <p className="font-medium">{vaga.salario}</p>
                      <p className="text-sm text-muted-foreground">Aberta em {vaga.dataAbertura}</p>
                    </div>
                    <div className="text-right space-y-2">
                      <div className="text-2xl font-bold">{vaga.candidatos}</div>
                      <p className="text-sm text-muted-foreground">candidatos</p>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          Ver
                        </Button>
                        <Button size="sm">
                          <Users className="mr-2 h-4 w-4" />
                          Candidatos
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="candidatos" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Input placeholder="Buscar candidatos..." className="w-[300px]" />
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
                <Search className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>

          <div className="grid gap-4">
            {candidatos.map((candidato) => (
              <Card key={candidato.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <Avatar>
                        <AvatarImage src={candidato.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {candidato.nome
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-lg font-semibold">{candidato.nome}</h3>
                          <Badge className={getCandidatoStatusColor(candidato.status)}>{candidato.status}</Badge>
                        </div>
                        <p className="text-muted-foreground">{candidato.cargo}</p>
                        <p className="text-sm">
                          {candidato.email} • {candidato.telefone}
                        </p>
                        <p className="text-sm text-muted-foreground">{candidato.experiencia} de experiência</p>
                        <div className="flex flex-wrap gap-1">
                          {candidato.skills.map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-lg font-bold">{candidato.score}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Score IA</p>
                      <p className="text-sm text-muted-foreground">Aplicou em {candidato.dataAplicacao}</p>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          Perfil
                        </Button>
                        <Button size="sm">
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Contatar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="processo" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Funil de Processo Seletivo</CardTitle>
              <CardDescription>Acompanhe o fluxo de candidatos em cada etapa</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {processoSeletivo.map((etapa, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{etapa.etapa}</h4>
                      <div className="text-sm text-muted-foreground">
                        {etapa.aprovados}/{etapa.candidatos} aprovados ({etapa.taxa}%)
                      </div>
                    </div>
                    <Progress value={etapa.taxa} className="h-2" />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{etapa.candidatos} candidatos</span>
                      <span>{etapa.aprovados} aprovados</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Entrevistas Agendadas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Ana Silva Santos</p>
                      <p className="text-sm text-muted-foreground">Desenvolvedor Full Stack</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">Hoje, 14:00</p>
                      <p className="text-xs text-muted-foreground">Entrevista Técnica</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Carlos Oliveira</p>
                      <p className="text-sm text-muted-foreground">Marketing Digital</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">Amanhã, 10:00</p>
                      <p className="text-xs text-muted-foreground">Entrevista RH</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Testes Pendentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Teste Técnico - React</p>
                      <p className="text-sm text-muted-foreground">5 candidatos aguardando</p>
                    </div>
                    <Button size="sm">Revisar</Button>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Teste de Marketing</p>
                      <p className="text-sm text-muted-foreground">3 candidatos aguardando</p>
                    </div>
                    <Button size="sm">Revisar</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Eficiência do Processo</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">85%</div>
                <p className="text-xs text-muted-foreground">+5% vs mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Custo por Contratação</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">R$ 2.450</div>
                <p className="text-xs text-muted-foreground">-12% vs mês anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Score Médio IA</CardTitle>
                <Brain className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">78</div>
                <p className="text-xs text-muted-foreground">Qualidade dos candidatos</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Satisfação Candidatos</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.2/5</div>
                <p className="text-xs text-muted-foreground">Experiência do processo</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Fontes de Candidatos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>LinkedIn</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={45} className="w-20" />
                      <span className="text-sm">45%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Site de Carreiras</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={30} className="w-20" />
                      <span className="text-sm">30%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Indicação</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={15} className="w-20" />
                      <span className="text-sm">15%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Outros</span>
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
                <CardTitle>Tempo por Etapa (dias)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Triagem</span>
                    <span className="font-medium">2 dias</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Teste Técnico</span>
                    <span className="font-medium">5 dias</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Entrevista RH</span>
                    <span className="font-medium">3 dias</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Entrevista Técnica</span>
                    <span className="font-medium">7 dias</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Aprovação Final</span>
                    <span className="font-medium">5 dias</span>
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

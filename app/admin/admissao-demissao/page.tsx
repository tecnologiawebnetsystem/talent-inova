"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  UserPlus,
  UserMinus,
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Calculator,
  Download,
  Upload,
  Users,
  Calendar,
  DollarSign,
  PenTool,
  Mail,
} from "lucide-react"

export default function AdmissaoDemissaoPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isAdmissaoOpen, setIsAdmissaoOpen] = useState(false)
  const [isDemissaoOpen, setIsDemissaoOpen] = useState(false)

  // Mock data para processos de admissão
  const processosAdmissao = [
    {
      id: 1,
      nome: "João Silva Santos",
      cargo: "Desenvolvedor Frontend",
      departamento: "Tecnologia",
      dataInicio: "2024-02-01",
      status: "Em Andamento",
      progresso: 75,
      etapaAtual: "Documentação",
      salario: "R$ 8.500,00",
      responsavel: "Ana Costa",
      documentos: {
        rg: true,
        cpf: true,
        ctps: true,
        compResidencia: false,
        exameMedico: false,
      },
    },
    {
      id: 2,
      nome: "Maria Oliveira",
      cargo: "Analista de Marketing",
      departamento: "Marketing",
      dataInicio: "2024-02-05",
      status: "Concluído",
      progresso: 100,
      etapaAtual: "Finalizado",
      salario: "R$ 6.800,00",
      responsavel: "Carlos Lima",
      documentos: {
        rg: true,
        cpf: true,
        ctps: true,
        compResidencia: true,
        exameMedico: true,
      },
    },
    {
      id: 3,
      nome: "Pedro Costa",
      cargo: "Assistente Administrativo",
      departamento: "Administrativo",
      dataInicio: "2024-02-10",
      status: "Pendente",
      progresso: 25,
      etapaAtual: "Documentos Iniciais",
      salario: "R$ 3.200,00",
      responsavel: "Lucia Santos",
      documentos: {
        rg: true,
        cpf: false,
        ctps: false,
        compResidencia: false,
        exameMedico: false,
      },
    },
  ]

  // Mock data para processos de demissão
  const processosDemissao = [
    {
      id: 1,
      nome: "Roberto Silva",
      cargo: "Analista de Vendas",
      departamento: "Comercial",
      dataAdmissao: "2022-03-15",
      dataDemissao: "2024-01-31",
      tipoDesligamento: "Pedido de Demissão",
      status: "Em Processamento",
      progresso: 60,
      verbas: {
        salario: "R$ 5.200,00",
        ferias: "R$ 1.733,33",
        decimoTerceiro: "R$ 433,33",
        aviso: "R$ 5.200,00",
        fgts: "R$ 2.080,00",
        multa: "R$ 2.080,00",
        total: "R$ 16.726,66",
      },
      checklist: {
        entrevista: true,
        equipamentos: false,
        acessos: false,
        documentos: false,
        homologacao: false,
      },
    },
    {
      id: 2,
      nome: "Ana Ferreira",
      cargo: "Coordenadora de RH",
      departamento: "Recursos Humanos",
      dataAdmissao: "2021-08-10",
      dataDemissao: "2024-02-15",
      tipoDesligamento: "Demissão sem Justa Causa",
      status: "Aguardando Homologação",
      progresso: 85,
      verbas: {
        salario: "R$ 7.800,00",
        ferias: "R$ 2.600,00",
        decimoTerceiro: "R$ 1.300,00",
        aviso: "R$ 7.800,00",
        fgts: "R$ 6.240,00",
        multa: "R$ 6.240,00",
        total: "R$ 31.980,00",
      },
      checklist: {
        entrevista: true,
        equipamentos: true,
        acessos: true,
        documentos: true,
        homologacao: false,
      },
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Concluído":
      case "Finalizado":
        return "bg-green-100 text-green-800"
      case "Em Andamento":
      case "Em Processamento":
        return "bg-blue-100 text-blue-800"
      case "Pendente":
        return "bg-yellow-100 text-yellow-800"
      case "Aguardando Homologação":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Concluído":
      case "Finalizado":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Em Andamento":
      case "Em Processamento":
        return <Clock className="h-4 w-4 text-blue-600" />
      case "Pendente":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "Aguardando Homologação":
        return <FileText className="h-4 w-4 text-orange-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admissão e Demissão Digital</h1>
          <p className="text-muted-foreground">Processos automatizados de onboarding e desligamento de funcionários</p>
        </div>
        <div className="flex gap-3">
          <Dialog open={isAdmissaoOpen} onOpenChange={setIsAdmissaoOpen}>
            <DialogTrigger asChild>
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <UserPlus className="h-4 w-4 mr-2" />
                Nova Admissão
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Nova Admissão</DialogTitle>
                <DialogDescription>Inicie o processo de admissão de um novo funcionário</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nome">Nome Completo</Label>
                    <Input id="nome" placeholder="Digite o nome completo" />
                  </div>
                  <div>
                    <Label htmlFor="cargo">Cargo</Label>
                    <Input id="cargo" placeholder="Digite o cargo" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="departamento">Departamento</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tecnologia">Tecnologia</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="vendas">Vendas</SelectItem>
                        <SelectItem value="rh">Recursos Humanos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dataInicio">Data de Início</Label>
                    <Input id="dataInicio" type="date" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="salario">Salário</Label>
                    <Input id="salario" placeholder="R$ 0,00" />
                  </div>
                  <div>
                    <Label htmlFor="responsavel">Responsável</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ana">Ana Costa</SelectItem>
                        <SelectItem value="carlos">Carlos Lima</SelectItem>
                        <SelectItem value="lucia">Lucia Santos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAdmissaoOpen(false)}>
                  Cancelar
                </Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700">Iniciar Processo</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isDemissaoOpen} onOpenChange={setIsDemissaoOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <UserMinus className="h-4 w-4 mr-2" />
                Nova Demissão
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Nova Demissão</DialogTitle>
                <DialogDescription>Inicie o processo de desligamento de um funcionário</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="funcionario">Funcionário</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o funcionário" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="joao">João Silva Santos</SelectItem>
                        <SelectItem value="maria">Maria Oliveira</SelectItem>
                        <SelectItem value="pedro">Pedro Costa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="tipoDesligamento">Tipo de Desligamento</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pedido">Pedido de Demissão</SelectItem>
                        <SelectItem value="sem-justa-causa">Demissão sem Justa Causa</SelectItem>
                        <SelectItem value="justa-causa">Demissão por Justa Causa</SelectItem>
                        <SelectItem value="acordo">Acordo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dataDemissao">Data de Demissão</Label>
                    <Input id="dataDemissao" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="ultimoDia">Último Dia de Trabalho</Label>
                    <Input id="ultimoDia" type="date" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="motivo">Motivo (Opcional)</Label>
                  <Textarea id="motivo" placeholder="Descreva o motivo do desligamento..." rows={3} />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDemissaoOpen(false)}>
                  Cancelar
                </Button>
                <Button className="bg-red-600 hover:bg-red-700">Iniciar Processo</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* KPIs Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admissões em Andamento</CardTitle>
            <UserPlus className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">3</div>
            <p className="text-xs text-muted-foreground">2 concluídas este mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Demissões em Processo</CardTitle>
            <UserMinus className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">2</div>
            <p className="text-xs text-muted-foreground">1 homologação pendente</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verbas Rescisórias</CardTitle>
            <DollarSign className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">R$ 48.7K</div>
            <p className="text-xs text-muted-foreground">Total a pagar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tempo Médio</CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">5.2</div>
            <p className="text-xs text-muted-foreground">dias por processo</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Principal */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="admissoes">Admissões</TabsTrigger>
          <TabsTrigger value="demissoes">Demissões</TabsTrigger>
          <TabsTrigger value="documentos">Documentos</TabsTrigger>
          <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
        </TabsList>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Processos Recentes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Processos Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      nome: "João Silva Santos",
                      tipo: "Admissão",
                      status: "Em Andamento",
                      data: "01/02/2024",
                      icon: UserPlus,
                      color: "text-emerald-600",
                    },
                    {
                      nome: "Roberto Silva",
                      tipo: "Demissão",
                      status: "Em Processamento",
                      data: "31/01/2024",
                      icon: UserMinus,
                      color: "text-red-600",
                    },
                    {
                      nome: "Maria Oliveira",
                      tipo: "Admissão",
                      status: "Concluído",
                      data: "05/02/2024",
                      icon: UserPlus,
                      color: "text-emerald-600",
                    },
                  ].map((processo, index) => {
                    const IconComponent = processo.icon
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-background rounded-full">
                            <IconComponent className={`h-4 w-4 ${processo.color}`} />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{processo.nome}</p>
                            <p className="text-xs text-muted-foreground">{processo.tipo}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(processo.status)}>{processo.status}</Badge>
                          <p className="text-xs text-muted-foreground mt-1">{processo.data}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Estatísticas Mensais */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Estatísticas do Mês
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <UserPlus className="h-5 w-5 text-emerald-600" />
                      <div>
                        <p className="font-medium text-sm">Admissões</p>
                        <p className="text-xs text-muted-foreground">Novos funcionários</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-emerald-600">8</div>
                      <div className="text-xs text-muted-foreground">+33% vs anterior</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <UserMinus className="h-5 w-5 text-red-600" />
                      <div>
                        <p className="font-medium text-sm">Demissões</p>
                        <p className="text-xs text-muted-foreground">Desligamentos</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-red-600">3</div>
                      <div className="text-xs text-muted-foreground">-25% vs anterior</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-sm">Turnover</p>
                        <p className="text-xs text-muted-foreground">Taxa mensal</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">2.1%</div>
                      <div className="text-xs text-muted-foreground">Dentro da meta</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Admissões Tab */}
        <TabsContent value="admissoes" className="space-y-6">
          <div className="space-y-4">
            {processosAdmissao.map((processo) => (
              <Card key={processo.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                        <UserPlus className="h-6 w-6 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{processo.nome}</h3>
                        <p className="text-muted-foreground">
                          {processo.cargo} • {processo.departamento}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusIcon(processo.status)}
                      <Badge className={getStatusColor(processo.status)}>{processo.status}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                    <div>
                      <span className="font-medium text-muted-foreground">Data de Início:</span>
                      <p className="mt-1">{new Date(processo.dataInicio).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Salário:</span>
                      <p className="mt-1 font-semibold">{processo.salario}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Responsável:</span>
                      <p className="mt-1">{processo.responsavel}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Etapa Atual:</span>
                      <p className="mt-1">{processo.etapaAtual}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Progresso do Processo</span>
                      <span>{processo.progresso}%</span>
                    </div>
                    <Progress value={processo.progresso} className="h-2" />
                  </div>

                  <div className="mt-4">
                    <span className="font-medium text-sm text-muted-foreground">Documentos:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {Object.entries(processo.documentos).map(([doc, status]) => (
                        <Badge
                          key={doc}
                          variant={status ? "default" : "secondary"}
                          className={status ? "bg-green-100 text-green-800" : ""}
                        >
                          {doc.toUpperCase()} {status ? "✓" : "⏳"}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 mt-4">
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      Documentos
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4 mr-2" />
                      Contatar
                    </Button>
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Gerenciar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Demissões Tab */}
        <TabsContent value="demissoes" className="space-y-6">
          <div className="space-y-4">
            {processosDemissao.map((processo) => (
              <Card key={processo.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                        <UserMinus className="h-6 w-6 text-red-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{processo.nome}</h3>
                        <p className="text-muted-foreground">
                          {processo.cargo} • {processo.departamento}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusIcon(processo.status)}
                      <Badge className={getStatusColor(processo.status)}>{processo.status}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                    <div>
                      <span className="font-medium text-muted-foreground">Admissão:</span>
                      <p className="mt-1">{new Date(processo.dataAdmissao).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Demissão:</span>
                      <p className="mt-1">{new Date(processo.dataDemissao).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Tipo:</span>
                      <p className="mt-1">{processo.tipoDesligamento}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Total Verbas:</span>
                      <p className="mt-1 font-semibold text-red-600">{processo.verbas.total}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span>Progresso do Processo</span>
                      <span>{processo.progresso}%</span>
                    </div>
                    <Progress value={processo.progresso} className="h-2" />
                  </div>

                  {/* Verbas Rescisórias */}
                  <div className="bg-red-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-sm mb-3">Verbas Rescisórias</h4>
                    <div className="grid grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="text-muted-foreground">Salário:</span>
                        <p className="font-medium">{processo.verbas.salario}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Férias:</span>
                        <p className="font-medium">{processo.verbas.ferias}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">13º:</span>
                        <p className="font-medium">{processo.verbas.decimoTerceiro}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Aviso:</span>
                        <p className="font-medium">{processo.verbas.aviso}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">FGTS:</span>
                        <p className="font-medium">{processo.verbas.fgts}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Multa:</span>
                        <p className="font-medium">{processo.verbas.multa}</p>
                      </div>
                    </div>
                  </div>

                  {/* Checklist */}
                  <div className="mb-4">
                    <span className="font-medium text-sm text-muted-foreground">Checklist:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {Object.entries(processo.checklist).map(([item, status]) => (
                        <Badge
                          key={item}
                          variant={status ? "default" : "secondary"}
                          className={status ? "bg-green-100 text-green-800" : ""}
                        >
                          {item} {status ? "✓" : "⏳"}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      <Calculator className="h-4 w-4 mr-2" />
                      TRCT
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Documentos
                    </Button>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700">
                      <PenTool className="h-4 w-4 mr-2" />
                      Homologar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Documentos Tab */}
        <TabsContent value="documentos" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Contratos de Trabalho
                </CardTitle>
                <CardDescription>Templates e contratos gerados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Templates:</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Gerados:</span>
                    <span className="font-semibold">47</span>
                  </div>
                </div>
                <Button className="w-full mt-4" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Gerenciar
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-emerald-600" />
                  TRCT Digital
                </CardTitle>
                <CardDescription>Termos de rescisão automáticos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Gerados:</span>
                    <span className="font-semibold">23</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Homologados:</span>
                    <span className="font-semibold">18</span>
                  </div>
                </div>
                <Button className="w-full mt-4" size="sm">
                  <Calculator className="w-4 h-4 mr-2" />
                  Gerar TRCT
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Upload className="h-5 w-5 text-purple-600" />
                  Documentos Pessoais
                </CardTitle>
                <CardDescription>RG, CPF, CTPS e outros</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Coletados:</span>
                    <span className="font-semibold">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Pendentes:</span>
                    <span className="font-semibold">8</span>
                  </div>
                </div>
                <Button className="w-full mt-4" size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Gerenciar
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Relatórios Tab */}
        <TabsContent value="relatorios" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Relatório de Turnover</CardTitle>
                <CardDescription>Análise de rotatividade mensal</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Relatório
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Custos de Admissão</CardTitle>
                <CardDescription>Análise de custos por processo</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Relatório
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Verbas Rescisórias</CardTitle>
                <CardDescription>Resumo de pagamentos por período</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Relatório
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

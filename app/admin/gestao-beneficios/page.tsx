"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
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
  Heart,
  Car,
  Utensils,
  Baby,
  Home,
  GraduationCap,
  Plus,
  Edit,
  Settings,
  Users,
  DollarSign,
  TrendingUp,
  Building,
  Download,
} from "lucide-react"

export default function GestaoBeneficiosPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedBenefit, setSelectedBenefit] = useState(null)

  // Mock data para benefícios
  const beneficios = [
    {
      id: 1,
      nome: "Vale Refeição",
      tipo: "Alimentação",
      icon: Utensils,
      valorMensal: 600.0,
      valorDiario: 25.0,
      ativo: true,
      funcionarios: 45,
      custoTotal: 27000.0,
      fornecedor: "Sodexo",
      descricao: "Auxílio para refeições durante o expediente",
      regras: "Válido apenas em estabelecimentos credenciados",
      elegibilidade: "Todos os funcionários CLT",
    },
    {
      id: 2,
      nome: "Vale Transporte",
      tipo: "Transporte",
      icon: Car,
      valorMensal: 180.0,
      valorDiario: 8.0,
      ativo: true,
      funcionarios: 38,
      custoTotal: 6840.0,
      fornecedor: "VR Benefícios",
      descricao: "Auxílio para deslocamento casa-trabalho",
      regras: "Desconto de 6% do salário base",
      elegibilidade: "Funcionários que utilizam transporte público",
    },
    {
      id: 3,
      nome: "Plano de Saúde",
      tipo: "Saúde",
      icon: Heart,
      valorMensal: 350.0,
      valorDiario: 0,
      ativo: true,
      funcionarios: 42,
      custoTotal: 14700.0,
      fornecedor: "Unimed",
      descricao: "Plano de saúde empresarial com cobertura nacional",
      regras: "Coparticipação de R$ 25 por consulta",
      elegibilidade: "Todos os funcionários + dependentes",
    },
    {
      id: 4,
      nome: "Auxílio Creche",
      tipo: "Família",
      icon: Baby,
      valorMensal: 400.0,
      valorDiario: 0,
      ativo: true,
      funcionarios: 8,
      custoTotal: 3200.0,
      fornecedor: "Reembolso Direto",
      descricao: "Auxílio para despesas com creche/berçário",
      regras: "Até 5 anos de idade, mediante comprovação",
      elegibilidade: "Funcionários com filhos até 5 anos",
    },
    {
      id: 5,
      nome: "Auxílio Home Office",
      tipo: "Trabalho",
      icon: Home,
      valorMensal: 200.0,
      valorDiario: 0,
      ativo: true,
      funcionarios: 25,
      custoTotal: 5000.0,
      fornecedor: "Reembolso Direto",
      descricao: "Auxílio para despesas de trabalho remoto",
      regras: "Para funcionários em regime híbrido/remoto",
      elegibilidade: "Funcionários em home office",
    },
    {
      id: 6,
      nome: "Auxílio Educação",
      tipo: "Educação",
      icon: GraduationCap,
      valorMensal: 800.0,
      valorDiario: 0,
      ativo: false,
      funcionarios: 0,
      custoTotal: 0,
      fornecedor: "A definir",
      descricao: "Auxílio para cursos de graduação e pós-graduação",
      regras: "Cursos relacionados à área de atuação",
      elegibilidade: "Funcionários com mais de 1 ano de empresa",
    },
  ]

  const fornecedores = [
    {
      id: 1,
      nome: "Sodexo",
      tipo: "Alimentação",
      beneficios: ["Vale Refeição", "Vale Alimentação"],
      contrato: "Ativo",
      vencimento: "2025-06-30",
      taxa: "3.5%",
    },
    {
      id: 2,
      nome: "VR Benefícios",
      tipo: "Transporte",
      beneficios: ["Vale Transporte"],
      contrato: "Ativo",
      vencimento: "2025-12-31",
      taxa: "2.8%",
    },
    {
      id: 3,
      nome: "Unimed",
      tipo: "Saúde",
      beneficios: ["Plano de Saúde"],
      contrato: "Ativo",
      vencimento: "2025-03-31",
      taxa: "0%",
    },
  ]

  const totalCustoMensal = beneficios.reduce((acc, b) => acc + b.custoTotal, 0)
  const totalFuncionarios = beneficios.reduce((acc, b) => acc + b.funcionarios, 0) / beneficios.length
  const beneficiosAtivos = beneficios.filter((b) => b.ativo).length

  const getBenefitIcon = (icon: any) => {
    const IconComponent = icon
    return <IconComponent className="h-5 w-5" />
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestão de Benefícios</h1>
          <p className="text-muted-foreground">Configure e monitore todos os benefícios corporativos</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="w-4 h-4 mr-2" />
              Novo Benefício
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Configurar Novo Benefício</DialogTitle>
              <DialogDescription>Adicione um novo benefício ao pacote corporativo</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nome">Nome do Benefício</Label>
                  <Input id="nome" placeholder="Ex: Vale Alimentação" />
                </div>
                <div>
                  <Label htmlFor="tipo">Categoria</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alimentacao">Alimentação</SelectItem>
                      <SelectItem value="transporte">Transporte</SelectItem>
                      <SelectItem value="saude">Saúde</SelectItem>
                      <SelectItem value="familia">Família</SelectItem>
                      <SelectItem value="educacao">Educação</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="valorMensal">Valor Mensal (R$)</Label>
                  <Input id="valorMensal" type="number" placeholder="0,00" />
                </div>
                <div>
                  <Label htmlFor="fornecedor">Fornecedor</Label>
                  <Input id="fornecedor" placeholder="Nome do fornecedor" />
                </div>
              </div>
              <div>
                <Label htmlFor="descricao">Descrição</Label>
                <Textarea id="descricao" placeholder="Descreva o benefício..." />
              </div>
              <div>
                <Label htmlFor="elegibilidade">Regras de Elegibilidade</Label>
                <Textarea id="elegibilidade" placeholder="Quem pode receber este benefício..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">Cancelar</Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700">Criar Benefício</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tabs Principal */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="beneficios">Benefícios</TabsTrigger>
          <TabsTrigger value="fornecedores">Fornecedores</TabsTrigger>
          <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
          <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          {/* KPIs */}
          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Custo Total Mensal</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-600">
                  R$ {totalCustoMensal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-muted-foreground">+8% em relação ao mês anterior</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Benefícios Ativos</CardTitle>
                <Settings className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{beneficiosAtivos}</div>
                <p className="text-xs text-muted-foreground">de {beneficios.length} configurados</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Funcionários Atendidos</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">45</div>
                <p className="text-xs text-muted-foreground">100% dos funcionários</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Custo por Funcionário</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  R$ {(totalCustoMensal / 45).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-muted-foreground">Média mensal</p>
              </CardContent>
            </Card>
          </div>

          {/* Gráfico de Distribuição de Custos */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Distribuição de Custos por Categoria</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["Alimentação", "Saúde", "Transporte", "Família", "Trabalho"].map((categoria, index) => {
                    const valores = [27000, 14700, 6840, 3200, 5000]
                    const cores = ["bg-blue-500", "bg-red-500", "bg-green-500", "bg-yellow-500", "bg-purple-500"]
                    const porcentagem = ((valores[index] / totalCustoMensal) * 100).toFixed(1)
                    return (
                      <div key={categoria} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${cores[index]}`} />
                          <span className="text-sm">{categoria}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-medium">
                            R$ {valores[index].toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                          </span>
                          <p className="text-xs text-muted-foreground">{porcentagem}%</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Benefícios Mais Utilizados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {beneficios
                    .filter((b) => b.ativo)
                    .sort((a, b) => b.funcionarios - a.funcionarios)
                    .slice(0, 5)
                    .map((beneficio) => (
                      <div key={beneficio.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                            {getBenefitIcon(beneficio.icon)}
                          </div>
                          <span className="text-sm font-medium">{beneficio.nome}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold">{beneficio.funcionarios}</span>
                          <p className="text-xs text-muted-foreground">funcionários</p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="beneficios" className="space-y-4">
          <div className="grid gap-4">
            {beneficios.map((beneficio) => (
              <Card key={beneficio.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                        {getBenefitIcon(beneficio.icon)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{beneficio.nome}</h3>
                        <p className="text-sm text-muted-foreground">{beneficio.tipo}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={beneficio.ativo ? "default" : "secondary"}>
                        {beneficio.ativo ? "Ativo" : "Inativo"}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Switch checked={beneficio.ativo} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Valor Mensal</p>
                      <p className="font-semibold">
                        R$ {beneficio.valorMensal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Funcionários</p>
                      <p className="font-semibold">{beneficio.funcionarios}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Custo Total</p>
                      <p className="font-semibold">
                        R$ {beneficio.custoTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Fornecedor</p>
                      <p className="font-semibold">{beneficio.fornecedor}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium">Descrição:</p>
                      <p className="text-sm text-muted-foreground">{beneficio.descricao}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Elegibilidade:</p>
                      <p className="text-sm text-muted-foreground">{beneficio.elegibilidade}</p>
                    </div>
                    {beneficio.regras && (
                      <div>
                        <p className="text-sm font-medium">Regras:</p>
                        <p className="text-sm text-muted-foreground">{beneficio.regras}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="fornecedores" className="space-y-4">
          <div className="grid gap-4">
            {fornecedores.map((fornecedor) => (
              <Card key={fornecedor.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <Building className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{fornecedor.nome}</h3>
                        <p className="text-sm text-muted-foreground">{fornecedor.tipo}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="default" className="bg-green-100 text-green-800">
                        {fornecedor.contrato}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Benefícios</p>
                      <p className="font-semibold">{fornecedor.beneficios.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Taxa</p>
                      <p className="font-semibold">{fornecedor.taxa}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Vencimento</p>
                      <p className="font-semibold">{new Date(fornecedor.vencimento).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        Em dia
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Benefícios Fornecidos:</p>
                    <div className="flex flex-wrap gap-2">
                      {fornecedor.beneficios.map((beneficio, index) => (
                        <Badge key={index} variant="outline">
                          {beneficio}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="relatorios" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Relatório de Custos</CardTitle>
                <CardDescription>Análise detalhada de custos por benefício</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Adesão por Benefício</CardTitle>
                <CardDescription>Taxa de utilização dos benefícios</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Excel
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Comparativo Anual</CardTitle>
                <CardDescription>Evolução dos custos ao longo do ano</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Gerar Gráfico
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="configuracoes" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Configurações Gerais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Aprovação Automática</Label>
                    <p className="text-sm text-muted-foreground">Aprovar automaticamente solicitações de benefícios</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notificações por Email</Label>
                    <p className="text-sm text-muted-foreground">Enviar notificações sobre benefícios</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div>
                  <Label>Limite de Solicitações por Mês</Label>
                  <Input type="number" defaultValue="3" className="mt-1" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Configurações de Integração</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>API Sodexo</Label>
                  <Input placeholder="Token de integração" className="mt-1" />
                </div>
                <div>
                  <Label>API VR Benefícios</Label>
                  <Input placeholder="Chave de acesso" className="mt-1" />
                </div>
                <div>
                  <Label>Webhook de Notificações</Label>
                  <Input placeholder="URL do webhook" className="mt-1" />
                </div>
                <Button className="w-full">Testar Integrações</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

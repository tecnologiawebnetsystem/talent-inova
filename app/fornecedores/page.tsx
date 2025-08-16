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
  Building2,
  Users,
  FileText,
  TrendingUp,
  Star,
  Clock,
  Award,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Plus,
  Filter,
  Download,
} from "lucide-react"

export default function FornecedoresPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isNovoFornecedorOpen, setIsNovoFornecedorOpen] = useState(false)
  const [isCotacaoOpen, setIsCotacaoOpen] = useState(false)

  // Mock data para fornecedores
  const fornecedores = [
    {
      id: 1,
      nome: "TechSolutions Ltda",
      cnpj: "12.345.678/0001-90",
      categoria: "Tecnologia",
      status: "Ativo",
      rating: 4.8,
      ultimaAvaliacao: "2024-11-15",
      valorContrato: "R$ 250.000,00",
      proximoVencimento: "2025-06-30",
      risco: "Baixo",
      documentosOk: true,
    },
    {
      id: 2,
      nome: "Materiais & Cia",
      cnpj: "98.765.432/0001-10",
      categoria: "Materiais",
      status: "Pendente",
      rating: 4.2,
      ultimaAvaliacao: "2024-10-20",
      valorContrato: "R$ 180.000,00",
      proximoVencimento: "2025-03-15",
      risco: "Médio",
      documentosOk: false,
    },
    {
      id: 3,
      nome: "ServiçosPro Express",
      cnpj: "11.222.333/0001-44",
      categoria: "Logística",
      status: "Ativo",
      rating: 4.9,
      ultimaAvaliacao: "2024-11-20",
      valorContrato: "R$ 320.000,00",
      proximoVencimento: "2025-12-31",
      risco: "Baixo",
      documentosOk: true,
    },
  ]

  const cotacoes = [
    {
      id: 1,
      titulo: "Equipamentos de TI - Q4 2024",
      categoria: "Tecnologia",
      status: "Aberta",
      prazo: "2024-12-15",
      participantes: 8,
      valorEstimado: "R$ 150.000,00",
    },
    {
      id: 2,
      titulo: "Materiais de Escritório",
      categoria: "Materiais",
      status: "Em Análise",
      prazo: "2024-11-30",
      participantes: 12,
      valorEstimado: "R$ 45.000,00",
    },
    {
      id: 3,
      titulo: "Serviços de Limpeza",
      categoria: "Serviços",
      status: "Finalizada",
      prazo: "2024-11-20",
      participantes: 6,
      valorEstimado: "R$ 80.000,00",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-800"
      case "Pendente":
        return "bg-yellow-100 text-yellow-800"
      case "Inativo":
        return "bg-red-100 text-red-800"
      case "Aberta":
        return "bg-blue-100 text-blue-800"
      case "Em Análise":
        return "bg-orange-100 text-orange-800"
      case "Finalizada":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRiscoColor = (risco: string) => {
    switch (risco) {
      case "Baixo":
        return "text-green-600"
      case "Médio":
        return "text-yellow-600"
      case "Alto":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Portal de Fornecedores</h1>
          <p className="text-gray-600 mt-1">Gerencie fornecedores, cotações e contratos B2B</p>
        </div>

        <div className="flex gap-2">
          <Dialog open={isCotacaoOpen} onOpenChange={setIsCotacaoOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <FileText className="h-4 w-4 mr-2" />
                Nova Cotação
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Nova Cotação</DialogTitle>
                <DialogDescription>Crie uma nova cotação para seus fornecedores</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="titulo">Título da Cotação</Label>
                    <Input id="titulo" placeholder="Ex: Equipamentos de TI..." />
                  </div>
                  <div>
                    <Label htmlFor="categoria">Categoria</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tecnologia">Tecnologia</SelectItem>
                        <SelectItem value="materiais">Materiais</SelectItem>
                        <SelectItem value="servicos">Serviços</SelectItem>
                        <SelectItem value="logistica">Logística</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="prazo">Prazo para Propostas</Label>
                    <Input type="date" id="prazo" />
                  </div>
                  <div>
                    <Label htmlFor="valorEstimado">Valor Estimado</Label>
                    <Input id="valorEstimado" placeholder="R$ 0,00" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="descricao">Descrição</Label>
                  <Textarea id="descricao" placeholder="Descreva os itens/serviços..." rows={3} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCotacaoOpen(false)}>
                  Cancelar
                </Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700">Publicar Cotação</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isNovoFornecedorOpen} onOpenChange={setIsNovoFornecedorOpen}>
            <DialogTrigger asChild>
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Plus className="h-4 w-4 mr-2" />
                Novo Fornecedor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Cadastrar Novo Fornecedor</DialogTitle>
                <DialogDescription>Adicione um novo fornecedor ao sistema</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nomeEmpresa">Nome da Empresa</Label>
                    <Input id="nomeEmpresa" placeholder="Ex: TechSolutions Ltda" />
                  </div>
                  <div>
                    <Label htmlFor="cnpj">CNPJ</Label>
                    <Input id="cnpj" placeholder="00.000.000/0000-00" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="categoria">Categoria</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tecnologia">Tecnologia</SelectItem>
                        <SelectItem value="materiais">Materiais</SelectItem>
                        <SelectItem value="servicos">Serviços</SelectItem>
                        <SelectItem value="logistica">Logística</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="contato">Contato Principal</Label>
                    <Input id="contato" placeholder="Nome do responsável" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input type="email" id="email" placeholder="contato@empresa.com" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsNovoFornecedorOpen(false)}>
                  Cancelar
                </Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700">Cadastrar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="fornecedores">Fornecedores</TabsTrigger>
          <TabsTrigger value="cotacoes">Cotações</TabsTrigger>
          <TabsTrigger value="contratos">Contratos</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Fornecedores Ativos</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <p className="text-xs text-muted-foreground">+12% vs mês anterior</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cotações Abertas</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">R$ 2.4M em negociação</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Economia Gerada</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">R$ 180K</div>
                <p className="text-xs text-muted-foreground">Este trimestre</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rating Médio</CardTitle>
                <Star className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.6</div>
                <p className="text-xs text-muted-foreground">Satisfação geral</p>
              </CardContent>
            </Card>
          </div>

          {/* Alertas e Pendências */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  Alertas e Pendências
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <div>
                    <p className="font-semibold text-sm">3 contratos vencem em 30 dias</p>
                    <p className="text-xs text-gray-600">Revisar renovações</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                  <XCircle className="h-5 w-5 text-red-600" />
                  <div>
                    <p className="font-semibold text-sm">2 fornecedores com documentos vencidos</p>
                    <p className="text-xs text-gray-600">Solicitar atualização</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-semibold text-sm">5 cotações aguardando análise</p>
                    <p className="text-xs text-gray-600">Revisar propostas</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-emerald-600" />
                  Top Fornecedores
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {fornecedores.slice(0, 3).map((fornecedor, index) => (
                  <div key={fornecedor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                        <span className="text-sm font-bold text-emerald-600">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{fornecedor.nome}</p>
                        <p className="text-xs text-gray-600">{fornecedor.categoria}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-semibold">{fornecedor.rating}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="fornecedores" className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Input placeholder="Buscar fornecedores..." className="max-w-sm" />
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
            {fornecedores.map((fornecedor) => (
              <Card key={fornecedor.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                        <Building2 className="h-6 w-6 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{fornecedor.nome}</h3>
                        <p className="text-gray-600">
                          {fornecedor.cnpj} • {fornecedor.categoria}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(fornecedor.status)}>{fornecedor.status}</Badge>
                      {fornecedor.documentosOk ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-500">Rating:</span>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="font-semibold">{fornecedor.rating}</span>
                      </div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-500">Valor Contrato:</span>
                      <p className="font-semibold mt-1">{fornecedor.valorContrato}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-500">Vencimento:</span>
                      <p className="mt-1">{new Date(fornecedor.proximoVencimento).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-500">Risco:</span>
                      <p className={`font-semibold mt-1 ${getRiscoColor(fornecedor.risco)}`}>{fornecedor.risco}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-500">Última Avaliação:</span>
                      <p className="mt-1">{new Date(fornecedor.ultimaAvaliacao).toLocaleDateString("pt-BR")}</p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 mt-4">
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      Documentos
                    </Button>
                    <Button variant="outline" size="sm">
                      <Star className="h-4 w-4 mr-2" />
                      Avaliar
                    </Button>
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      Ver Detalhes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cotacoes" className="space-y-6">
          <div className="space-y-4">
            {cotacoes.map((cotacao) => (
              <Card key={cotacao.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{cotacao.titulo}</h3>
                      <p className="text-gray-600">
                        {cotacao.categoria} • {cotacao.valorEstimado}
                      </p>
                    </div>
                    <Badge className={getStatusColor(cotacao.status)}>{cotacao.status}</Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                    <div>
                      <span className="font-medium text-gray-500">Prazo:</span>
                      <p className="mt-1">{new Date(cotacao.prazo).toLocaleDateString("pt-BR")}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-500">Participantes:</span>
                      <p className="mt-1">{cotacao.participantes} fornecedores</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-500">Valor Estimado:</span>
                      <p className="font-semibold mt-1">{cotacao.valorEstimado}</p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      <Users className="h-4 w-4 mr-2" />
                      Participantes
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Propostas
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

        <TabsContent value="contratos" className="space-y-6">
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Gestão de Contratos</h3>
            <p className="text-gray-600 mb-6">Visualize e gerencie todos os contratos com fornecedores</p>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4 mr-2" />
              Novo Contrato
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance por Categoria</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Tecnologia</span>
                      <span>4.8/5.0</span>
                    </div>
                    <Progress value={96} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Logística</span>
                      <span>4.6/5.0</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Materiais</span>
                      <span>4.2/5.0</span>
                    </div>
                    <Progress value={84} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Economia por Trimestre</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Q4 2024</span>
                    <span className="font-bold text-green-600">R$ 180.000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Q3 2024</span>
                    <span className="font-bold">R$ 145.000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Q2 2024</span>
                    <span className="font-bold">R$ 120.000</span>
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

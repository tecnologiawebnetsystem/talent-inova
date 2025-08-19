"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  Star,
  Download,
  Settings,
  Zap,
  Shield,
  TrendingUp,
  Users,
  CreditCard,
  FileText,
  BarChart3,
  Globe,
  CheckCircle,
  AlertCircle,
  Building2,
  ShoppingCart,
  Truck,
  MessageSquare,
  Calculator,
  Landmark,
  Store,
  Workflow,
  Bot,
  Activity,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function IntegracoesEstrategicasPage() {
  const [activeTab, setActiveTab] = useState("hub")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("todos")

  const categorias = [
    { id: "todos", nome: "Todos", count: 89, icon: Globe },
    { id: "open-banking", nome: "Open Banking", count: 12, icon: Landmark },
    { id: "ecommerce", nome: "E-commerce", count: 15, icon: ShoppingCart },
    { id: "marketplaces", nome: "Marketplaces", count: 8, icon: Store },
    { id: "contabilidade", nome: "Contabilidade", count: 10, icon: Calculator },
    { id: "governo", nome: "Governo", count: 7, icon: Building2 },
    { id: "pagamentos", nome: "Pagamentos", count: 14, icon: CreditCard },
    { id: "crm", nome: "CRM Externos", count: 9, icon: Users },
    { id: "comunicacao", nome: "Comunicação", count: 11, icon: MessageSquare },
    { id: "logistica", nome: "Logística", count: 6, icon: Truck },
    { id: "automacao", nome: "Automação", count: 8, icon: Workflow },
  ]

  const integracoesEstrategicas = [
    // Open Banking
    {
      id: "open-banking-bb",
      nome: "Banco do Brasil Open Banking",
      categoria: "open-banking",
      descricao: "Integração completa com APIs do BB para movimentações, saldos e PIX",
      preco: "R$ 199/mês",
      rating: 4.9,
      downloads: "3.2k",
      status: "ativo",
      icon: Landmark,
      tags: ["PIX", "Saldos", "Extrato", "TED"],
      features: [
        "Consulta de saldos em tempo real",
        "Histórico de transações",
        "PIX automático",
        "Conciliação bancária",
      ],
      provider: "Banco do Brasil",
      certification: "Certificado BACEN",
    },
    {
      id: "open-banking-itau",
      nome: "Itaú Open Banking",
      categoria: "open-banking",
      descricao: "APIs do Itaú para automação financeira completa",
      preco: "R$ 179/mês",
      rating: 4.8,
      downloads: "2.8k",
      status: "disponivel",
      icon: Landmark,
      tags: ["PIX", "Cartões", "Investimentos"],
      features: ["Gestão de contas", "Cartões corporativos", "Investimentos", "Empréstimos"],
      provider: "Itaú Unibanco",
      certification: "Certificado BACEN",
    },
    // E-commerce
    {
      id: "shopify-integration",
      nome: "Shopify Plus Integration",
      categoria: "ecommerce",
      descricao: "Sincronização completa com Shopify: produtos, pedidos, estoque",
      preco: "R$ 149/mês",
      rating: 4.7,
      downloads: "5.1k",
      status: "ativo",
      icon: ShoppingCart,
      tags: ["Produtos", "Pedidos", "Estoque", "Clientes"],
      features: ["Sync bidirecional", "Gestão de estoque", "Pedidos automáticos", "Relatórios unificados"],
      provider: "Shopify Inc.",
      certification: "Shopify Partner",
    },
    {
      id: "woocommerce-sync",
      nome: "WooCommerce Sync Pro",
      categoria: "ecommerce",
      descricao: "Integração avançada com WooCommerce e WordPress",
      preco: "R$ 89/mês",
      rating: 4.6,
      downloads: "7.3k",
      status: "disponivel",
      icon: ShoppingCart,
      tags: ["WordPress", "Produtos", "Pedidos"],
      features: ["Sync automático", "Webhooks", "Relatórios", "Multi-loja"],
      provider: "Automattic",
      certification: "WordPress VIP",
    },
    // Marketplaces
    {
      id: "mercadolivre-api",
      nome: "Mercado Livre API",
      categoria: "marketplaces",
      descricao: "Gestão completa de vendas no Mercado Livre",
      preco: "R$ 129/mês",
      rating: 4.8,
      downloads: "12.5k",
      status: "ativo",
      icon: Store,
      tags: ["Anúncios", "Vendas", "Estoque", "Frete"],
      features: ["Gestão de anúncios", "Controle de estoque", "Cálculo de frete", "Perguntas automáticas"],
      provider: "MercadoLibre",
      certification: "Partner Oficial",
    },
    {
      id: "amazon-seller",
      nome: "Amazon Seller Central",
      categoria: "marketplaces",
      descricao: "Integração com Amazon para vendedores brasileiros",
      preco: "R$ 199/mês",
      rating: 4.5,
      downloads: "4.2k",
      status: "configurando",
      icon: Store,
      tags: ["FBA", "Vendas", "Relatórios"],
      features: ["Gestão FBA", "Relatórios de vendas", "Inventário", "Advertising"],
      provider: "Amazon",
      certification: "Amazon Partner",
    },
    // Contabilidade
    {
      id: "dominio-sistemas",
      nome: "Domínio Sistemas",
      categoria: "contabilidade",
      descricao: "Integração com o sistema contábil mais usado no Brasil",
      preco: "R$ 299/mês",
      rating: 4.9,
      downloads: "8.7k",
      status: "ativo",
      icon: Calculator,
      tags: ["SPED", "DRE", "Balancete", "Impostos"],
      features: ["SPED automático", "DRE em tempo real", "Balancetes", "Cálculo de impostos"],
      provider: "Domínio Sistemas",
      certification: "Certificado CFC",
    },
    {
      id: "alterdata-software",
      nome: "Alterdata Software",
      categoria: "contabilidade",
      descricao: "Sincronização com Alterdata para escritórios contábeis",
      preco: "R$ 249/mês",
      rating: 4.7,
      downloads: "6.1k",
      status: "disponivel",
      icon: Calculator,
      tags: ["Folha", "Contábil", "Fiscal"],
      features: ["Folha de pagamento", "Escrituração", "Obrigações fiscais", "Relatórios"],
      provider: "Alterdata",
      certification: "Partner Oficial",
    },
    // Governo
    {
      id: "esocial-integration",
      nome: "eSocial Automático",
      categoria: "governo",
      descricao: "Envio automático de eventos para o eSocial",
      preco: "R$ 399/mês",
      rating: 4.8,
      downloads: "15.3k",
      status: "ativo",
      icon: Building2,
      tags: ["eSocial", "Eventos", "RH", "Compliance"],
      features: ["Eventos automáticos", "Validação prévia", "Monitoramento", "Relatórios de compliance"],
      provider: "Governo Federal",
      certification: "Certificado RFB",
    },
    {
      id: "nfe-automatica",
      nome: "NFe Automática",
      categoria: "governo",
      descricao: "Emissão automática de Notas Fiscais Eletrônicas",
      preco: "R$ 159/mês",
      rating: 4.9,
      downloads: "22.1k",
      status: "ativo",
      icon: FileText,
      tags: ["NFe", "NFCe", "DANFE", "SEFAZ"],
      features: ["Emissão automática", "Validação SEFAZ", "DANFE", "Cancelamento"],
      provider: "SEFAZ",
      certification: "Homologado SEFAZ",
    },
    // Pagamentos
    {
      id: "stripe-advanced",
      nome: "Stripe Advanced",
      categoria: "pagamentos",
      descricao: "Processamento de pagamentos internacional",
      preco: "2.9% + R$ 0,39",
      rating: 4.9,
      downloads: "18.7k",
      status: "ativo",
      icon: CreditCard,
      tags: ["Cartões", "PIX", "Boleto", "Internacional"],
      features: ["Pagamentos globais", "Antifraude", "Subscriptions", "Marketplace"],
      provider: "Stripe Inc.",
      certification: "PCI DSS Level 1",
    },
    // CRM Externos
    {
      id: "salesforce-enterprise",
      nome: "Salesforce Enterprise",
      categoria: "crm",
      descricao: "Integração completa com Salesforce CRM",
      preco: "R$ 449/mês",
      rating: 4.6,
      downloads: "3.8k",
      status: "disponivel",
      icon: Users,
      tags: ["Leads", "Oportunidades", "Contas", "Relatórios"],
      features: ["Sync bidirecional", "Workflows", "Relatórios", "Einstein AI"],
      provider: "Salesforce",
      certification: "Salesforce Partner",
    },
    // Comunicação
    {
      id: "whatsapp-business-api",
      nome: "WhatsApp Business API",
      categoria: "comunicacao",
      descricao: "Atendimento automatizado via WhatsApp",
      preco: "R$ 0,05/msg",
      rating: 4.8,
      downloads: "25.6k",
      status: "ativo",
      icon: MessageSquare,
      tags: ["Chatbot", "Atendimento", "Automação", "Templates"],
      features: ["Chatbot inteligente", "Templates aprovados", "Métricas", "Integração CRM"],
      provider: "Meta",
      certification: "Meta Partner",
    },
    // Automação
    {
      id: "zapier-premium",
      nome: "Zapier Premium",
      categoria: "automacao",
      descricao: "Automação entre 5000+ aplicações",
      preco: "R$ 89/mês",
      rating: 4.7,
      downloads: "11.2k",
      status: "ativo",
      icon: Workflow,
      tags: ["Automação", "Workflows", "Triggers", "Actions"],
      features: ["5000+ apps", "Multi-step Zaps", "Webhooks", "Filters"],
      provider: "Zapier Inc.",
      certification: "Enterprise Ready",
    },
  ]

  const estatisticasHub = [
    { label: "Integrações Ativas", valor: "47", mudanca: "+12 este mês", icon: CheckCircle, cor: "text-emerald-600" },
    { label: "Transações/Dia", valor: "15.2k", mudanca: "+23% vs mês anterior", icon: Activity, cor: "text-blue-600" },
    { label: "Uptime Médio", valor: "99.8%", mudanca: "SLA mantido", icon: Zap, cor: "text-green-600" },
    {
      label: "Economia/Mês",
      valor: "R$ 28.5k",
      mudanca: "vs processos manuais",
      icon: TrendingUp,
      cor: "text-purple-600",
    },
  ]

  const integracoesAtivas = integracoesEstrategicas.filter((i) => i.status === "ativo")
  const integracoesDisponiveis = integracoesEstrategicas.filter((i) => i.status === "disponivel")
  const integracoesConfigurando = integracoesEstrategicas.filter((i) => i.status === "configurando")

  const filteredIntegrations = integracoesEstrategicas.filter((integracao) => {
    const matchesSearch =
      integracao.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      integracao.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      integracao.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "todos" || integracao.categoria === selectedCategory

    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ativo":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "configurando":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "disponivel":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "ativo":
        return "Ativo"
      case "configurando":
        return "Configurando"
      case "disponivel":
        return "Disponível"
      default:
        return "Desconhecido"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Hub de Integrações Estratégicas</h1>
            <p className="text-muted-foreground">
              Conecte seu ERP com Open Banking, e-commerce, marketplaces, contabilidade, governo e muito mais
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Bot className="h-4 w-4 mr-2" />
              IA Assistant
            </Button>
            <Button>
              <Settings className="h-4 w-4 mr-2" />
              Configurar Hub
            </Button>
          </div>
        </div>

        {/* Estatísticas do Hub */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {estatisticasHub.map((stat, idx) => {
            const IconComponent = stat.icon
            return (
              <Card key={idx}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.valor}</p>
                      <p className={`text-sm font-medium ${stat.cor}`}>{stat.mudanca}</p>
                    </div>
                    <IconComponent className={`h-8 w-8 ${stat.cor}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="hub" className="gap-2">
              <Globe className="h-4 w-4" />
              Hub Principal
            </TabsTrigger>
            <TabsTrigger value="ativas" className="gap-2">
              <CheckCircle className="h-4 w-4" />
              Ativas ({integracoesAtivas.length})
            </TabsTrigger>
            <TabsTrigger value="marketplace" className="gap-2">
              <Store className="h-4 w-4" />
              Marketplace
            </TabsTrigger>
            <TabsTrigger value="automacao" className="gap-2">
              <Workflow className="h-4 w-4" />
              Automação
            </TabsTrigger>
            <TabsTrigger value="monitoramento" className="gap-2">
              <Activity className="h-4 w-4" />
              Monitoramento
            </TabsTrigger>
          </TabsList>

          <TabsContent value="hub" className="space-y-6">
            {/* Busca e Filtros */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Buscar integrações estratégicas..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto">
                    {categorias.slice(0, 6).map((categoria) => {
                      const IconComponent = categoria.icon
                      return (
                        <Button
                          key={categoria.id}
                          variant={selectedCategory === categoria.id ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedCategory(categoria.id)}
                          className="whitespace-nowrap gap-2"
                        >
                          <IconComponent className="h-4 w-4" />
                          {categoria.nome} ({categoria.count})
                        </Button>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Grid de Integrações */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIntegrations.map((integracao) => {
                const IconComponent = integracao.icon
                return (
                  <Card key={integracao.id} className="hover:shadow-lg transition-all duration-200 group">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-muted group-hover:bg-primary/10 transition-colors">
                            <IconComponent className="h-6 w-6 text-muted-foreground group-hover:text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{integracao.nome}</CardTitle>
                            <p className="text-sm text-muted-foreground">{integracao.provider}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(integracao.status)}>{getStatusText(integracao.status)}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground line-clamp-2">{integracao.descricao}</p>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>{integracao.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Download className="h-4 w-4" />
                          <span>{integracao.downloads}</span>
                        </div>
                        {integracao.certification && (
                          <div className="flex items-center gap-1">
                            <Shield className="h-4 w-4 text-green-600" />
                            <span className="text-xs text-green-600">Certificado</span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {integracao.tags.slice(0, 3).map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-medium">Principais recursos:</h4>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {integracao.features.slice(0, 2).map((feature, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <CheckCircle className="h-3 w-3 text-green-600" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="font-semibold text-primary">{integracao.preco}</span>
                        <Button
                          size="sm"
                          className={
                            integracao.status === "ativo" ? "bg-muted-foreground hover:bg-muted-foreground/80" : ""
                          }
                        >
                          {integracao.status === "ativo" ? (
                            <>
                              <Settings className="h-4 w-4 mr-2" />
                              Configurar
                            </>
                          ) : (
                            <>
                              <Download className="h-4 w-4 mr-2" />
                              Instalar
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="ativas" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {integracoesAtivas.map((integracao) => {
                const IconComponent = integracao.icon
                return (
                  <Card key={integracao.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <IconComponent className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{integracao.nome}</CardTitle>
                            <p className="text-sm text-muted-foreground">
                              Última sincronização: há {Math.floor(Math.random() * 10) + 1} minutos
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-sm text-green-600 font-medium">Online</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Transações hoje:</span>
                          <p className="font-medium">{Math.floor(Math.random() * 500) + 100}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Uptime:</span>
                          <p className="font-medium text-green-600">99.{Math.floor(Math.random() * 9) + 1}%</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Última atualização:</span>
                          <p className="font-medium">Agora</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Status:</span>
                          <p className="font-medium text-green-600">Saudável</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Performance</span>
                          <span>{Math.floor(Math.random() * 20) + 80}%</span>
                        </div>
                        <Progress value={Math.floor(Math.random() * 20) + 80} className="h-2" />
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Settings className="h-4 w-4 mr-2" />
                          Configurar
                        </Button>
                        <Button size="sm" variant="outline">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Métricas
                        </Button>
                        <Button size="sm" variant="outline">
                          <Activity className="h-4 w-4 mr-2" />
                          Logs
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="marketplace" className="space-y-6">
            {/* Categorias em destaque */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categorias.slice(1).map((categoria) => {
                const IconComponent = categoria.icon
                return (
                  <Card key={categoria.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-medium text-sm">{categoria.nome}</h3>
                      <p className="text-xs text-muted-foreground">{categoria.count} integrações</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Integrações em destaque */}
            <Card>
              <CardHeader>
                <CardTitle>Integrações em Destaque</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {integracoesEstrategicas
                    .filter((i) => i.rating >= 4.8)
                    .slice(0, 6)
                    .map((integracao) => {
                      const IconComponent = integracao.icon
                      return (
                        <div key={integracao.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                              <IconComponent className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium text-sm">{integracao.nome}</h4>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                <span className="text-xs">{integracao.rating}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground mb-3">{integracao.descricao}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-primary">{integracao.preco}</span>
                            <Button size="sm">
                              <Download className="h-3 w-3 mr-1" />
                              Instalar
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="automacao" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Workflow className="h-5 w-5" />
                  Automações Ativas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      nome: "Sync Pedidos E-commerce → ERP",
                      origem: "Shopify",
                      destino: "ERP ServiçosPro",
                      trigger: "Novo pedido",
                      execucoes: "1.2k hoje",
                      status: "ativo",
                    },
                    {
                      nome: "Conciliação Bancária Automática",
                      origem: "Open Banking BB",
                      destino: "Módulo Financeiro",
                      trigger: "Nova transação",
                      execucoes: "856 hoje",
                      status: "ativo",
                    },
                    {
                      nome: "NFe Automática Vendas",
                      origem: "Módulo Vendas",
                      destino: "SEFAZ",
                      trigger: "Venda confirmada",
                      execucoes: "342 hoje",
                      status: "ativo",
                    },
                    {
                      nome: "Atualização Estoque Marketplaces",
                      origem: "Controle Estoque",
                      destino: "Mercado Livre + Amazon",
                      trigger: "Mudança estoque",
                      execucoes: "2.1k hoje",
                      status: "ativo",
                    },
                  ].map((automacao, idx) => (
                    <div key={idx} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{automacao.nome}</h4>
                        <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Origem:</span>
                          <p className="font-medium">{automacao.origem}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Destino:</span>
                          <p className="font-medium">{automacao.destino}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Trigger:</span>
                          <p className="font-medium">{automacao.trigger}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Execuções:</span>
                          <p className="font-medium">{automacao.execucoes}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline">
                          <Settings className="h-4 w-4 mr-2" />
                          Configurar
                        </Button>
                        <Button size="sm" variant="outline">
                          <Activity className="h-4 w-4 mr-2" />
                          Logs
                        </Button>
                        <Button size="sm" variant="outline">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Métricas
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Criar Nova Automação</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                    <Workflow className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <h4 className="font-medium mb-1">Workflow Personalizado</h4>
                    <p className="text-sm text-muted-foreground">Crie automações customizadas</p>
                  </div>
                  <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                    <Bot className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <h4 className="font-medium mb-1">IA Assistant</h4>
                    <p className="text-sm text-muted-foreground">Deixe a IA criar para você</p>
                  </div>
                  <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                    <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <h4 className="font-medium mb-1">Templates</h4>
                    <p className="text-sm text-muted-foreground">Use templates prontos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoramento" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Integrações Online", valor: "45/47", cor: "text-green-600", icon: CheckCircle },
                { label: "Transações/Min", valor: "127", cor: "text-blue-600", icon: Activity },
                { label: "Latência Média", valor: "89ms", cor: "text-purple-600", icon: Zap },
                { label: "Taxa de Erro", valor: "0.02%", cor: "text-orange-600", icon: AlertCircle },
              ].map((metric, idx) => {
                const IconComponent = metric.icon
                return (
                  <Card key={idx}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{metric.label}</p>
                          <p className="text-2xl font-bold">{metric.valor}</p>
                        </div>
                        <IconComponent className={`h-8 w-8 ${metric.cor}`} />
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Status das Integrações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {integracoesAtivas.slice(0, 8).map((integracao, idx) => {
                    const IconComponent = integracao.icon
                    const uptime = Math.floor(Math.random() * 5) + 95
                    const latency = Math.floor(Math.random() * 100) + 50
                    return (
                      <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <IconComponent className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium">{integracao.nome}</h4>
                            <p className="text-sm text-muted-foreground">{integracao.provider}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                          <div className="text-center">
                            <p className="font-medium text-green-600">{uptime}%</p>
                            <p className="text-xs text-muted-foreground">Uptime</p>
                          </div>
                          <div className="text-center">
                            <p className="font-medium">{latency}ms</p>
                            <p className="text-xs text-muted-foreground">Latência</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-green-600 font-medium">Online</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

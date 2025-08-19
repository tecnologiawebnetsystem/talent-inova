"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import DashboardLayout from "@/components/dashboard-layout"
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
  Mail,
  FileText,
  BarChart3,
  Smartphone,
  Globe,
  Database,
  Cloud,
  CheckCircle,
  AlertCircle,
  Clock,
  Filter,
} from "lucide-react"

const integracoes = [
  {
    id: 1,
    nome: "WhatsApp Business API",
    categoria: "Comunicação",
    descricao: "Integração completa com WhatsApp para atendimento ao cliente",
    preco: "R$ 49/mês",
    rating: 4.8,
    downloads: "12.5k",
    status: "ativo",
    icon: Smartphone,
    tags: ["Popular", "Comunicação", "Atendimento"],
  },
  {
    id: 2,
    nome: "Stripe Payments",
    categoria: "Pagamentos",
    descricao: "Processamento de pagamentos online seguro e confiável",
    preco: "Gratuito",
    rating: 4.9,
    downloads: "25.3k",
    status: "disponivel",
    icon: CreditCard,
    tags: ["Pagamentos", "E-commerce", "Financeiro"],
  },
  {
    id: 3,
    nome: "Google Workspace",
    categoria: "Produtividade",
    descricao: "Sincronização com Gmail, Calendar e Drive",
    preco: "R$ 29/mês",
    rating: 4.7,
    downloads: "18.7k",
    status: "ativo",
    icon: Mail,
    tags: ["Produtividade", "Email", "Calendário"],
  },
  {
    id: 4,
    nome: "Salesforce CRM",
    categoria: "CRM",
    descricao: "Integração completa com o CRM líder mundial",
    preco: "R$ 99/mês",
    rating: 4.6,
    downloads: "8.9k",
    status: "disponivel",
    icon: Users,
    tags: ["CRM", "Vendas", "Enterprise"],
  },
  {
    id: 5,
    nome: "QuickBooks Online",
    categoria: "Contabilidade",
    descricao: "Sincronização automática de dados contábeis",
    preco: "R$ 39/mês",
    rating: 4.5,
    downloads: "15.2k",
    status: "configurando",
    icon: BarChart3,
    tags: ["Contabilidade", "Financeiro", "Relatórios"],
  },
  {
    id: 6,
    nome: "Slack Workspace",
    categoria: "Comunicação",
    descricao: "Notificações e colaboração em tempo real",
    preco: "Gratuito",
    rating: 4.4,
    downloads: "22.1k",
    status: "disponivel",
    icon: Zap,
    tags: ["Comunicação", "Colaboração", "Notificações"],
  },
]

const categorias = [
  { nome: "Todos", count: 156, icon: Globe },
  { nome: "Comunicação", count: 24, icon: Smartphone },
  { nome: "Pagamentos", count: 18, icon: CreditCard },
  { nome: "CRM", count: 15, icon: Users },
  { nome: "Contabilidade", count: 12, icon: BarChart3 },
  { nome: "Produtividade", count: 32, icon: FileText },
  { nome: "E-commerce", count: 21, icon: TrendingUp },
  { nome: "Segurança", count: 9, icon: Shield },
  { nome: "Analytics", count: 14, icon: Database },
  { nome: "Cloud Storage", count: 11, icon: Cloud },
]

function getStatusColor(status: string) {
  switch (status) {
    case "ativo":
      return "bg-accent/20 text-accent border-accent/30"
    case "configurando":
      return "bg-chart-4/20 text-chart-4 border-chart-4/30"
    case "disponivel":
      return "bg-primary/20 text-primary border-primary/30"
    default:
      return "bg-muted text-muted-foreground border-border"
  }
}

function getStatusText(status: string) {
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

export default function IntegracoesPage() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Marketplace de Integrações</h1>
            <p className="text-gray-600 mt-2">Conecte seu ERP com centenas de aplicações e serviços</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
            <Button className="gap-2 bg-accent hover:bg-accent/90">
              <Settings className="h-4 w-4" />
              Gerenciar Integrações
            </Button>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Integrações Ativas", valor: "23", mudanca: "+3 este mês", icon: CheckCircle, cor: "text-accent" },
            { label: "Total Disponível", valor: "156", mudanca: "+12 novas", icon: Globe, cor: "text-primary" },
            { label: "Em Configuração", valor: "2", mudanca: "Pendentes", icon: Clock, cor: "text-chart-4" },
            {
              label: "Com Problemas",
              valor: "1",
              mudanca: "Requer atenção",
              icon: AlertCircle,
              cor: "text-destructive",
            },
          ].map((stat, index) => (
            <Card key={index} className="border-0 shadow-sm bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground mt-1">{stat.valor}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.mudanca}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-muted/50 ${stat.cor}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Busca e Filtros */}
        <Card className="border-0 shadow-sm bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar integrações..."
                  className="pl-10 border-border focus:border-accent focus:ring-accent"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categorias.slice(0, 6).map((categoria, index) => (
                  <Button
                    key={index}
                    variant={index === 0 ? "default" : "outline"}
                    size="sm"
                    className={`whitespace-nowrap gap-2 ${index === 0 ? "bg-accent hover:bg-accent/90" : ""}`}
                  >
                    <categoria.icon className="h-4 w-4" />
                    {categoria.nome} ({categoria.count})
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conteúdo Principal */}
        <Tabs defaultValue="marketplace" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3">
            <TabsTrigger value="marketplace" className="gap-2">
              <Globe className="h-4 w-4" />
              Marketplace
            </TabsTrigger>
            <TabsTrigger value="ativas" className="gap-2">
              <CheckCircle className="h-4 w-4" />
              Ativas (23)
            </TabsTrigger>
            <TabsTrigger value="configuracao" className="gap-2">
              <Settings className="h-4 w-4" />
              Configuração
            </TabsTrigger>
          </TabsList>

          <TabsContent value="marketplace" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integracoes.map((integracao) => (
                <Card
                  key={integracao.id}
                  className="border-0 shadow-sm bg-white/80 backdrop-blur-sm hover:shadow-md transition-all duration-200 group"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-muted group-hover:bg-accent/10 transition-colors">
                          <integracao.icon className="h-6 w-6 text-muted-foreground group-hover:text-accent" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{integracao.nome}</CardTitle>
                          <CardDescription className="text-sm">{integracao.categoria}</CardDescription>
                        </div>
                      </div>
                      <Badge className={getStatusColor(integracao.status)}>{getStatusText(integracao.status)}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">{integracao.descricao}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
                        <span>{integracao.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        <span>{integracao.downloads}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {integracao.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <span className="font-semibold text-accent">{integracao.preco}</span>
                      <Button
                        size="sm"
                        className={`gap-2 ${
                          integracao.status === "ativo"
                            ? "bg-muted-foreground hover:bg-muted-foreground/90"
                            : "bg-accent hover:bg-accent/90"
                        }`}
                      >
                        {integracao.status === "ativo" ? (
                          <>
                            <Settings className="h-4 w-4" />
                            Configurar
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4" />
                            Instalar
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ativas" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {integracoes
                .filter((i) => i.status === "ativo")
                .map((integracao) => (
                  <Card key={integracao.id} className="border-0 shadow-sm bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-accent/10">
                            <integracao.icon className="h-6 w-6 text-accent" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{integracao.nome}</CardTitle>
                            <CardDescription>Última sincronização: há 2 minutos</CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                          <span className="text-sm text-accent font-medium">Online</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Dados sincronizados:</span>
                          <p className="font-medium">1.2k registros</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Última atualização:</span>
                          <p className="font-medium">Agora</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                          <Settings className="h-4 w-4" />
                          Configurar
                        </Button>
                        <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                          <BarChart3 className="h-4 w-4" />
                          Logs
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="configuracao" className="space-y-6">
            <Card className="border-0 shadow-sm bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configurações Globais
                </CardTitle>
                <CardDescription>Gerencie as configurações gerais das integrações</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Sincronização</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Sincronização automática</span>
                        <Button size="sm" variant="outline">
                          Ativado
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Intervalo de sincronização</span>
                        <Button size="sm" variant="outline">
                          5 minutos
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Retry automático</span>
                        <Button size="sm" variant="outline">
                          3 tentativas
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold">Segurança</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Criptografia de dados</span>
                        <Button size="sm" variant="outline">
                          AES-256
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Logs de auditoria</span>
                        <Button size="sm" variant="outline">
                          Ativado
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Timeout de conexão</span>
                        <Button size="sm" variant="outline">
                          30s
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

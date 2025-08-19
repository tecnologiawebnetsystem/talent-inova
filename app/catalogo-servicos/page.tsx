"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Filter,
  Star,
  Clock,
  Users,
  ArrowRight,
  Zap,
  Shield,
  BarChart3,
  Smartphone,
  Brain,
  Globe,
} from "lucide-react"

const serviceCategories = [
  {
    id: "gestao",
    name: "Gestão Empresarial",
    icon: BarChart3,
    color: "bg-blue-500",
    services: [
      {
        id: "dashboard-executivo",
        name: "Dashboard Executivo",
        description: "Visão estratégica completa da empresa",
        price: "Incluído",
        rating: 4.9,
        duration: "24/7",
        users: "Executivos",
      },
      {
        id: "relatorios",
        name: "Relatórios Avançados",
        description: "Relatórios personalizáveis e automáticos",
        price: "Incluído",
        rating: 4.8,
        duration: "Instantâneo",
        users: "Todos",
      },
      {
        id: "analytics",
        name: "Analytics Empresarial",
        description: "Análise de dados e métricas de negócio",
        price: "Incluído",
        rating: 4.9,
        duration: "Tempo real",
        users: "Gestores",
      },
    ],
  },
  {
    id: "rh",
    name: "Recursos Humanos",
    icon: Users,
    color: "bg-green-500",
    services: [
      {
        id: "folha-pagamento",
        name: "Folha de Pagamento",
        description: "Processamento completo da folha",
        price: "Incluído",
        rating: 5.0,
        duration: "Mensal",
        users: "RH",
      },
      {
        id: "recrutamento",
        name: "Recrutamento Digital",
        description: "Processo seletivo com IA",
        price: "Premium",
        rating: 4.8,
        duration: "2-4 semanas",
        users: "RH",
      },
      {
        id: "treinamentos",
        name: "Treinamentos",
        description: "Plataforma de capacitação",
        price: "Incluído",
        rating: 4.7,
        duration: "Flexível",
        users: "Todos",
      },
    ],
  },
  {
    id: "ia",
    name: "IA & Analytics",
    icon: Brain,
    color: "bg-purple-500",
    services: [
      {
        id: "ia-preditiva",
        name: "IA Preditiva",
        description: "Previsões empresariais com ML",
        price: "Premium",
        rating: 4.9,
        duration: "Tempo real",
        users: "Executivos",
      },
      {
        id: "assistente-ia",
        name: "Assistente IA",
        description: "Chatbot inteligente 24/7",
        price: "Incluído",
        rating: 4.8,
        duration: "24/7",
        users: "Todos",
      },
      {
        id: "business-intelligence",
        name: "Business Intelligence",
        description: "Data warehouse e análises",
        price: "Premium",
        rating: 4.9,
        duration: "Tempo real",
        users: "Gestores",
      },
    ],
  },
  {
    id: "digital",
    name: "Experiência Digital",
    icon: Smartphone,
    color: "bg-orange-500",
    services: [
      {
        id: "mobile-app",
        name: "App Mobile",
        description: "PWA com funcionalidades offline",
        price: "Incluído",
        rating: 4.8,
        duration: "24/7",
        users: "Todos",
      },
      {
        id: "ux-revolucionaria",
        name: "UX com AR/VR",
        description: "Interface futurística",
        price: "Premium",
        rating: 4.7,
        duration: "Sempre ativo",
        users: "Todos",
      },
      {
        id: "assinatura-digital",
        name: "Assinatura Digital",
        description: "Certificação ICP-Brasil",
        price: "Incluído",
        rating: 4.9,
        duration: "Instantâneo",
        users: "Todos",
      },
    ],
  },
  {
    id: "seguranca",
    name: "Segurança Avançada",
    icon: Shield,
    color: "bg-red-500",
    services: [
      {
        id: "zero-trust",
        name: "Zero Trust Security",
        description: "Arquitetura de segurança moderna",
        price: "Premium",
        rating: 5.0,
        duration: "24/7",
        users: "Admins",
      },
      {
        id: "blockchain-audit",
        name: "Auditoria Blockchain",
        description: "Trilha imutável de transações",
        price: "Premium",
        rating: 4.9,
        duration: "Contínuo",
        users: "Auditores",
      },
      {
        id: "soc",
        name: "SOC 24/7",
        description: "Monitoramento de segurança",
        price: "Premium",
        rating: 4.8,
        duration: "24/7",
        users: "TI",
      },
    ],
  },
  {
    id: "integracoes",
    name: "Integrações",
    icon: Globe,
    color: "bg-teal-500",
    services: [
      {
        id: "open-banking",
        name: "Open Banking",
        description: "Integração bancária automática",
        price: "Premium",
        rating: 4.8,
        duration: "Tempo real",
        users: "Financeiro",
      },
      {
        id: "ecommerce",
        name: "E-commerce",
        description: "Shopify, WooCommerce, Magento",
        price: "Incluído",
        rating: 4.7,
        duration: "Sincronização",
        users: "Vendas",
      },
      {
        id: "governo",
        name: "Órgãos Governamentais",
        description: "eSocial, SPED, NFe",
        price: "Incluído",
        rating: 4.9,
        duration: "Automático",
        users: "Contábil",
      },
    ],
  },
]

export default function CatalogoServicos() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("todos")
  const [selectedService, setSelectedService] = useState(null)

  const filteredServices = serviceCategories
    .flatMap((category) =>
      category.services.map((service) => ({ ...service, category: category.name, categoryId: category.id })),
    )
    .filter((service) => {
      const matchesSearch =
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "todos" || service.categoryId === selectedCategory
      return matchesSearch && matchesCategory
    })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-3xl font-bold">Catálogo de Serviços</h1>
            <p className="text-muted-foreground">Explore todos os serviços disponíveis na plataforma ServiçosPro</p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar serviços..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
          </div>
        </div>

        {/* Service Categories Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="todos">Todos</TabsTrigger>
            {serviceCategories.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                {category.name.split(" ")[0]}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="todos" className="space-y-6">
            {/* Service Categories Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceCategories.map((category) => {
                const IconComponent = category.icon
                return (
                  <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${category.color} text-white`}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{category.name}</CardTitle>
                          <CardDescription>{category.services.length} serviços</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {category.services.slice(0, 2).map((service) => (
                          <div key={service.id} className="flex items-center justify-between text-sm">
                            <span>{service.name}</span>
                            <Badge variant={service.price === "Premium" ? "default" : "secondary"}>
                              {service.price}
                            </Badge>
                          </div>
                        ))}
                        {category.services.length > 2 && (
                          <div className="text-sm text-muted-foreground">
                            +{category.services.length - 2} mais serviços
                          </div>
                        )}
                      </div>
                      <Button className="w-full mt-4 bg-transparent" variant="outline">
                        Ver Todos os Serviços
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Featured Services */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Serviços em Destaque</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.slice(0, 6).map((service) => (
                  <Card key={service.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{service.name}</CardTitle>
                          <CardDescription>{service.description}</CardDescription>
                        </div>
                        <Badge variant={service.price === "Premium" ? "default" : "secondary"}>{service.price}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{service.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{service.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>{service.users}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button className="flex-1">Solicitar Serviço</Button>
                          <Button variant="outline" size="sm">
                            Detalhes
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Individual Category Tabs */}
          {serviceCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-lg ${category.color} text-white`}>
                  <category.icon className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{category.name}</h2>
                  <p className="text-muted-foreground">{category.services.length} serviços disponíveis</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service) => (
                  <Card key={service.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{service.name}</CardTitle>
                          <CardDescription>{service.description}</CardDescription>
                        </div>
                        <Badge variant={service.price === "Premium" ? "default" : "secondary"}>{service.price}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{service.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{service.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>{service.users}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button className="flex-1">Solicitar Serviço</Button>
                          <Button variant="outline" size="sm">
                            Detalhes
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-2xl font-bold">18</div>
                  <div className="text-sm text-muted-foreground">Serviços Ativos</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-500" />
                <div>
                  <div className="text-2xl font-bold">1,247</div>
                  <div className="text-sm text-muted-foreground">Usuários Ativos</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <div>
                  <div className="text-2xl font-bold">4.8</div>
                  <div className="text-sm text-muted-foreground">Avaliação Média</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-purple-500" />
                <div>
                  <div className="text-2xl font-bold">99.9%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

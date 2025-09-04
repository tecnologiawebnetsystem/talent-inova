"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Search,
  BookOpen,
  Star,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Clock,
  User,
  Tag,
  Filter,
  Plus,
  Bot,
  FileText,
  Video,
  Share,
  Bookmark,
  TrendingUp,
  HelpCircle,
  AlertCircle,
  CheckCircle,
  Zap,
  Send,
} from "lucide-react"

export default function BaseConhecimentoPage() {
  const [activeTab, setActiveTab] = useState("artigos")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("todos")
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null)

  const categorias = [
    { id: "todos", name: "Todos", count: 156, icon: BookOpen },
    { id: "sistema", name: "Sistema ERP", count: 45, icon: FileText },
    { id: "rh", name: "Recursos Humanos", count: 32, icon: User },
    { id: "financeiro", name: "Financeiro", count: 28, icon: TrendingUp },
    { id: "ti", name: "Tecnologia", count: 24, icon: Zap },
    { id: "procedimentos", name: "Procedimentos", count: 18, icon: CheckCircle },
    { id: "politicas", name: "Políticas", count: 9, icon: AlertCircle },
  ]

  const artigos = [
    {
      id: "1",
      title: "Como registrar ponto eletrônico",
      content: "Guia completo para utilização do sistema de ponto eletrônico...",
      category: "sistema",
      author: "Carlos Silva",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      createdAt: "2024-01-15",
      updatedAt: "2024-01-20",
      views: 1234,
      likes: 89,
      dislikes: 3,
      rating: 4.8,
      tags: ["ponto", "sistema", "tutorial"],
      difficulty: "Fácil",
      readTime: "3 min",
      isPopular: true,
      isFavorite: false,
      attachments: [
        { name: "manual-ponto.pdf", size: "2.3 MB", type: "pdf" },
        { name: "video-tutorial.mp4", size: "15.7 MB", type: "video" },
      ],
    },
    {
      id: "2",
      title: "Política de Home Office",
      content: "Diretrizes e procedimentos para trabalho remoto na empresa...",
      category: "politicas",
      author: "Ana Santos",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      createdAt: "2024-01-10",
      updatedAt: "2024-01-18",
      views: 892,
      likes: 67,
      dislikes: 5,
      rating: 4.5,
      tags: ["home office", "política", "trabalho remoto"],
      difficulty: "Médio",
      readTime: "5 min",
      isPopular: true,
      isFavorite: true,
      attachments: [{ name: "politica-home-office.pdf", size: "1.8 MB", type: "pdf" }],
    },
    {
      id: "3",
      title: "Solicitação de Férias no Sistema",
      content: "Passo a passo para solicitar férias através do portal do funcionário...",
      category: "rh",
      author: "Maria Costa",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      createdAt: "2024-01-08",
      updatedAt: "2024-01-15",
      views: 756,
      likes: 54,
      dislikes: 2,
      rating: 4.7,
      tags: ["férias", "rh", "solicitação"],
      difficulty: "Fácil",
      readTime: "2 min",
      isPopular: false,
      isFavorite: false,
      attachments: [],
    },
    {
      id: "4",
      title: "Configuração de VPN Corporativa",
      content: "Como configurar e utilizar a VPN para acesso remoto aos sistemas...",
      category: "ti",
      author: "Roberto Lima",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      createdAt: "2024-01-05",
      updatedAt: "2024-01-12",
      views: 445,
      likes: 32,
      dislikes: 1,
      rating: 4.6,
      tags: ["vpn", "segurança", "acesso remoto"],
      difficulty: "Avançado",
      readTime: "8 min",
      isPopular: false,
      isFavorite: false,
      attachments: [
        { name: "configuracao-vpn.pdf", size: "3.2 MB", type: "pdf" },
        { name: "certificados.zip", size: "1.1 MB", type: "zip" },
      ],
    },
    {
      id: "5",
      title: "Relatórios Financeiros - Dashboard",
      content: "Como gerar e interpretar relatórios financeiros no sistema...",
      category: "financeiro",
      author: "Pedro Oliveira",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      createdAt: "2024-01-03",
      updatedAt: "2024-01-10",
      views: 623,
      likes: 41,
      dislikes: 4,
      rating: 4.3,
      tags: ["relatórios", "financeiro", "dashboard"],
      difficulty: "Médio",
      readTime: "6 min",
      isPopular: false,
      isFavorite: true,
      attachments: [{ name: "exemplos-relatorios.xlsx", size: "4.5 MB", type: "excel" }],
    },
  ]

  const faqItems = [
    {
      id: "1",
      question: "Como alterar minha senha no sistema?",
      answer: "Acesse Configurações > Segurança > Alterar Senha. Digite sua senha atual e a nova senha duas vezes.",
      category: "sistema",
      views: 2341,
      isHelpful: true,
    },
    {
      id: "2",
      question: "Posso trabalhar de casa todos os dias?",
      answer:
        "Depende da sua função e aprovação do gestor. Consulte a política de home office na base de conhecimento.",
      category: "politicas",
      views: 1876,
      isHelpful: true,
    },
    {
      id: "3",
      question: "Como solicitar reembolso de despesas?",
      answer: "Use o módulo de Solicitações > Reembolsos. Anexe os comprovantes e aguarde aprovação do gestor.",
      category: "financeiro",
      views: 1234,
      isHelpful: false,
    },
    {
      id: "4",
      question: "O sistema está lento, o que fazer?",
      answer: "Limpe o cache do navegador, feche abas desnecessárias ou entre em contato com o suporte técnico.",
      category: "ti",
      views: 987,
      isHelpful: true,
    },
  ]

  const tutoriaisVideo = [
    {
      id: "1",
      title: "Introdução ao Sistema ERP",
      description: "Visão geral das principais funcionalidades",
      duration: "12:34",
      views: 3456,
      thumbnail: "/video-thumbnail-erp-system.png",
      category: "sistema",
      author: "Equipe TI",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      title: "Gestão de Documentos Pessoais",
      description: "Como organizar e enviar seus documentos",
      duration: "8:45",
      views: 2134,
      thumbnail: "/documents-management-tutorial.png",
      category: "rh",
      author: "Ana Santos",
      createdAt: "2024-01-12",
    },
    {
      id: "3",
      title: "Relatórios Avançados",
      description: "Criando relatórios personalizados",
      duration: "15:22",
      views: 1876,
      thumbnail: "/advanced-reports-dashboard.png",
      category: "financeiro",
      author: "Pedro Oliveira",
      createdAt: "2024-01-08",
    },
  ]

  const filteredArtigos = artigos.filter((artigo) => {
    const matchesSearch =
      artigo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artigo.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artigo.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "todos" || artigo.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const filteredFAQ = faqItems.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "todos" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Fácil":
        return "bg-green-100 text-green-800"
      case "Médio":
        return "bg-yellow-100 text-yellow-800"
      case "Avançado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryIcon = (categoryId: string) => {
    const categoria = categorias.find((cat) => cat.id === categoryId)
    return categoria ? categoria.icon : BookOpen
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold">Base de Conhecimento</h1>
            <p className="text-muted-foreground">
              Encontre respostas, tutoriais e documentação para usar melhor nossos sistemas
            </p>
          </div>

          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Bot className="h-4 w-4 mr-2" />
                  Assistente IA
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-blue-600" />
                    Assistente Inteligente
                  </DialogTitle>
                  <DialogDescription>
                    Faça perguntas e receba respostas instantâneas baseadas na nossa base de conhecimento
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="h-64 border rounded-lg p-4 bg-muted/30">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">
                          Olá! Sou seu assistente virtual. Como posso ajudá-lo hoje? Posso responder perguntas sobre:
                        </p>
                        <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                          <li>• Sistema ERP e suas funcionalidades</li>
                          <li>• Políticas e procedimentos da empresa</li>
                          <li>• Processos de RH e benefícios</li>
                          <li>• Suporte técnico e configurações</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Input placeholder="Digite sua pergunta..." className="flex-1" />
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4 mr-2" />
              Novo Artigo
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-xs text-muted-foreground">Artigos</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">89</p>
                  <p className="text-xs text-muted-foreground">FAQs</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Video className="h-4 w-4 text-purple-600" />
                <div>
                  <p className="text-2xl font-bold">23</p>
                  <p className="text-xs text-muted-foreground">Vídeos</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-orange-600" />
                <div>
                  <p className="text-2xl font-bold">12.5k</p>
                  <p className="text-xs text-muted-foreground">Visualizações</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 flex-1 min-w-64">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar artigos, FAQs, tutoriais..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-0 bg-transparent focus-visible:ring-0"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categorias.map((categoria) => (
                    <SelectItem key={categoria.id} value={categoria.id}>
                      <div className="flex items-center gap-2">
                        <categoria.icon className="h-4 w-4" />
                        {categoria.name} ({categoria.count})
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="artigos">Artigos</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
            <TabsTrigger value="videos">Vídeos</TabsTrigger>
            <TabsTrigger value="categorias">Categorias</TabsTrigger>
          </TabsList>

          <TabsContent value="artigos" className="space-y-6">
            <div className="grid gap-6">
              {filteredArtigos.map((artigo) => {
                const CategoryIcon = getCategoryIcon(artigo.category)
                return (
                  <Card key={artigo.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <CategoryIcon className="h-5 w-5 text-blue-600" />
                            <h3 className="text-lg font-semibold">{artigo.title}</h3>
                          </div>
                          {artigo.isPopular && <Badge className="bg-orange-100 text-orange-800">Popular</Badge>}
                          {artigo.isFavorite && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getDifficultyColor(artigo.difficulty)}>{artigo.difficulty}</Badge>
                          <Button variant="ghost" size="sm">
                            <Bookmark className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-4 line-clamp-2">{artigo.content}</p>

                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={artigo.authorAvatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">
                              {artigo.author
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-muted-foreground">{artigo.author}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{artigo.readTime}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Eye className="h-3 w-3" />
                          <span>{artigo.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="h-3 w-3 text-green-600" />
                          <span className="text-sm">{artigo.likes}</span>
                          <ThumbsDown className="h-3 w-3 text-red-600 ml-2" />
                          <span className="text-sm">{artigo.dislikes}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {artigo.tags.map((tag, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              <Tag className="h-2 w-2 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          {artigo.attachments.length > 0 && (
                            <Badge variant="outline" className="text-xs">
                              <FileText className="h-2 w-2 mr-1" />
                              {artigo.attachments.length} anexo(s)
                            </Badge>
                          )}
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            <Eye className="h-3 w-3 mr-1" />
                            Ler Artigo
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="faq" className="space-y-6">
            <div className="space-y-4">
              {filteredFAQ.map((item) => {
                const CategoryIcon = getCategoryIcon(item.category)
                return (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full">
                          <HelpCircle className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <CategoryIcon className="h-4 w-4 text-muted-foreground" />
                            <h3 className="font-medium">{item.question}</h3>
                          </div>
                          <p className="text-muted-foreground mb-3">{item.answer}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Eye className="h-3 w-3" />
                                <span>{item.views.toLocaleString()} visualizações</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-muted-foreground">Foi útil?</span>
                              <Button size="sm" variant="ghost" className="h-6 px-2">
                                <ThumbsUp className="h-3 w-3 text-green-600" />
                              </Button>
                              <Button size="sm" variant="ghost" className="h-6 px-2">
                                <ThumbsDown className="h-3 w-3 text-red-600" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="videos" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutoriaisVideo.map((video) => {
                const CategoryIcon = getCategoryIcon(video.category)
                return (
                  <Card key={video.id} className="hover:shadow-md transition-shadow">
                    <div className="relative">
                      <img
                        src={video.thumbnail || "/placeholder.svg"}
                        alt={video.title}
                        className="w-full h-32 object-cover rounded-t-lg"
                      />
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {video.duration}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Button size="sm" className="bg-white/90 hover:bg-white text-black">
                          <Video className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CategoryIcon className="h-4 w-4 text-blue-600" />
                        <h3 className="font-medium line-clamp-1">{video.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{video.description}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{video.author}</span>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{video.views.toLocaleString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="categorias" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categorias.slice(1).map((categoria) => (
                <Card key={categoria.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
                        <categoria.icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{categoria.name}</h3>
                        <p className="text-sm text-muted-foreground">{categoria.count} artigos</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      Explorar Categoria
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

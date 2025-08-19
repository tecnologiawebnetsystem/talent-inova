"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
  Star,
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  Flag,
  Search,
  TrendingUp,
  Award,
  BarChart3,
  Eye,
  Reply,
  Plus,
  AlertTriangle,
} from "lucide-react"

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedRating, setSelectedRating] = useState(0)
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false)
  const [filterRating, setFilterRating] = useState("all")
  const [sortBy, setSortBy] = useState("recent")

  // Mock data for reviews
  const reviewStats = {
    totalReviews: 2847,
    averageRating: 4.6,
    ratingDistribution: [
      { stars: 5, count: 1523, percentage: 53.5 },
      { stars: 4, count: 892, percentage: 31.3 },
      { stars: 3, count: 284, percentage: 10.0 },
      { stars: 2, count: 98, percentage: 3.4 },
      { stars: 1, count: 50, percentage: 1.8 },
    ],
    monthlyTrend: [
      { month: "Jan", reviews: 234, rating: 4.5 },
      { month: "Feb", reviews: 267, rating: 4.6 },
      { month: "Mar", reviews: 298, rating: 4.7 },
      { month: "Apr", reviews: 312, rating: 4.6 },
      { month: "May", reviews: 289, rating: 4.5 },
      { month: "Jun", reviews: 334, rating: 4.6 },
    ],
  }

  const services = [
    {
      id: "1",
      name: "Dashboard Executivo",
      category: "Gestão Empresarial",
      rating: 4.9,
      reviewCount: 156,
      recentReviews: 23,
      sentiment: "positive",
    },
    {
      id: "2",
      name: "IA Preditiva",
      category: "IA & Analytics",
      rating: 4.8,
      reviewCount: 89,
      recentReviews: 12,
      sentiment: "positive",
    },
    {
      id: "3",
      name: "Folha de Pagamento",
      category: "RH",
      rating: 5.0,
      reviewCount: 234,
      recentReviews: 34,
      sentiment: "positive",
    },
    {
      id: "4",
      name: "Zero Trust Security",
      category: "Segurança",
      rating: 4.2,
      reviewCount: 67,
      recentReviews: 8,
      sentiment: "mixed",
    },
  ]

  const reviews = [
    {
      id: "1",
      service: "Dashboard Executivo",
      customer: "Ana Silva",
      customerRole: "CEO",
      rating: 5,
      title: "Excelente ferramenta para tomada de decisões",
      comment:
        "O dashboard executivo revolucionou nossa gestão. As métricas são claras e os insights são valiosos para decisões estratégicas.",
      date: "2024-01-15",
      helpful: 12,
      verified: true,
      response: {
        author: "Equipe ServiçosPro",
        message:
          "Obrigado pelo feedback! Ficamos felizes em saber que o dashboard está ajudando em suas decisões estratégicas.",
        date: "2024-01-16",
      },
    },
    {
      id: "2",
      service: "IA Preditiva",
      customer: "Carlos Santos",
      customerRole: "CTO",
      rating: 5,
      title: "IA impressionante e precisa",
      comment:
        "As previsões da IA têm sido surpreendentemente precisas. Conseguimos antecipar tendências e tomar decisões proativas.",
      date: "2024-01-14",
      helpful: 8,
      verified: true,
    },
    {
      id: "3",
      service: "Folha de Pagamento",
      customer: "Maria Costa",
      customerRole: "Gerente RH",
      rating: 5,
      title: "Automatização perfeita",
      comment: "Economizamos horas de trabalho manual. O sistema é intuitivo e nunca tivemos problemas com cálculos.",
      date: "2024-01-13",
      helpful: 15,
      verified: true,
    },
    {
      id: "4",
      service: "Zero Trust Security",
      customer: "João Oliveira",
      customerRole: "CISO",
      rating: 4,
      title: "Boa segurança, mas pode melhorar UX",
      comment: "A segurança é excelente, mas a interface poderia ser mais intuitiva para usuários menos técnicos.",
      date: "2024-01-12",
      helpful: 6,
      verified: true,
      response: {
        author: "Equipe Segurança",
        message: "Obrigado pelo feedback! Estamos trabalhando em melhorias na interface para torná-la mais amigável.",
        date: "2024-01-13",
      },
    },
  ]

  const renderStars = (rating: number, interactive = false, onRate?: (rating: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
            } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
            onClick={() => interactive && onRate && onRate(star)}
          />
        ))}
      </div>
    )
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-600"
      case "mixed":
        return "text-yellow-600"
      case "negative":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return <Badge className="bg-green-100 text-green-800">Positivo</Badge>
      case "mixed":
        return <Badge className="bg-yellow-100 text-yellow-800">Misto</Badge>
      case "negative":
        return <Badge className="bg-red-100 text-red-800">Negativo</Badge>
      default:
        return <Badge variant="outline">Neutro</Badge>
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Sistema de Avaliações</h1>
            <p className="text-muted-foreground">Gerencie feedback, avaliações e satisfação dos clientes</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Avaliação
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Adicionar Nova Avaliação</DialogTitle>
                  <DialogDescription>Avalie um serviço e compartilhe sua experiência</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Serviço</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um serviço" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service.id} value={service.id}>
                            {service.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Avaliação</label>
                    <div className="mt-2">{renderStars(selectedRating, true, setSelectedRating)}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Título</label>
                    <Input placeholder="Resuma sua experiência..." />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Comentário</label>
                    <Textarea placeholder="Descreva sua experiência em detalhes..." rows={4} />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsReviewDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button>Publicar Avaliação</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <MessageCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total de Avaliações</p>
                  <p className="text-2xl font-bold">{reviewStats.totalReviews.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Star className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avaliação Média</p>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-bold">{reviewStats.averageRating}</p>
                    {renderStars(Math.round(reviewStats.averageRating))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Satisfação</p>
                  <p className="text-2xl font-bold">84.8%</p>
                  <p className="text-xs text-green-600">+2.3% vs mês anterior</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Award className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">NPS Score</p>
                  <p className="text-2xl font-bold">72</p>
                  <p className="text-xs text-purple-600">Promotores</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="reviews">Avaliações</TabsTrigger>
            <TabsTrigger value="services">Por Serviço</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="moderation">Moderação</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Rating Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Distribuição de Avaliações
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {reviewStats.ratingDistribution.map((rating) => (
                      <div key={rating.stars} className="flex items-center gap-3">
                        <div className="flex items-center gap-1 w-12">
                          <span className="text-sm font-medium">{rating.stars}</span>
                          <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                        </div>
                        <div className="flex-1">
                          <Progress value={rating.percentage} className="h-2" />
                        </div>
                        <div className="text-sm text-muted-foreground w-16 text-right">{rating.count}</div>
                        <div className="text-sm text-muted-foreground w-12 text-right">{rating.percentage}%</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Reviews */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Avaliações Recentes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reviews.slice(0, 3).map((review) => (
                      <div key={review.id} className="border-b pb-4 last:border-b-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="text-xs">
                                {review.customer
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{review.customer}</p>
                              <p className="text-xs text-muted-foreground">{review.customerRole}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {renderStars(review.rating)}
                            {review.verified && (
                              <Badge variant="outline" className="ml-2 text-xs">
                                Verificado
                              </Badge>
                            )}
                          </div>
                        </div>
                        <p className="text-sm font-medium mb-1">{review.title}</p>
                        <p className="text-sm text-muted-foreground line-clamp-2">{review.comment}</p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-xs text-muted-foreground">{review.service}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(review.date).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Services by Rating */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Serviços Mais Bem Avaliados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {services.map((service) => (
                    <Card key={service.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <h4 className="font-medium text-sm">{service.name}</h4>
                          <p className="text-xs text-muted-foreground">{service.category}</p>
                          <div className="flex items-center gap-2">
                            {renderStars(Math.round(service.rating))}
                            <span className="text-sm font-bold">{service.rating}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{service.reviewCount} avaliações</span>
                            {getSentimentBadge(service.sentiment)}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            {/* Filters */}
            <div className="flex items-center gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar avaliações..." className="pl-10" />
              </div>
              <Select value={filterRating} onValueChange={setFilterRating}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as estrelas</SelectItem>
                  <SelectItem value="5">5 estrelas</SelectItem>
                  <SelectItem value="4">4 estrelas</SelectItem>
                  <SelectItem value="3">3 estrelas</SelectItem>
                  <SelectItem value="2">2 estrelas</SelectItem>
                  <SelectItem value="1">1 estrela</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Mais recentes</SelectItem>
                  <SelectItem value="helpful">Mais úteis</SelectItem>
                  <SelectItem value="rating-high">Maior avaliação</SelectItem>
                  <SelectItem value="rating-low">Menor avaliação</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <Card key={review.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Review Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>
                              {review.customer
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{review.customer}</p>
                              {review.verified && (
                                <Badge variant="outline" className="text-xs">
                                  Verificado
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{review.customerRole}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(review.date).toLocaleDateString("pt-BR")}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 mb-1">{renderStars(review.rating)}</div>
                          <p className="text-xs text-muted-foreground">{review.service}</p>
                        </div>
                      </div>

                      {/* Review Content */}
                      <div>
                        <h4 className="font-medium mb-2">{review.title}</h4>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </div>

                      {/* Professional Response */}
                      {review.response && (
                        <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-l-blue-500">
                          <div className="flex items-center gap-2 mb-2">
                            <Reply className="h-4 w-4 text-blue-600" />
                            <span className="font-medium text-sm">{review.response.author}</span>
                            <span className="text-xs text-muted-foreground">
                              {new Date(review.response.date).toLocaleDateString("pt-BR")}
                            </span>
                          </div>
                          <p className="text-sm">{review.response.message}</p>
                        </div>
                      )}

                      {/* Review Actions */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-4">
                          <Button variant="ghost" size="sm" className="gap-2 bg-transparent">
                            <ThumbsUp className="h-4 w-4" />
                            Útil ({review.helpful})
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-2 bg-transparent">
                            <ThumbsDown className="h-4 w-4" />
                            Não útil
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-2 bg-transparent">
                            <Flag className="h-4 w-4" />
                            Reportar
                          </Button>
                        </div>
                        <div className="flex gap-2">
                          {!review.response && (
                            <Button size="sm" variant="outline">
                              <Reply className="h-4 w-4 mr-2" />
                              Responder
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-2" />
                            Ver Detalhes
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <Card key={service.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{service.category}</p>
                      </div>
                      {getSentimentBadge(service.sentiment)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {renderStars(Math.round(service.rating))}
                          <span className="font-bold text-lg">{service.rating}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{service.reviewCount}</p>
                          <p className="text-xs text-muted-foreground">avaliações</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Recentes (30 dias)</span>
                        <span className="font-medium">{service.recentReviews} novas</span>
                      </div>
                      <Button className="w-full bg-transparent" variant="outline">
                        Ver Todas as Avaliações
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Tendência de Satisfação</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reviewStats.monthlyTrend.map((month) => (
                      <div key={month.month} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{month.month}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-muted-foreground">{month.reviews} avaliações</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                            <span className="font-medium">{month.rating}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Palavras-chave Frequentes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { word: "excelente", count: 234, sentiment: "positive" },
                      { word: "intuitivo", count: 189, sentiment: "positive" },
                      { word: "rápido", count: 156, sentiment: "positive" },
                      { word: "útil", count: 134, sentiment: "positive" },
                      { word: "complexo", count: 67, sentiment: "negative" },
                      { word: "lento", count: 23, sentiment: "negative" },
                    ].map((keyword) => (
                      <div key={keyword.word} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{keyword.word}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{keyword.count}x</span>
                          <div
                            className={`w-2 h-2 rounded-full ${
                              keyword.sentiment === "positive" ? "bg-green-500" : "bg-red-500"
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="moderation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  Avaliações Pendentes de Moderação
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: "mod1",
                      customer: "Usuário Anônimo",
                      service: "Dashboard Executivo",
                      rating: 1,
                      comment: "Serviço terrível, não recomendo para ninguém...",
                      reason: "Linguagem inadequada",
                      date: "2024-01-15",
                    },
                    {
                      id: "mod2",
                      customer: "Cliente X",
                      service: "IA Preditiva",
                      rating: 5,
                      comment: "Melhor serviço do mundo! Comprem já! Link: spam.com",
                      reason: "Possível spam",
                      date: "2024-01-14",
                    },
                  ].map((review) => (
                    <div key={review.id} className="border rounded-lg p-4 bg-orange-50">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-medium">{review.customer}</p>
                          <p className="text-sm text-muted-foreground">{review.service}</p>
                          <div className="flex items-center gap-2 mt-1">
                            {renderStars(review.rating)}
                            <Badge variant="destructive" className="text-xs">
                              {review.reason}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {new Date(review.date).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                      <p className="text-sm mb-4 p-3 bg-white rounded border">{review.comment}</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Aprovar
                        </Button>
                        <Button size="sm" variant="destructive">
                          Rejeitar
                        </Button>
                        <Button size="sm" variant="outline">
                          Editar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

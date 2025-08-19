"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Utensils, Search, Star, Clock, DollarSign, Heart, ShoppingCart } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function CardapioPage() {
  const [activeTab, setActiveTab] = useState("hoje")
  const [searchTerm, setSearchTerm] = useState("")
  const [categoriaFilter, setCategoriaFilter] = useState("todas")

  const cardapioData = [
    {
      categoria: "Pratos Principais",
      itens: [
        {
          id: "1",
          nome: "Filé de Frango Grelhado",
          preco: "R$ 18,00",
          descricao: "Com arroz integral e legumes no vapor",
          calorias: 450,
          tempo: "15 min",
          avaliacao: 4.8,
          disponivel: true,
          ingredientes: ["Frango", "Arroz integral", "Brócolis", "Cenoura"],
          alergenos: ["Glúten"],
        },
        {
          id: "2",
          nome: "Salmão ao Molho de Maracujá",
          preco: "R$ 25,00",
          descricao: "Com purê de batata doce e aspargos",
          calorias: 520,
          tempo: "20 min",
          avaliacao: 4.9,
          disponivel: true,
          ingredientes: ["Salmão", "Batata doce", "Aspargos", "Maracujá"],
          alergenos: ["Peixe"],
        },
        {
          id: "3",
          nome: "Lasanha Vegetariana",
          preco: "R$ 16,00",
          descricao: "Com queijos e vegetais frescos",
          calorias: 380,
          tempo: "25 min",
          avaliacao: 4.6,
          disponivel: false,
          ingredientes: ["Massa", "Queijo", "Abobrinha", "Berinjela", "Tomate"],
          alergenos: ["Glúten", "Lactose"],
        },
      ],
    },
    {
      categoria: "Saladas",
      itens: [
        {
          id: "4",
          nome: "Caesar Salad",
          preco: "R$ 14,00",
          descricao: "Alface americana, croutons e molho caesar",
          calorias: 280,
          tempo: "5 min",
          avaliacao: 4.7,
          disponivel: true,
          ingredientes: ["Alface", "Croutons", "Parmesão", "Molho Caesar"],
          alergenos: ["Glúten", "Lactose", "Ovo"],
        },
        {
          id: "5",
          nome: "Salada Tropical",
          preco: "R$ 12,00",
          descricao: "Mix de folhas com frutas da estação",
          calorias: 180,
          tempo: "5 min",
          avaliacao: 4.5,
          disponivel: true,
          ingredientes: ["Mix de folhas", "Manga", "Abacaxi", "Castanhas"],
          alergenos: ["Castanhas"],
        },
      ],
    },
    {
      categoria: "Sobremesas",
      itens: [
        {
          id: "6",
          nome: "Pudim de Leite Condensado",
          preco: "R$ 8,00",
          descricao: "Tradicional pudim caseiro",
          calorias: 320,
          tempo: "2 min",
          avaliacao: 4.9,
          disponivel: true,
          ingredientes: ["Leite condensado", "Ovos", "Açúcar"],
          alergenos: ["Lactose", "Ovo"],
        },
        {
          id: "7",
          nome: "Salada de Frutas",
          preco: "R$ 6,00",
          descricao: "Frutas frescas da estação",
          calorias: 120,
          tempo: "2 min",
          avaliacao: 4.4,
          disponivel: true,
          ingredientes: ["Frutas variadas", "Mel"],
          alergenos: [],
        },
      ],
    },
  ]

  const pedidosRecentes = [
    { id: "1", item: "Filé de Frango Grelhado", data: "Hoje", status: "Entregue" },
    { id: "2", item: "Caesar Salad", data: "Ontem", status: "Entregue" },
    { id: "3", item: "Salmão ao Molho de Maracujá", data: "23/11", status: "Entregue" },
  ]

  const filteredItems = cardapioData
    .map((categoria) => ({
      ...categoria,
      itens: categoria.itens.filter((item) => {
        const matchesSearch = item.nome.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategoria = categoriaFilter === "todas" || categoria.categoria === categoriaFilter
        return matchesSearch && matchesCategoria
      }),
    }))
    .filter((categoria) => categoria.itens.length > 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Cardápio do Restaurante</h1>
            <p className="text-muted-foreground">Restaurante Corporativo - Cardápio de hoje</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Heart className="h-4 w-4 mr-2" />
              Favoritos
            </Button>
            <Button>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Meus Pedidos
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Utensils className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pratos Disponíveis</p>
                  <p className="text-2xl font-bold">15</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Star className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avaliação Média</p>
                  <p className="text-2xl font-bold">4.7</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tempo Médio</p>
                  <p className="text-2xl font-bold">12 min</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <DollarSign className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Preço Médio</p>
                  <p className="text-2xl font-bold">R$ 15</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="hoje">Cardápio de Hoje</TabsTrigger>
            <TabsTrigger value="favoritos">Meus Favoritos</TabsTrigger>
            <TabsTrigger value="historico">Histórico de Pedidos</TabsTrigger>
          </TabsList>

          <TabsContent value="hoje" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar pratos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={categoriaFilter} onValueChange={setCategoriaFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas Categorias</SelectItem>
                  <SelectItem value="Pratos Principais">Pratos Principais</SelectItem>
                  <SelectItem value="Saladas">Saladas</SelectItem>
                  <SelectItem value="Sobremesas">Sobremesas</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Menu Items */}
            <div className="space-y-8">
              {filteredItems.map((categoria) => (
                <div key={categoria.categoria}>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Utensils className="h-5 w-5 text-orange-600" />
                    {categoria.categoria}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categoria.itens.map((item) => (
                      <Card
                        key={item.id}
                        className={`hover:shadow-lg transition-shadow ${!item.disponivel ? "opacity-75" : ""}`}
                      >
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <CardTitle className="text-lg">{item.nome}</CardTitle>
                              <p className="text-sm text-muted-foreground">{item.descricao}</p>
                            </div>
                            <Badge variant={item.disponivel ? "default" : "secondary"}>
                              {item.disponivel ? "Disponível" : "Esgotado"}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="text-2xl font-bold text-primary">{item.preco}</div>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span className="text-sm">{item.avaliacao}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{item.tempo}</span>
                            </div>
                            <div>
                              <span>{item.calorias} cal</span>
                            </div>
                          </div>

                          {item.alergenos.length > 0 && (
                            <div className="space-y-1">
                              <p className="text-xs font-medium text-muted-foreground">Contém:</p>
                              <div className="flex flex-wrap gap-1">
                                {item.alergenos.map((alergeno) => (
                                  <Badge key={alergeno} variant="outline" className="text-xs">
                                    {alergeno}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="flex gap-2">
                            <Button className="flex-1" disabled={!item.disponivel}>
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              {item.disponivel ? "Pedir" : "Indisponível"}
                            </Button>
                            <Button variant="outline" size="sm">
                              <Heart className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="favoritos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Meus Pratos Favoritos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center py-8">
                  Você ainda não tem pratos favoritos. Clique no ❤️ nos pratos que mais gosta!
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="historico" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Histórico de Pedidos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pedidosRecentes.map((pedido) => (
                    <div key={pedido.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{pedido.item}</h4>
                        <p className="text-sm text-muted-foreground">{pedido.data}</p>
                      </div>
                      <Badge variant="outline">{pedido.status}</Badge>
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

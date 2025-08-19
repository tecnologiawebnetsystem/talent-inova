"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
  Heart,
  CreditCard,
  Users,
  Calculator,
  Gift,
  FileText,
  Download,
  QrCode,
  Phone,
  MapPin,
  TrendingUp,
  Shield,
  Smartphone,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function BeneficiosPage() {
  const [activeTab, setActiveTab] = useState("carteirinha")
  const [isReembolsoOpen, setIsReembolsoOpen] = useState(false)

  // Mock data para benefícios
  const beneficios = {
    planoSaude: {
      operadora: "Unimed Premium",
      numero: "123456789012",
      titular: "João Silva Santos",
      validade: "12/2025",
      dependentes: ["Maria Silva Santos", "Pedro Silva Santos"],
      coparticipacao: "R$ 25,00",
      carencia: "Cumprida",
    },
    valeRefeicao: {
      saldo: "R$ 450,00",
      limite: "R$ 500,00",
      ultimaRecarga: "01/12/2024",
      proximaRecarga: "01/01/2025",
    },
    valeTransporte: {
      saldo: "R$ 120,00",
      limite: "R$ 180,00",
      ultimaRecarga: "01/12/2024",
      proximaRecarga: "01/01/2025",
    },
    aposentadoria: {
      tempoContribuicao: "8 anos e 4 meses",
      valorEstimado: "R$ 3.450,00",
      idadeAposentadoria: "65 anos",
      tempoRestante: "22 anos e 8 meses",
      percentualCompleto: 32,
    },
  }

  const convenios = [
    {
      categoria: "Farmácias",
      nome: "Drogaria São Paulo",
      desconto: "15%",
      tipo: "Medicamentos",
      telefone: "(11) 3000-1234",
    },
    {
      categoria: "Educação",
      nome: "Universidade Anhembi",
      desconto: "20%",
      tipo: "Graduação e Pós",
      telefone: "(11) 3000-5678",
    },
    {
      categoria: "Lazer",
      nome: "Cinemark",
      desconto: "30%",
      tipo: "Ingressos",
      telefone: "(11) 3000-9012",
    },
    {
      categoria: "Saúde",
      nome: "Laboratório Fleury",
      desconto: "25%",
      tipo: "Exames",
      telefone: "(11) 3000-3456",
    },
  ]

  const historicoUso = [
    {
      data: "15/11/2024",
      tipo: "Plano de Saúde",
      descricao: "Consulta Cardiologista",
      valor: "R$ 25,00",
      local: "Hospital Sírio Libanês",
    },
    {
      data: "10/11/2024",
      tipo: "Vale Refeição",
      descricao: "Almoço",
      valor: "R$ 35,00",
      local: "Restaurante Sabor & Arte",
    },
    {
      data: "08/11/2024",
      tipo: "Convênio",
      descricao: "Medicamentos",
      valor: "R$ 45,00",
      local: "Drogaria São Paulo",
      desconto: "15%",
    },
  ]

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Meus Benefícios</h1>
            <p className="text-gray-600 mt-1">Gerencie todos os seus benefícios em um só lugar</p>
          </div>

          <Dialog open={isReembolsoOpen} onOpenChange={setIsReembolsoOpen}>
            <DialogTrigger asChild>
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <FileText className="h-4 w-4 mr-2" />
                Solicitar Reembolso
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Solicitar Reembolso</DialogTitle>
                <DialogDescription>Envie os comprovantes para reembolso de despesas médicas</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="tipoReembolso">Tipo de Reembolso</Label>
                  <Input id="tipoReembolso" placeholder="Ex: Consulta médica, Medicamentos..." />
                </div>
                <div>
                  <Label htmlFor="valorReembolso">Valor</Label>
                  <Input id="valorReembolso" placeholder="R$ 0,00" />
                </div>
                <div>
                  <Label htmlFor="anexo">Anexar Comprovante</Label>
                  <Input id="anexo" type="file" accept=".pdf,.jpg,.png" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsReembolsoOpen(false)}>
                  Cancelar
                </Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700">Enviar Solicitação</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="carteirinha">Carteirinha</TabsTrigger>
            <TabsTrigger value="extratos">Extratos</TabsTrigger>
            <TabsTrigger value="convenios">Convênios</TabsTrigger>
            <TabsTrigger value="aposentadoria">Aposentadoria</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
          </TabsList>

          <TabsContent value="carteirinha" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Carteirinha Digital */}
              <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Heart className="h-6 w-6" />
                      <span className="font-bold text-lg">UNIMED</span>
                    </div>
                    <Badge variant="secondary" className="bg-white/20 text-white">
                      Premium
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-blue-100 text-sm">Titular</p>
                    <p className="font-bold text-lg">{beneficios.planoSaude.titular}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-blue-100 text-sm">Número</p>
                      <p className="font-mono font-bold">{beneficios.planoSaude.numero}</p>
                    </div>
                    <div>
                      <p className="text-blue-100 text-sm">Validade</p>
                      <p className="font-bold">{beneficios.planoSaude.validade}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4">
                    <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30">
                      <QrCode className="h-4 w-4 mr-2" />
                      QR Code
                    </Button>
                    <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30">
                      <Download className="h-4 w-4 mr-2" />
                      Baixar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Informações do Plano */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    Informações do Plano
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Coparticipação</p>
                      <p className="font-semibold">{beneficios.planoSaude.coparticipacao}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Carência</p>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {beneficios.planoSaude.carencia}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-2">Dependentes</p>
                    <div className="space-y-2">
                      {beneficios.planoSaude.dependentes.map((dependente, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm">{dependente}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Phone className="h-4 w-4 mr-2" />
                    Central de Atendimento
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="extratos" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Vale Refeição */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Smartphone className="h-5 w-5 text-orange-600" />
                    Vale Refeição
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-orange-600">{beneficios.valeRefeicao.saldo}</p>
                    <p className="text-sm text-gray-500">Saldo disponível</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Limite mensal:</span>
                      <span className="font-semibold">{beneficios.valeRefeicao.limite}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Última recarga:</span>
                      <span>{beneficios.valeRefeicao.ultimaRecarga}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Próxima recarga:</span>
                      <span className="text-green-600">{beneficios.valeRefeicao.proximaRecarga}</span>
                    </div>
                  </div>

                  <Progress value={90} className="h-2" />
                  <p className="text-xs text-center text-gray-500">90% do limite utilizado</p>
                </CardContent>
              </Card>

              {/* Vale Transporte */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-purple-600" />
                    Vale Transporte
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-purple-600">{beneficios.valeTransporte.saldo}</p>
                    <p className="text-sm text-gray-500">Saldo disponível</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Limite mensal:</span>
                      <span className="font-semibold">{beneficios.valeTransporte.limite}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Última recarga:</span>
                      <span>{beneficios.valeTransporte.ultimaRecarga}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Próxima recarga:</span>
                      <span className="text-green-600">{beneficios.valeTransporte.proximaRecarga}</span>
                    </div>
                  </div>

                  <Progress value={67} className="h-2" />
                  <p className="text-xs text-center text-gray-500">67% do limite utilizado</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="convenios" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {convenios.map((convenio, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{convenio.nome}</CardTitle>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {convenio.desconto} OFF
                      </Badge>
                    </div>
                    <CardDescription>
                      {convenio.categoria} • {convenio.tipo}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="h-4 w-4" />
                        {convenio.telefone}
                      </div>
                      <Button size="sm" variant="outline">
                        <MapPin className="h-4 w-4 mr-2" />
                        Localizar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="aposentadoria" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-blue-600" />
                    Simulador de Aposentadoria
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-blue-600">{beneficios.aposentadoria.valorEstimado}</p>
                    <p className="text-sm text-gray-500">Valor estimado mensal</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progresso para aposentadoria</span>
                        <span className="font-semibold">{beneficios.aposentadoria.percentualCompleto}%</span>
                      </div>
                      <Progress value={beneficios.aposentadoria.percentualCompleto} className="h-3" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Tempo contribuído</p>
                        <p className="font-semibold">{beneficios.aposentadoria.tempoContribuicao}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Tempo restante</p>
                        <p className="font-semibold">{beneficios.aposentadoria.tempoRestante}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Projeções e Dicas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Dica de Otimização</h4>
                    <p className="text-sm text-green-700">
                      Contribuindo com mais R$ 200/mês, você pode aumentar sua aposentadoria em R$ 450.
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Previdência Privada</h4>
                    <p className="text-sm text-blue-700">
                      Considere aderir ao plano de previdência da empresa para complementar sua renda.
                    </p>
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Calculator className="h-4 w-4 mr-2" />
                    Simular Cenários
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="historico" className="space-y-6">
            <div className="space-y-4">
              {historicoUso.map((item, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                          {item.tipo === "Plano de Saúde" && <Heart className="h-5 w-5 text-emerald-600" />}
                          {item.tipo === "Vale Refeição" && <Smartphone className="h-5 w-5 text-emerald-600" />}
                          {item.tipo === "Convênio" && <Gift className="h-5 w-5 text-emerald-600" />}
                        </div>
                        <div>
                          <h4 className="font-semibold">{item.descricao}</h4>
                          <p className="text-sm text-gray-600">{item.local}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{item.valor}</p>
                        <p className="text-sm text-gray-500">{item.data}</p>
                        {item.desconto && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                            {item.desconto} desconto
                          </Badge>
                        )}
                      </div>
                    </div>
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

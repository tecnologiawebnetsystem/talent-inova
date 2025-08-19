"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Heart, Users, Phone, MapPin, Calendar, FileText, Download, QrCode, Shield, AlertCircle } from "lucide-react"

export default function PlanoSaudePage() {
  const [activeTab, setActiveTab] = useState("carteirinha")
  const [isReembolsoOpen, setIsReembolsoOpen] = useState(false)

  const planoSaude = {
    operadora: "Unimed Premium",
    numero: "123456789012",
    titular: "João Silva Santos",
    validade: "12/2025",
    coparticipacao: "R$ 25,00",
    carencia: "Cumprida",
    dependentes: ["Maria Silva Santos", "Pedro Silva Santos"],
  }

  const historicoConsultas = [
    {
      data: "15/11/2024",
      tipo: "Consulta",
      especialidade: "Cardiologia",
      medico: "Dr. Carlos Mendes",
      local: "Hospital Sírio Libanês",
      valor: "R$ 25,00",
      status: "Realizada",
    },
    {
      data: "02/11/2024",
      tipo: "Exame",
      especialidade: "Laboratório",
      medico: "Laboratório Fleury",
      local: "Unidade Paulista",
      valor: "R$ 0,00",
      status: "Realizada",
    },
    {
      data: "20/10/2024",
      tipo: "Consulta",
      especialidade: "Clínico Geral",
      medico: "Dra. Ana Costa",
      local: "Clínica Unimed",
      valor: "R$ 25,00",
      status: "Realizada",
    },
  ]

  const redeCredenciada = [
    {
      nome: "Hospital Sírio Libanês",
      tipo: "Hospital",
      especialidades: ["Cardiologia", "Neurologia", "Oncologia"],
      endereco: "Rua Dona Adma Jafet, 91",
      telefone: "(11) 3155-1000",
      distancia: "2.5 km",
    },
    {
      nome: "Clínica Unimed Centro",
      tipo: "Clínica",
      especialidades: ["Clínico Geral", "Pediatria", "Ginecologia"],
      endereco: "Av. Paulista, 1230",
      telefone: "(11) 3000-1234",
      distancia: "1.2 km",
    },
    {
      nome: "Laboratório Fleury",
      tipo: "Laboratório",
      especialidades: ["Análises Clínicas", "Imagem"],
      endereco: "Rua Cincinato Braga, 282",
      telefone: "(11) 5014-7700",
      distancia: "800m",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Plano de Saúde</h1>
            <p className="text-muted-foreground">Gerencie seu plano de saúde e dependentes</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isReembolsoOpen} onOpenChange={setIsReembolsoOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Reembolso
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Solicitar Reembolso</DialogTitle>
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
              </DialogContent>
            </Dialog>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Carteirinha PDF
            </Button>
          </div>
        </div>

        {/* Carteirinha Digital */}
        <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Heart className="h-6 w-6" />
                <span className="font-bold text-lg">UNIMED</span>
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white">
                Premium
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-blue-100 text-sm">Titular</p>
                  <p className="font-bold text-lg">{planoSaude.titular}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-blue-100 text-sm">Número</p>
                    <p className="font-mono font-bold">{planoSaude.numero}</p>
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Validade</p>
                    <p className="font-bold">{planoSaude.validade}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="w-32 h-32 bg-white/20 rounded-lg flex items-center justify-center">
                  <QrCode className="h-16 w-16" />
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-6">
              <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30">
                <Download className="h-4 w-4 mr-2" />
                Baixar
              </Button>
              <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30">
                <Phone className="h-4 w-4 mr-2" />
                Central 24h
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="carteirinha">Informações</TabsTrigger>
            <TabsTrigger value="dependentes">Dependentes</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
            <TabsTrigger value="rede">Rede Credenciada</TabsTrigger>
          </TabsList>

          <TabsContent value="carteirinha" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    Detalhes do Plano
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Operadora</p>
                      <p className="font-semibold">{planoSaude.operadora}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Coparticipação</p>
                      <p className="font-semibold">{planoSaude.coparticipacao}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Status da Carência</p>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {planoSaude.carencia}
                    </Badge>
                  </div>

                  <div className="pt-4 space-y-2">
                    <Button className="w-full bg-transparent" variant="outline">
                      <Calendar className="h-4 w-4 mr-2" />
                      Agendar Consulta
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      Autorização Prévia
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-orange-600" />
                    Lembretes Importantes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-800">Check-up Anual</h4>
                    <p className="text-sm text-blue-600">Agende seu check-up preventivo gratuito</p>
                  </div>

                  <div className="p-3 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-green-800">Vacinas em Dia</h4>
                    <p className="text-sm text-green-600">Mantenha sua carteira de vacinação atualizada</p>
                  </div>

                  <div className="p-3 bg-orange-50 rounded-lg">
                    <h4 className="font-medium text-orange-800">Renovação</h4>
                    <p className="text-sm text-orange-600">Seu plano renova automaticamente em 12/2025</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="dependentes" className="space-y-6">
            <div className="space-y-4">
              {planoSaude.dependentes.map((dependente, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{dependente}</h4>
                          <p className="text-sm text-muted-foreground">Dependente {index + 1}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Calendar className="h-4 w-4 mr-2" />
                          Agendar
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Carteirinha
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="historico" className="space-y-6">
            <div className="space-y-4">
              {historicoConsultas.map((consulta, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                          <Heart className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{consulta.especialidade}</h4>
                          <p className="text-sm text-muted-foreground">
                            {consulta.medico} • {consulta.local}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{consulta.valor}</p>
                        <p className="text-sm text-muted-foreground">{consulta.data}</p>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          {consulta.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="rede" className="space-y-6">
            <div className="space-y-4">
              {redeCredenciada.map((local, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{local.nome}</CardTitle>
                      <Badge variant="secondary">{local.tipo}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {local.endereco} • {local.distancia}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        {local.telefone}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {local.especialidades.map((esp, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {esp}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline">
                          <MapPin className="h-4 w-4 mr-2" />
                          Ver no Mapa
                        </Button>
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 mr-2" />
                          Ligar
                        </Button>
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

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Calendar,
  Clock,
  DollarSign,
  Car,
  Utensils,
  Plus,
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"

export default function SolicitacoesPage() {
  const [activeTab, setActiveTab] = useState("nova")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [tipoSolicitacao, setTipoSolicitacao] = useState("")

  // Mock data para solicitações existentes
  const solicitacoes = [
    {
      id: 1,
      tipo: "Férias",
      descricao: "Férias de final de ano",
      dataInicio: "2024-12-20",
      dataFim: "2024-01-05",
      status: "Aprovado",
      dataSolicitacao: "2024-11-15",
      aprovadoPor: "Maria Silva",
      valor: null,
    },
    {
      id: 2,
      tipo: "Adiantamento",
      descricao: "Adiantamento para despesas médicas",
      valor: "R$ 1.500,00",
      status: "Pendente",
      dataSolicitacao: "2024-11-20",
      aprovadoPor: null,
    },
    {
      id: 3,
      tipo: "Vale Transporte",
      descricao: "Vale transporte dezembro",
      valor: "R$ 180,00",
      status: "Aprovado",
      dataSolicitacao: "2024-11-18",
      aprovadoPor: "João Santos",
    },
    {
      id: 4,
      tipo: "Horas Extras",
      descricao: "Horas extras projeto urgente",
      horas: "15h",
      status: "Rejeitado",
      dataSolicitacao: "2024-11-10",
      aprovadoPor: "Maria Silva",
      motivo: "Excesso de horas no mês",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Aprovado":
        return "bg-green-100 text-green-800"
      case "Pendente":
        return "bg-yellow-100 text-yellow-800"
      case "Rejeitado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Aprovado":
        return <CheckCircle className="h-4 w-4" />
      case "Pendente":
        return <AlertCircle className="h-4 w-4" />
      case "Rejeitado":
        return <XCircle className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const tiposSolicitacao = [
    { value: "ferias", label: "Férias", icon: Calendar, color: "text-blue-600" },
    { value: "adiantamento", label: "Adiantamento", icon: DollarSign, color: "text-green-600" },
    { value: "vale-transporte", label: "Vale Transporte", icon: Car, color: "text-purple-600" },
    { value: "vale-refeicao", label: "Vale Refeição", icon: Utensils, color: "text-orange-600" },
    { value: "horas-extras", label: "Horas Extras", icon: Clock, color: "text-red-600" },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Portal de Solicitações</h1>
          <p className="text-gray-600 mt-1">Gerencie suas solicitações de forma rápida e fácil</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4 mr-2" />
              Nova Solicitação
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Nova Solicitação</DialogTitle>
              <DialogDescription>
                Preencha os dados da sua solicitação. Ela será enviada para aprovação automaticamente.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <Label htmlFor="tipo">Tipo de Solicitação</Label>
                <Select value={tipoSolicitacao} onValueChange={setTipoSolicitacao}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {tiposSolicitacao.map((tipo) => (
                      <SelectItem key={tipo.value} value={tipo.value}>
                        <div className="flex items-center gap-2">
                          <tipo.icon className={`h-4 w-4 ${tipo.color}`} />
                          {tipo.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {tipoSolicitacao === "ferias" && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dataInicio">Data Início</Label>
                      <Input type="date" id="dataInicio" />
                    </div>
                    <div>
                      <Label htmlFor="dataFim">Data Fim</Label>
                      <Input type="date" id="dataFim" />
                    </div>
                  </div>
                </>
              )}

              {(tipoSolicitacao === "adiantamento" ||
                tipoSolicitacao === "vale-transporte" ||
                tipoSolicitacao === "vale-refeicao") && (
                <div>
                  <Label htmlFor="valor">Valor Solicitado</Label>
                  <Input type="text" id="valor" placeholder="R$ 0,00" />
                </div>
              )}

              {tipoSolicitacao === "horas-extras" && (
                <div>
                  <Label htmlFor="horas">Quantidade de Horas</Label>
                  <Input type="number" id="horas" placeholder="Ex: 8" />
                </div>
              )}

              <div>
                <Label htmlFor="descricao">Descrição/Justificativa</Label>
                <Textarea id="descricao" placeholder="Descreva o motivo da solicitação..." rows={3} />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700">Enviar Solicitação</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="nova">Nova Solicitação</TabsTrigger>
          <TabsTrigger value="historico">Histórico</TabsTrigger>
          <TabsTrigger value="estatisticas">Estatísticas</TabsTrigger>
        </TabsList>

        <TabsContent value="nova" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tiposSolicitacao.map((tipo) => (
              <Card
                key={tipo.value}
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => {
                  setTipoSolicitacao(tipo.value)
                  setIsDialogOpen(true)
                }}
              >
                <CardHeader className="text-center">
                  <div className={`mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2`}>
                    <tipo.icon className={`h-6 w-6 ${tipo.color}`} />
                  </div>
                  <CardTitle className="text-lg">{tipo.label}</CardTitle>
                  <CardDescription>
                    {tipo.value === "ferias" && "Solicite suas férias com antecedência"}
                    {tipo.value === "adiantamento" && "Peça adiantamento salarial"}
                    {tipo.value === "vale-transporte" && "Solicite vale transporte"}
                    {tipo.value === "vale-refeicao" && "Solicite vale refeição"}
                    {tipo.value === "horas-extras" && "Registre horas extras trabalhadas"}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="historico" className="space-y-6">
          <div className="space-y-4">
            {solicitacoes.map((solicitacao) => (
              <Card key={solicitacao.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(solicitacao.status)}
                        <h3 className="font-semibold text-lg">{solicitacao.tipo}</h3>
                      </div>
                      <Badge className={getStatusColor(solicitacao.status)}>{solicitacao.status}</Badge>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(solicitacao.dataSolicitacao).toLocaleDateString("pt-BR")}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-3">{solicitacao.descricao}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    {solicitacao.dataInicio && (
                      <div>
                        <span className="font-medium text-gray-500">Período:</span>
                        <p>
                          {new Date(solicitacao.dataInicio).toLocaleDateString("pt-BR")} -{" "}
                          {new Date(solicitacao.dataFim!).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                    )}
                    {solicitacao.valor && (
                      <div>
                        <span className="font-medium text-gray-500">Valor:</span>
                        <p>{solicitacao.valor}</p>
                      </div>
                    )}
                    {solicitacao.horas && (
                      <div>
                        <span className="font-medium text-gray-500">Horas:</span>
                        <p>{solicitacao.horas}</p>
                      </div>
                    )}
                    {solicitacao.aprovadoPor && (
                      <div>
                        <span className="font-medium text-gray-500">Aprovado por:</span>
                        <p>{solicitacao.aprovadoPor}</p>
                      </div>
                    )}
                  </div>

                  {solicitacao.motivo && (
                    <div className="mt-3 p-3 bg-red-50 rounded-lg">
                      <span className="font-medium text-red-700">Motivo da rejeição:</span>
                      <p className="text-red-600 text-sm mt-1">{solicitacao.motivo}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="estatisticas" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total de Solicitações</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground">Este ano</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Aprovadas</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">18</div>
                <p className="text-xs text-muted-foreground">75% de aprovação</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
                <AlertCircle className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">3</div>
                <p className="text-xs text-muted-foreground">Aguardando aprovação</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tempo Médio</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.5</div>
                <p className="text-xs text-muted-foreground">dias para aprovação</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useAuth } from "@/lib/auth-context"
import { Clock, Send, Calendar, AlertCircle, CheckCircle, FileText, Plus, Timer, Edit3, Trash2 } from "lucide-react"

interface TimeChangeRequest {
  id: string
  tipo: string
  dataOriginal: string
  horaOriginal: string
  dataNova: string
  horaNova: string
  motivo: string
  justificativa: string
  status: string
  dataAbertura: string
  responsavel?: string
  observacoes?: string
  atividade?: string
  projeto?: string
}

export default function SolicitacoesProdutivERPPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("nova")
  const [formData, setFormData] = useState({
    tipo: "",
    dataOriginal: "",
    horaOriginal: "",
    dataNova: "",
    horaNova: "",
    motivo: "",
    justificativa: "",
    atividade: "",
    projeto: "",
  })

  const solicitacoes: TimeChangeRequest[] = [
    {
      id: "PROD-2024-001",
      tipo: "Correção de Horário",
      dataOriginal: "2024-01-15",
      horaOriginal: "09:00",
      dataNova: "2024-01-15",
      horaNova: "08:30",
      motivo: "Erro no registro",
      justificativa: "Esqueci de bater o ponto na entrada e registrei 30 minutos depois",
      status: "Aguardando Aprovação",
      dataAbertura: "2024-01-15 10:30",
      atividade: "Desenvolvimento Frontend",
      projeto: "Sistema ERP",
    },
    {
      id: "PROD-2024-002",
      tipo: "Adição de Tempo",
      dataOriginal: "2024-01-14",
      horaOriginal: "18:00",
      dataNova: "2024-01-14",
      horaNova: "19:30",
      motivo: "Hora Extra",
      justificativa: "Trabalhei até mais tarde para finalizar entrega urgente do cliente",
      status: "Aprovado",
      dataAbertura: "2024-01-14 19:45",
      responsavel: "Carlos Silva",
      observacoes: "Aprovado. Hora extra autorizada pelo gerente de projeto.",
      atividade: "Correção de Bugs",
      projeto: "Sistema CRM",
    },
    {
      id: "PROD-2024-003",
      tipo: "Remoção de Tempo",
      dataOriginal: "2024-01-12",
      horaOriginal: "14:00-15:00",
      dataNova: "",
      horaNova: "",
      motivo: "Pausa Médica",
      justificativa: "Precisei sair para consulta médica de emergência",
      status: "Rejeitado",
      dataAbertura: "2024-01-12 16:00",
      responsavel: "Ana Santos",
      observacoes: "Rejeitado. Necessário apresentar atestado médico.",
      atividade: "Reunião de Equipe",
      projeto: "Projeto Alpha",
    },
  ]

  const tiposSolicitacao = [
    { value: "correcao", label: "Correção de Horário", icon: Edit3 },
    { value: "adicao", label: "Adição de Tempo", icon: Plus },
    { value: "remocao", label: "Remoção de Tempo", icon: Trash2 },
    { value: "transferencia", label: "Transferência entre Atividades", icon: Timer },
  ]

  const motivos = [
    "Erro no registro",
    "Esquecimento",
    "Problema técnico",
    "Hora extra autorizada",
    "Pausa médica",
    "Reunião não planejada",
    "Atividade urgente",
    "Outros",
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Criar chamado no sistema de tickets
    const chamadoData = {
      departamento: "produtividade",
      categoria: "Alteração de Tempo",
      prioridade: formData.tipo === "correcao" ? "alta" : "media",
      assunto: `${tiposSolicitacao.find((t) => t.value === formData.tipo)?.label} - ${formData.dataOriginal}`,
      descricao: `
SOLICITAÇÃO DE ALTERAÇÃO DE TEMPO - PRODUTIV ERP

Tipo: ${tiposSolicitacao.find((t) => t.value === formData.tipo)?.label}
Data Original: ${formData.dataOriginal} às ${formData.horaOriginal}
${formData.dataNova ? `Data Nova: ${formData.dataNova} às ${formData.horaNova}` : ""}
Motivo: ${formData.motivo}
Atividade: ${formData.atividade}
Projeto: ${formData.projeto}

Justificativa:
${formData.justificativa}

---
Esta solicitação foi gerada automaticamente pelo ProdutivERP.
Funcionário: ${user?.name}
Email: ${user?.email}
      `,
      metadata: {
        sistema: "ProdutivERP",
        tipoAlteracao: formData.tipo,
        dataOriginal: formData.dataOriginal,
        horaOriginal: formData.horaOriginal,
        dataNova: formData.dataNova,
        horaNova: formData.horaNova,
        atividade: formData.atividade,
        projeto: formData.projeto,
      },
    }

    console.log("Criando chamado ProdutivERP:", chamadoData)

    // Reset form
    setFormData({
      tipo: "",
      dataOriginal: "",
      horaOriginal: "",
      dataNova: "",
      horaNova: "",
      motivo: "",
      justificativa: "",
      atividade: "",
      projeto: "",
    })

    setActiveTab("minhas")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Aprovado":
        return "bg-green-100 text-green-800"
      case "Rejeitado":
        return "bg-red-100 text-red-800"
      case "Aguardando Aprovação":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Aprovado":
        return <CheckCircle className="h-4 w-4" />
      case "Rejeitado":
        return <AlertCircle className="h-4 w-4" />
      case "Aguardando Aprovação":
        return <Clock className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const stats = {
    total: solicitacoes.length,
    aguardando: solicitacoes.filter((s) => s.status === "Aguardando Aprovação").length,
    aprovadas: solicitacoes.filter((s) => s.status === "Aprovado").length,
    rejeitadas: solicitacoes.filter((s) => s.status === "Rejeitado").length,
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Solicitações de Tempo</h1>
            <p className="text-muted-foreground">
              Solicite alterações no seu registro de tempo através do sistema de chamados
            </p>
          </div>
          <Badge variant="outline" className="bg-blue-50">
            ProdutivERP
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Aguardando</p>
                  <p className="text-2xl font-bold">{stats.aguardando}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Aprovadas</p>
                  <p className="text-2xl font-bold">{stats.aprovadas}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rejeitadas</p>
                  <p className="text-2xl font-bold">{stats.rejeitadas}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab("nova")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === "nova"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Nova Solicitação
          </button>
          <button
            onClick={() => setActiveTab("minhas")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === "minhas"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Minhas Solicitações
          </button>
        </div>

        {/* Nova Solicitação */}
        {activeTab === "nova" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                Nova Solicitação de Alteração
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Tipo de Solicitação</Label>
                    <Select
                      value={formData.tipo}
                      onValueChange={(value) => setFormData({ ...formData, tipo: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        {tiposSolicitacao.map((tipo) => (
                          <SelectItem key={tipo.value} value={tipo.value}>
                            <div className="flex items-center gap-2">
                              <tipo.icon className="h-4 w-4" />
                              {tipo.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Motivo</Label>
                    <Select
                      value={formData.motivo}
                      onValueChange={(value) => setFormData({ ...formData, motivo: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o motivo" />
                      </SelectTrigger>
                      <SelectContent>
                        {motivos.map((motivo) => (
                          <SelectItem key={motivo} value={motivo}>
                            {motivo}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Atividade</Label>
                    <Select
                      value={formData.atividade}
                      onValueChange={(value) => setFormData({ ...formData, atividade: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a atividade" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="desenvolvimento">Desenvolvimento</SelectItem>
                        <SelectItem value="reuniao">Reunião</SelectItem>
                        <SelectItem value="analise">Análise</SelectItem>
                        <SelectItem value="documentacao">Documentação</SelectItem>
                        <SelectItem value="testes">Testes</SelectItem>
                        <SelectItem value="suporte">Suporte</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Projeto</Label>
                    <Select
                      value={formData.projeto}
                      onValueChange={(value) => setFormData({ ...formData, projeto: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o projeto" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="erp">Sistema ERP</SelectItem>
                        <SelectItem value="crm">Sistema CRM</SelectItem>
                        <SelectItem value="mobile">App Mobile</SelectItem>
                        <SelectItem value="website">Website</SelectItem>
                        <SelectItem value="interno">Projeto Interno</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <h3 className="font-medium">Horário Original</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label>Data</Label>
                        <Input
                          type="date"
                          value={formData.dataOriginal}
                          onChange={(e) => setFormData({ ...formData, dataOriginal: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Hora</Label>
                        <Input
                          type="time"
                          value={formData.horaOriginal}
                          onChange={(e) => setFormData({ ...formData, horaOriginal: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {formData.tipo !== "remocao" && (
                    <div className="space-y-4">
                      <h3 className="font-medium">Horário Correto</h3>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-2">
                          <Label>Data</Label>
                          <Input
                            type="date"
                            value={formData.dataNova}
                            onChange={(e) => setFormData({ ...formData, dataNova: e.target.value })}
                            required={formData.tipo !== "remocao"}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Hora</Label>
                          <Input
                            type="time"
                            value={formData.horaNova}
                            onChange={(e) => setFormData({ ...formData, horaNova: e.target.value })}
                            required={formData.tipo !== "remocao"}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Justificativa Detalhada</Label>
                  <Textarea
                    value={formData.justificativa}
                    onChange={(e) => setFormData({ ...formData, justificativa: e.target.value })}
                    placeholder="Explique detalhadamente o motivo da solicitação..."
                    rows={4}
                    required
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Informações Importantes:</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Sua solicitação será enviada como chamado para aprovação do gestor</li>
                    <li>• Alterações só serão aplicadas após aprovação</li>
                    <li>• Mantenha justificativas claras e detalhadas</li>
                    <li>• Você receberá notificação sobre o status da solicitação</li>
                  </ul>
                </div>

                <Button type="submit" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar Solicitação
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Minhas Solicitações */}
        {activeTab === "minhas" && (
          <div className="space-y-4">
            {solicitacoes.map((solicitacao) => (
              <Card key={solicitacao.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-lg">{solicitacao.tipo}</h3>
                        <Badge variant="outline" className="text-xs">
                          {solicitacao.id}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Atividade: {solicitacao.atividade}</span>
                        <span>•</span>
                        <span>Projeto: {solicitacao.projeto}</span>
                        <span>•</span>
                        <span>Motivo: {solicitacao.motivo}</span>
                      </div>
                    </div>
                    <Badge className={getStatusColor(solicitacao.status)}>
                      {getStatusIcon(solicitacao.status)}
                      <span className="ml-1">{solicitacao.status}</span>
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Horário Original</Label>
                      <p className="text-sm">
                        {new Date(solicitacao.dataOriginal).toLocaleDateString("pt-BR")} às {solicitacao.horaOriginal}
                      </p>
                    </div>
                    {solicitacao.dataNova && (
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Horário Solicitado</Label>
                        <p className="text-sm">
                          {new Date(solicitacao.dataNova).toLocaleDateString("pt-BR")} às {solicitacao.horaNova}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    <Label className="text-sm font-medium">Justificativa</Label>
                    <p className="text-sm text-muted-foreground">{solicitacao.justificativa}</p>
                  </div>

                  {solicitacao.observacoes && (
                    <div className="space-y-2 mb-4">
                      <Label className="text-sm font-medium">Observações do Gestor</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded">{solicitacao.observacoes}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>Aberto em {new Date(solicitacao.dataAbertura).toLocaleString("pt-BR")}</span>
                      </div>
                    </div>
                    {solicitacao.responsavel && <span>Avaliado por: {solicitacao.responsavel}</span>}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

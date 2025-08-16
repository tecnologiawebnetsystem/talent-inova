"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import {
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  User,
  Search,
  Eye,
  UserCheck,
  Send,
  Calendar,
  TrendingUp,
  AlertTriangle,
} from "lucide-react"

interface Ticket {
  id: string
  assunto: string
  solicitante: string
  emailSolicitante: string
  categoria: string
  prioridade: string
  status: string
  dataAbertura: string
  dataAtualizacao?: string
  prazoSLA: string
  responsavel?: string
  descricao: string
  resposta?: string
  anexos?: number
  tempoResposta?: string
}

interface DepartmentStats {
  total: number
  abertos: number
  emAndamento: number
  resolvidos: number
  atrasados: number
  slaAtendido: number
}

export default function GestaoChamadosPage() {
  const { user } = useAuth()
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null)
  const [filterStatus, setFilterStatus] = useState("todos")
  const [filterPriority, setFilterPriority] = useState("todas")
  const [searchTerm, setSearchTerm] = useState("")
  const [responseText, setResponseText] = useState("")

  // Mock data - em produção viria da API baseado no departamento do usuário
  const departmentStats: DepartmentStats = {
    total: 45,
    abertos: 12,
    emAndamento: 18,
    resolvidos: 15,
    atrasados: 3,
    slaAtendido: 87,
  }

  const tickets: Ticket[] = [
    {
      id: "#TI-001",
      assunto: "Sistema de ponto não funciona",
      solicitante: "João Silva",
      emailSolicitante: "joao@servicospro.com",
      categoria: "Sistema",
      prioridade: "Alta",
      status: "Aberto",
      dataAbertura: "2024-01-15 09:30",
      prazoSLA: "2024-01-15 13:30",
      descricao: "O sistema de ponto eletrônico não está registrando as entradas desde ontem.",
      anexos: 2,
    },
    {
      id: "#TI-002",
      assunto: "Erro no sistema de relatórios",
      solicitante: "Maria Santos",
      emailSolicitante: "maria@servicospro.com",
      categoria: "Erro",
      prioridade: "Média",
      status: "Em andamento",
      dataAbertura: "2024-01-14 14:20",
      dataAtualizacao: "2024-01-15 10:15",
      prazoSLA: "2024-01-16 14:20",
      responsavel: "Carlos Silva",
      descricao: "Relatórios não estão sendo gerados corretamente no módulo financeiro.",
      resposta: "Identificamos o problema e estamos trabalhando na correção.",
      tempoResposta: "2h 45min",
    },
    {
      id: "#TI-003",
      assunto: "Solicitação de novo usuário",
      solicitante: "Pedro Costa",
      emailSolicitante: "pedro@servicospro.com",
      categoria: "Solicitação",
      prioridade: "Baixa",
      status: "Resolvido",
      dataAbertura: "2024-01-12 16:00",
      dataAtualizacao: "2024-01-13 09:30",
      prazoSLA: "2024-01-14 16:00",
      responsavel: "Ana Oliveira",
      descricao: "Preciso de acesso ao sistema para o novo funcionário Roberto Lima.",
      resposta: "Usuário criado com sucesso. Credenciais enviadas por email.",
      tempoResposta: "17h 30min",
    },
    {
      id: "#TI-004",
      assunto: "Lentidão no sistema",
      solicitante: "Ana Ferreira",
      emailSolicitante: "ana@servicospro.com",
      categoria: "Performance",
      prioridade: "Alta",
      status: "Atrasado",
      dataAbertura: "2024-01-13 11:00",
      prazoSLA: "2024-01-13 15:00",
      descricao: "O sistema está muito lento, principalmente na parte de relatórios.",
      anexos: 1,
    },
  ]

  const teamMembers = [
    { id: "1", name: "Carlos Silva", role: "Gerente TI", avatar: "CS" },
    { id: "2", name: "Ana Oliveira", role: "Analista", avatar: "AO" },
    { id: "3", name: "Roberto Lima", role: "Desenvolvedor", avatar: "RL" },
    { id: "4", name: "Mariana Costa", role: "Suporte", avatar: "MC" },
  ]

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus = filterStatus === "todos" || ticket.status.toLowerCase() === filterStatus.toLowerCase()
    const matchesPriority =
      filterPriority === "todas" || ticket.prioridade.toLowerCase() === filterPriority.toLowerCase()
    const matchesSearch =
      searchTerm === "" ||
      ticket.assunto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.solicitante.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesStatus && matchesPriority && matchesSearch
  })

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "aberto":
        return <AlertCircle className="w-4 h-4" />
      case "em andamento":
        return <Clock className="w-4 h-4" />
      case "resolvido":
        return <CheckCircle className="w-4 h-4" />
      case "atrasado":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "aberto":
        return "bg-blue-100 text-blue-800"
      case "em andamento":
        return "bg-yellow-100 text-yellow-800"
      case "resolvido":
        return "bg-green-100 text-green-800"
      case "atrasado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (prioridade: string) => {
    switch (prioridade.toLowerCase()) {
      case "alta":
        return "bg-red-100 text-red-800"
      case "média":
        return "bg-orange-100 text-orange-800"
      case "baixa":
        return "bg-green-100 text-green-800"
      case "crítica":
        return "bg-red-200 text-red-900"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleAssignTicket = (ticketId: string, memberId: string) => {
    console.log(`Atribuindo chamado ${ticketId} para membro ${memberId}`)
    // Aqui seria feita a atualização via API
  }

  const handleUpdateStatus = (ticketId: string, newStatus: string) => {
    console.log(`Atualizando status do chamado ${ticketId} para ${newStatus}`)
    // Aqui seria feita a atualização via API
  }

  const handleSendResponse = () => {
    if (selectedTicket && responseText.trim()) {
      console.log(`Enviando resposta para ${selectedTicket.id}: ${responseText}`)
      setResponseText("")
      setSelectedTicket(null)
      // Aqui seria feita a atualização via API
    }
  }

  const isOverdue = (prazoSLA: string) => {
    return new Date(prazoSLA) < new Date()
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestão de Chamados - TI</h1>
          <p className="text-muted-foreground">Gerencie todos os chamados do seu departamento</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-emerald-50">
            SLA: {departmentStats.slaAtendido}%
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{departmentStats.total}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{departmentStats.abertos}</p>
                <p className="text-xs text-muted-foreground">Abertos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">{departmentStats.emAndamento}</p>
                <p className="text-xs text-muted-foreground">Em Andamento</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{departmentStats.resolvidos}</p>
                <p className="text-xs text-muted-foreground">Resolvidos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <div>
                <p className="text-2xl font-bold">{departmentStats.atrasados}</p>
                <p className="text-xs text-muted-foreground">Atrasados</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              <div>
                <p className="text-2xl font-bold">{departmentStats.slaAtendido}%</p>
                <p className="text-xs text-muted-foreground">SLA</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-gray-500" />
              <Input
                placeholder="Buscar chamados..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos Status</SelectItem>
                <SelectItem value="aberto">Aberto</SelectItem>
                <SelectItem value="em andamento">Em Andamento</SelectItem>
                <SelectItem value="resolvido">Resolvido</SelectItem>
                <SelectItem value="atrasado">Atrasado</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Prioridade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas</SelectItem>
                <SelectItem value="crítica">Crítica</SelectItem>
                <SelectItem value="alta">Alta</SelectItem>
                <SelectItem value="média">Média</SelectItem>
                <SelectItem value="baixa">Baixa</SelectItem>
              </SelectContent>
            </Select>

            <Badge variant="secondary">{filteredTickets.length} chamados</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Tickets List */}
      <Card>
        <CardHeader>
          <CardTitle>Chamados do Departamento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTickets.map((ticket) => (
              <div
                key={ticket.id}
                className={`border rounded-lg p-4 space-y-3 ${
                  isOverdue(ticket.prazoSLA) && ticket.status !== "Resolvido" ? "border-red-200 bg-red-50" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{ticket.id}</span>
                    <Badge className={getPriorityColor(ticket.prioridade)}>{ticket.prioridade}</Badge>
                    <Badge className={getStatusColor(ticket.status)}>
                      {getStatusIcon(ticket.status)}
                      <span className="ml-1">{ticket.status}</span>
                    </Badge>
                    {isOverdue(ticket.prazoSLA) && ticket.status !== "Resolvido" && (
                      <Badge variant="destructive">SLA Vencido</Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => setSelectedTicket(ticket)}>
                          <Eye className="h-3 w-3 mr-1" />
                          Ver
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Detalhes do Chamado {ticket.id}</DialogTitle>
                          <DialogDescription>Gerencie e responda ao chamado</DialogDescription>
                        </DialogHeader>

                        {selectedTicket && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Solicitante</Label>
                                <p className="text-sm">{selectedTicket.solicitante}</p>
                                <p className="text-xs text-muted-foreground">{selectedTicket.emailSolicitante}</p>
                              </div>
                              <div>
                                <Label>Prazo SLA</Label>
                                <p className="text-sm">{new Date(selectedTicket.prazoSLA).toLocaleString("pt-BR")}</p>
                              </div>
                            </div>

                            <div>
                              <Label>Assunto</Label>
                              <p className="text-sm font-medium">{selectedTicket.assunto}</p>
                            </div>

                            <div>
                              <Label>Descrição</Label>
                              <p className="text-sm">{selectedTicket.descricao}</p>
                            </div>

                            {selectedTicket.resposta && (
                              <div>
                                <Label>Resposta Anterior</Label>
                                <p className="text-sm bg-gray-50 p-2 rounded">{selectedTicket.resposta}</p>
                              </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Atribuir para</Label>
                                <Select
                                  onValueChange={(value) => handleAssignTicket(selectedTicket.id, value)}
                                  defaultValue={selectedTicket.responsavel}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Selecionar membro" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {teamMembers.map((member) => (
                                      <SelectItem key={member.id} value={member.name}>
                                        {member.name} - {member.role}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              <div>
                                <Label>Status</Label>
                                <Select
                                  onValueChange={(value) => handleUpdateStatus(selectedTicket.id, value)}
                                  defaultValue={selectedTicket.status}
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Aberto">Aberto</SelectItem>
                                    <SelectItem value="Em andamento">Em Andamento</SelectItem>
                                    <SelectItem value="Aguardando cliente">Aguardando Cliente</SelectItem>
                                    <SelectItem value="Resolvido">Resolvido</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            <div>
                              <Label>Resposta</Label>
                              <Textarea
                                value={responseText}
                                onChange={(e) => setResponseText(e.target.value)}
                                placeholder="Digite sua resposta..."
                                rows={4}
                              />
                            </div>
                          </div>
                        )}

                        <DialogFooter>
                          <Button variant="outline" onClick={() => setSelectedTicket(null)}>
                            Cancelar
                          </Button>
                          <Button onClick={handleSendResponse} className="bg-emerald-600 hover:bg-emerald-700">
                            <Send className="h-3 w-3 mr-1" />
                            Enviar Resposta
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <Select onValueChange={(value) => handleUpdateStatus(ticket.id, value)}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Ações" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Em andamento">Iniciar</SelectItem>
                        <SelectItem value="Aguardando cliente">Aguardar Cliente</SelectItem>
                        <SelectItem value="Resolvido">Resolver</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <p className="font-medium">{ticket.assunto}</p>
                  <p className="text-sm text-gray-600 mt-1">{ticket.descricao}</p>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{ticket.solicitante}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(ticket.dataAbertura).toLocaleString("pt-BR")}</span>
                    </div>
                    {ticket.anexos && (
                      <span className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {ticket.anexos} anexo(s)
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {ticket.responsavel && (
                      <div className="flex items-center gap-1">
                        <UserCheck className="h-3 w-3" />
                        <span>{ticket.responsavel}</span>
                      </div>
                    )}
                    {ticket.tempoResposta && <span>Resposta: {ticket.tempoResposta}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

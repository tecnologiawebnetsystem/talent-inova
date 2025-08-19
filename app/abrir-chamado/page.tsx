"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  Send,
  AlertCircle,
  Clock,
  CheckCircle,
  FileText,
  Upload,
  X,
  Building2,
  User,
  MessageSquare,
  Paperclip,
} from "lucide-react"

interface Attachment {
  id: string
  name: string
  size: string
  type: string
}

interface Ticket {
  id: string
  assunto: string
  departamento: string
  categoria: string
  status: string
  prioridade: string
  data: string
  dataAtualizacao?: string
  responsavel?: string
  anexos?: Attachment[]
  descricao: string
}

export default function AbrirChamadoPage() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    departamento: "",
    categoria: "",
    prioridade: "",
    assunto: "",
    descricao: "",
  })
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [activeTab, setActiveTab] = useState("novo")

  const departamentos = [
    {
      id: "ti",
      name: "Tecnologia da Informação",
      email: "ti@servicospro.com",
      responsavel: "Carlos Silva",
      tempoResposta: "2-4 horas",
    },
    {
      id: "rh",
      name: "Recursos Humanos",
      email: "rh@servicospro.com",
      responsavel: "Ana Santos",
      tempoResposta: "4-8 horas",
    },
    {
      id: "financeiro",
      name: "Financeiro",
      email: "financeiro@servicospro.com",
      responsavel: "Roberto Lima",
      tempoResposta: "1-2 horas",
    },
    {
      id: "comercial",
      name: "Comercial",
      email: "comercial@servicospro.com",
      responsavel: "Mariana Costa",
      tempoResposta: "2-6 horas",
    },
    {
      id: "operacional",
      name: "Operacional",
      email: "operacional@servicospro.com",
      responsavel: "Pedro Oliveira",
      tempoResposta: "1-3 horas",
    },
  ]

  const meusChamados: Ticket[] = [
    {
      id: "#TI-001",
      assunto: "Problema no sistema de ponto eletrônico",
      departamento: "Tecnologia da Informação",
      categoria: "Sistema",
      status: "Em andamento",
      prioridade: "Alta",
      data: "2024-01-15",
      dataAtualizacao: "2024-01-16",
      responsavel: "Carlos Silva",
      descricao: "O sistema não está registrando os pontos corretamente desde ontem.",
      anexos: [{ id: "1", name: "screenshot-erro.png", size: "245 KB", type: "image" }],
    },
    {
      id: "#RH-002",
      assunto: "Solicitação de férias",
      departamento: "Recursos Humanos",
      categoria: "Solicitação",
      status: "Aguardando aprovação",
      prioridade: "Média",
      data: "2024-01-10",
      responsavel: "Ana Santos",
      descricao: "Gostaria de solicitar férias para o período de 15/02 a 01/03.",
    },
    {
      id: "#FIN-003",
      assunto: "Erro no cálculo do holerite",
      departamento: "Financeiro",
      categoria: "Erro",
      status: "Resolvido",
      prioridade: "Alta",
      data: "2024-01-08",
      dataAtualizacao: "2024-01-09",
      responsavel: "Roberto Lima",
      descricao: "O valor das horas extras não está sendo calculado corretamente.",
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const selectedDept = departamentos.find((d) => d.id === formData.departamento)
    console.log("Chamado enviado para:", selectedDept?.name)
    console.log("Email do departamento:", selectedDept?.email)
    console.log("Dados do chamado:", formData)
    console.log("Anexos:", attachments)

    // Reset form
    setFormData({ departamento: "", categoria: "", prioridade: "", assunto: "", descricao: "" })
    setAttachments([])
    setActiveTab("meus")
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newAttachments: Attachment[] = Array.from(files).map((file) => ({
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
        type: file.type.startsWith("image/") ? "image" : "document",
      }))
      setAttachments([...attachments, ...newAttachments])
    }
  }

  const removeAttachment = (id: string) => {
    setAttachments(attachments.filter((att) => att.id !== id))
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Em andamento":
        return <Clock className="w-4 h-4" />
      case "Resolvido":
        return <CheckCircle className="w-4 h-4" />
      case "Aguardando aprovação":
        return <AlertCircle className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Em andamento":
        return "bg-blue-100 text-blue-800"
      case "Resolvido":
        return "bg-green-100 text-green-800"
      case "Aguardando aprovação":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (prioridade: string) => {
    switch (prioridade) {
      case "Alta":
        return "bg-red-100 text-red-800"
      case "Média":
        return "bg-orange-100 text-orange-800"
      case "Baixa":
        return "bg-green-100 text-green-800"
      case "Crítica":
        return "bg-red-200 text-red-900"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const selectedDepartment = departamentos.find((d) => d.id === formData.departamento)

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sistema de Chamados</h1>
          <p className="text-muted-foreground">Abra chamados e acompanhe suas solicitações por departamento</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="novo">Novo Chamado</TabsTrigger>
            <TabsTrigger value="meus">Meus Chamados</TabsTrigger>
            <TabsTrigger value="departamentos">Departamentos</TabsTrigger>
          </TabsList>

          <TabsContent value="novo" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Abrir Novo Chamado
                    </CardTitle>
                    <CardDescription>Selecione o departamento e descreva sua solicitação</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="departamento">Departamento de Destino</Label>
                          <Select
                            value={formData.departamento}
                            onValueChange={(value) => setFormData({ ...formData, departamento: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o departamento" />
                            </SelectTrigger>
                            <SelectContent>
                              {departamentos.map((dept) => (
                                <SelectItem key={dept.id} value={dept.id}>
                                  <div className="flex items-center gap-2">
                                    <Building2 className="w-4 h-4" />
                                    {dept.name}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="categoria">Categoria</Label>
                          <Select
                            value={formData.categoria}
                            onValueChange={(value) => setFormData({ ...formData, categoria: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione a categoria" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="sistema">Sistema/Técnico</SelectItem>
                              <SelectItem value="solicitacao">Solicitação</SelectItem>
                              <SelectItem value="erro">Erro/Bug</SelectItem>
                              <SelectItem value="duvida">Dúvida</SelectItem>
                              <SelectItem value="melhoria">Melhoria</SelectItem>
                              <SelectItem value="outros">Outros</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="prioridade">Prioridade</Label>
                        <Select
                          value={formData.prioridade}
                          onValueChange={(value) => setFormData({ ...formData, prioridade: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione a prioridade" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="baixa">Baixa - Não urgente</SelectItem>
                            <SelectItem value="media">Média - Prazo normal</SelectItem>
                            <SelectItem value="alta">Alta - Urgente</SelectItem>
                            <SelectItem value="critica">Crítica - Emergencial</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="assunto">Assunto</Label>
                        <Input
                          id="assunto"
                          value={formData.assunto}
                          onChange={(e) => setFormData({ ...formData, assunto: e.target.value })}
                          placeholder="Resumo claro do problema ou solicitação"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="descricao">Descrição Detalhada</Label>
                        <Textarea
                          id="descricao"
                          value={formData.descricao}
                          onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                          placeholder="Descreva detalhadamente o problema, incluindo passos para reproduzir, mensagens de erro, etc."
                          rows={5}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Anexos</Label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                          <div className="text-center">
                            <Upload className="mx-auto h-8 w-8 text-gray-400" />
                            <div className="mt-2">
                              <label htmlFor="file-upload" className="cursor-pointer">
                                <span className="text-sm text-emerald-600 hover:text-emerald-500">
                                  Clique para fazer upload
                                </span>
                                <input
                                  id="file-upload"
                                  type="file"
                                  multiple
                                  className="hidden"
                                  onChange={handleFileUpload}
                                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                                />
                              </label>
                              <p className="text-xs text-gray-500 mt-1">PDF, DOC, JPG, PNG até 10MB cada</p>
                            </div>
                          </div>
                        </div>

                        {attachments.length > 0 && (
                          <div className="space-y-2">
                            {attachments.map((attachment) => (
                              <div
                                key={attachment.id}
                                className="flex items-center justify-between p-2 bg-gray-50 rounded"
                              >
                                <div className="flex items-center gap-2">
                                  <Paperclip className="w-4 h-4 text-gray-500" />
                                  <span className="text-sm">{attachment.name}</span>
                                  <span className="text-xs text-gray-500">({attachment.size})</span>
                                </div>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeAttachment(attachment.id)}
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                        <Send className="w-4 h-4 mr-2" />
                        Enviar Chamado
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4">
                {selectedDepartment && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Informações do Departamento</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-emerald-600" />
                        <span className="font-medium">{selectedDepartment.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="text-sm">Responsável: {selectedDepartment.responsavel}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm">Tempo de resposta: {selectedDepartment.tempoResposta}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-gray-500" />
                        <span className="text-sm">{selectedDepartment.email}</span>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Dicas para um Bom Chamado</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-gray-600">
                    <p>• Seja específico no assunto</p>
                    <p>• Descreva os passos para reproduzir o problema</p>
                    <p>• Inclua screenshots quando possível</p>
                    <p>• Mencione mensagens de erro exatas</p>
                    <p>• Informe quando o problema começou</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="meus" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Meus Chamados
                </CardTitle>
                <CardDescription>Acompanhe o status das suas solicitações</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {meusChamados.map((chamado) => (
                    <div key={chamado.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{chamado.id}</span>
                          <Badge variant="outline">{chamado.departamento}</Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getPriorityColor(chamado.prioridade)}>{chamado.prioridade}</Badge>
                          <Badge className={getStatusColor(chamado.status)}>
                            {getStatusIcon(chamado.status)}
                            <span className="ml-1">{chamado.status}</span>
                          </Badge>
                        </div>
                      </div>

                      <div>
                        <p className="font-medium">{chamado.assunto}</p>
                        <p className="text-sm text-gray-600 mt-1">{chamado.descricao}</p>
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <span>Aberto em {new Date(chamado.data).toLocaleDateString("pt-BR")}</span>
                          {chamado.dataAtualizacao && (
                            <span>Atualizado em {new Date(chamado.dataAtualizacao).toLocaleDateString("pt-BR")}</span>
                          )}
                        </div>
                        {chamado.responsavel && <span>Responsável: {chamado.responsavel}</span>}
                      </div>

                      {chamado.anexos && chamado.anexos.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Paperclip className="w-3 h-3" />
                          <span>{chamado.anexos.length} anexo(s)</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="departamentos" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {departamentos.map((dept) => (
                <Card key={dept.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-emerald-600" />
                      {dept.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <User className="w-4 h-4 text-gray-500" />
                      <span>Responsável: {dept.responsavel}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span>Resposta: {dept.tempoResposta}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MessageSquare className="w-4 h-4 text-gray-500" />
                      <span>{dept.email}</span>
                    </div>
                    <Button
                      className="w-full mt-4 bg-transparent"
                      variant="outline"
                      onClick={() => {
                        setFormData({ ...formData, departamento: dept.id })
                        setActiveTab("novo")
                      }}
                    >
                      Abrir Chamado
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

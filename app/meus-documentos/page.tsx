"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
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
  Upload,
  FileText,
  Download,
  Eye,
  Search,
  Plus,
  Trash2,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Scan,
  Shield,
  History,
  Share,
  Star,
  Filter,
  Calendar,
  User,
  Building,
  CreditCard,
  Heart,
  GraduationCap,
  Briefcase,
} from "lucide-react"

export default function MeusDocumentosPage() {
  const [activeTab, setActiveTab] = useState("documentos")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("todos")
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [ocrEnabled, setOcrEnabled] = useState(true)

  const categorias = [
    { value: "todos", label: "Todos os Documentos", icon: FileText, count: 24 },
    { value: "pessoais", label: "Documentos Pessoais", icon: User, count: 8 },
    { value: "profissionais", label: "Documentos Profissionais", icon: Briefcase, count: 6 },
    { value: "financeiros", label: "Documentos Financeiros", icon: CreditCard, count: 4 },
    { value: "medicos", label: "Documentos Médicos", icon: Heart, count: 3 },
    { value: "educacionais", label: "Documentos Educacionais", icon: GraduationCap, count: 2 },
    { value: "juridicos", label: "Documentos Jurídicos", icon: Building, count: 1 },
  ]

  const documentos = [
    {
      id: 1,
      nome: "RG - Documento de Identidade",
      categoria: "pessoais",
      tipo: "PDF",
      tamanho: "2.1 MB",
      dataUpload: "2024-01-15",
      dataVencimento: "2029-01-15",
      status: "aprovado",
      versao: "1.2",
      ocrProcessado: true,
      dadosExtraidos: {
        numero: "12.345.678-9",
        nome: "João Silva Santos",
        nascimento: "01/01/1990",
      },
      historico: [
        { data: "2024-01-15", acao: "Upload inicial", usuario: "João Silva" },
        { data: "2024-01-20", acao: "Aprovado pelo RH", usuario: "Maria Santos" },
      ],
      tags: ["identidade", "obrigatório"],
      favorito: true,
      compartilhado: false,
      assinado: true,
    },
    {
      id: 2,
      nome: "CPF - Cadastro de Pessoa Física",
      categoria: "pessoais",
      tipo: "PDF",
      tamanho: "1.8 MB",
      dataUpload: "2024-01-15",
      dataVencimento: null,
      status: "aprovado",
      versao: "1.0",
      ocrProcessado: true,
      dadosExtraidos: {
        numero: "123.456.789-00",
        nome: "João Silva Santos",
        situacao: "Regular",
      },
      historico: [{ data: "2024-01-15", acao: "Upload e aprovação automática", usuario: "Sistema" }],
      tags: ["cpf", "obrigatório"],
      favorito: false,
      compartilhado: true,
      assinado: false,
    },
    {
      id: 3,
      nome: "Comprovante de Residência",
      categoria: "pessoais",
      tipo: "PDF",
      tamanho: "3.2 MB",
      dataUpload: "2024-01-20",
      dataVencimento: "2024-04-20",
      status: "pendente",
      versao: "1.0",
      ocrProcessado: false,
      dadosExtraidos: null,
      historico: [
        { data: "2024-01-20", acao: "Upload realizado", usuario: "João Silva" },
        { data: "2024-01-21", acao: "Em análise pelo RH", usuario: "Sistema" },
      ],
      tags: ["residência", "temporário"],
      favorito: false,
      compartilhado: false,
      assinado: false,
    },
    {
      id: 4,
      nome: "Diploma de Graduação",
      categoria: "educacionais",
      tipo: "PDF",
      tamanho: "4.5 MB",
      dataUpload: "2024-01-10",
      dataVencimento: null,
      status: "aprovado",
      versao: "1.1",
      ocrProcessado: true,
      dadosExtraidos: {
        instituicao: "Universidade de São Paulo",
        curso: "Engenharia de Software",
        conclusao: "2020",
      },
      historico: [
        { data: "2024-01-10", acao: "Upload inicial", usuario: "João Silva" },
        { data: "2024-01-12", acao: "Validação acadêmica", usuario: "RH Educacional" },
        { data: "2024-01-15", acao: "Aprovado", usuario: "Maria Santos" },
      ],
      tags: ["diploma", "graduação", "validado"],
      favorito: true,
      compartilhado: false,
      assinado: true,
    },
    {
      id: 5,
      nome: "Exame Médico Admissional",
      categoria: "medicos",
      tipo: "PDF",
      tamanho: "2.8 MB",
      dataUpload: "2024-01-25",
      dataVencimento: "2025-01-25",
      status: "aprovado",
      versao: "1.0",
      ocrProcessado: true,
      dadosExtraidos: {
        medico: "Dr. Carlos Lima",
        resultado: "Apto para o trabalho",
        data: "25/01/2024",
      },
      historico: [
        { data: "2024-01-25", acao: "Upload e processamento OCR", usuario: "João Silva" },
        { data: "2024-01-26", acao: "Validação médica", usuario: "Medicina do Trabalho" },
      ],
      tags: ["exame", "admissional", "válido"],
      favorito: false,
      compartilhado: true,
      assinado: true,
    },
  ]

  const documentosSolicitados = [
    {
      id: 1,
      nome: "Certidão de Nascimento",
      categoria: "pessoais",
      solicitadoPor: "RH - Cadastro",
      prazo: "2024-02-15",
      prioridade: "alta",
      observacoes: "Necessário para completar cadastro familiar",
      status: "pendente",
    },
    {
      id: 2,
      nome: "Comprovante de Escolaridade",
      categoria: "educacionais",
      solicitadoPor: "RH - Desenvolvimento",
      prazo: "2024-02-20",
      prioridade: "media",
      observacoes: "Para programa de capacitação interna",
      status: "pendente",
    },
    {
      id: 3,
      nome: "Exame Periódico",
      categoria: "medicos",
      solicitadoPor: "Medicina do Trabalho",
      prazo: "2024-02-10",
      prioridade: "alta",
      observacoes: "Exame anual obrigatório - agendar com antecedência",
      status: "urgente",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "aprovado":
        return "bg-green-100 text-green-800"
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "rejeitado":
        return "bg-red-100 text-red-800"
      case "expirado":
        return "bg-gray-100 text-gray-800"
      case "urgente":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPrioridadeColor = (prioridade: string) => {
    switch (prioridade) {
      case "alta":
        return "bg-red-100 text-red-800"
      case "media":
        return "bg-yellow-100 text-yellow-800"
      case "baixa":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "aprovado":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pendente":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "rejeitado":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "urgente":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const filteredDocumentos = documentos.filter((doc) => {
    const matchesSearch =
      doc.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "todos" || doc.categoria === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleFileUpload = (files: FileList | null) => {
    if (files) {
      setSelectedFiles(Array.from(files))
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold">Central de Documentos</h1>
            <p className="text-muted-foreground">Gestão inteligente de documentos com OCR e validação automática</p>
          </div>

          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Plus className="h-4 w-4 mr-2" />
                Novo Documento
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Scan className="h-5 w-5 text-emerald-600" />
                  Upload Inteligente de Documentos
                </DialogTitle>
                <DialogDescription>Sistema avançado com OCR automático e validação de dados</DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="categoria">Categoria do Documento</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {categorias.slice(1).map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          <div className="flex items-center gap-2">
                            <cat.icon className="h-4 w-4" />
                            {cat.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Arraste arquivos aqui</h3>
                  <p className="text-muted-foreground mb-4">ou clique para selecionar</p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button asChild>
                    <label htmlFor="file-upload" className="cursor-pointer">
                      Selecionar Arquivos
                    </label>
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">Suporte: PDF, JPG, PNG até 10MB cada</p>
                </div>

                {selectedFiles.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium">Arquivos Selecionados:</h4>
                    {selectedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          <span className="text-sm">{file.name}</span>
                          <Badge variant="outline">{(file.size / 1024 / 1024).toFixed(1)} MB</Badge>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Switch id="ocr" checked={ocrEnabled} onCheckedChange={setOcrEnabled} />
                    <Label htmlFor="ocr" className="flex items-center gap-2">
                      <Scan className="h-4 w-4" />
                      Processamento OCR Automático
                    </Label>
                  </div>

                  <div>
                    <Label htmlFor="tags">Tags (opcional)</Label>
                    <Input id="tags" placeholder="Ex: obrigatório, temporário, validado" />
                  </div>

                  <div>
                    <Label htmlFor="observacoes">Observações</Label>
                    <Textarea id="observacoes" placeholder="Informações adicionais sobre o documento..." />
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  <Upload className="h-4 w-4 mr-2" />
                  Fazer Upload
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total de Documentos</p>
                  <p className="text-2xl font-bold">24</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Aprovados</p>
                  <p className="text-2xl font-bold text-green-600">20</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pendentes</p>
                  <p className="text-2xl font-bold text-yellow-600">3</p>
                </div>
                <AlertCircle className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Vencendo</p>
                  <p className="text-2xl font-bold text-red-600">1</p>
                </div>
                <Calendar className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="documentos">Meus Documentos</TabsTrigger>
            <TabsTrigger value="solicitados">Solicitados pelo RH</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="documentos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Filtros e Busca</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 items-end">
                  <div className="flex-1">
                    <Label htmlFor="search">Buscar documentos</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="search"
                        placeholder="Buscar por nome, categoria ou tags..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="categoria">Categoria</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categorias.map((cat) => (
                          <SelectItem key={cat.value} value={cat.value}>
                            <div className="flex items-center gap-2">
                              <cat.icon className="h-4 w-4" />
                              {cat.label} ({cat.count})
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Mais Filtros
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {filteredDocumentos.map((doc) => (
                <Card key={doc.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(doc.status)}
                          <h3 className="font-semibold text-lg">{doc.nome}</h3>
                          {doc.favorito && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                          {doc.assinado && <Shield className="h-4 w-4 text-green-600" />}
                        </div>
                        <Badge className={getStatusColor(doc.status)}>{doc.status}</Badge>
                        <Badge variant="outline">v{doc.versao}</Badge>
                        {doc.ocrProcessado && (
                          <Badge variant="outline" className="bg-purple-50 text-purple-700">
                            <Scan className="h-3 w-3 mr-1" />
                            OCR
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          Visualizar
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm">
                          <History className="h-4 w-4 mr-1" />
                          Histórico
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share className="h-4 w-4 mr-1" />
                          Compartilhar
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                      <div>
                        <span className="font-medium text-muted-foreground">Tipo:</span>
                        <p>
                          {doc.tipo} • {doc.tamanho}
                        </p>
                      </div>
                      <div>
                        <span className="font-medium text-muted-foreground">Upload:</span>
                        <p>{new Date(doc.dataUpload).toLocaleDateString("pt-BR")}</p>
                      </div>
                      {doc.dataVencimento && (
                        <div>
                          <span className="font-medium text-muted-foreground">Vencimento:</span>
                          <p className={new Date(doc.dataVencimento) < new Date() ? "text-red-600 font-medium" : ""}>
                            {new Date(doc.dataVencimento).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                      )}
                      <div>
                        <span className="font-medium text-muted-foreground">Categoria:</span>
                        <p className="capitalize">{doc.categoria}</p>
                      </div>
                    </div>

                    {doc.dadosExtraidos && (
                      <div className="p-3 bg-purple-50 rounded-lg mb-3">
                        <p className="text-sm font-medium text-purple-800 mb-2">Dados Extraídos (OCR):</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                          {Object.entries(doc.dadosExtraidos).map(([key, value]) => (
                            <div key={key}>
                              <span className="font-medium capitalize">{key}:</span>
                              <span className="ml-1 text-purple-700">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm font-medium text-muted-foreground">Tags:</span>
                      {doc.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Histórico resumido */}
                    <div className="border-t pt-3">
                      <p className="text-sm font-medium text-muted-foreground mb-2">Última atividade:</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{doc.historico[doc.historico.length - 1].acao}</span>
                        <span>•</span>
                        <span>{doc.historico[doc.historico.length - 1].data}</span>
                        <span>•</span>
                        <span>{doc.historico[doc.historico.length - 1].usuario}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="solicitados" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Documentos Solicitados pelo RH</CardTitle>
                <CardDescription>Documentos que você precisa enviar</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {documentosSolicitados.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(doc.status)}
                          <div>
                            <h3 className="font-medium">{doc.nome}</h3>
                            <p className="text-sm text-muted-foreground">
                              Solicitado por: {doc.solicitadoPor} • Prazo:{" "}
                              {new Date(doc.prazo).toLocaleDateString("pt-BR")}
                            </p>
                            {doc.observacoes && <p className="text-sm text-blue-600 mt-1">{doc.observacoes}</p>}
                          </div>
                        </div>
                        <Badge className={getPrioridadeColor(doc.prioridade)}>{doc.prioridade}</Badge>
                      </div>
                      <Button className="bg-emerald-600 hover:bg-emerald-700">
                        <Upload className="h-4 w-4 mr-2" />
                        Enviar Documento
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Distribuição por Categoria</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {categorias.slice(1).map((categoria) => (
                    <div key={categoria.value}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="flex items-center gap-2">
                          <categoria.icon className="h-4 w-4" />
                          {categoria.label}
                        </span>
                        <span className="font-medium">{categoria.count}</span>
                      </div>
                      <Progress value={(categoria.count / 24) * 100} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Status dos Documentos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">83%</p>
                    <p className="text-sm text-muted-foreground">Taxa de aprovação</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Documentos Aprovados</span>
                      <span className="font-medium text-green-600">20</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Aguardando Análise</span>
                      <span className="font-medium text-yellow-600">3</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Rejeitados</span>
                      <span className="font-medium text-red-600">1</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="configuracoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações de Documentos</CardTitle>
                <CardDescription>Personalize suas preferências</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>OCR Automático</Label>
                    <p className="text-sm text-muted-foreground">Processar automaticamente documentos com OCR</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Notificações de Vencimento</Label>
                    <p className="text-sm text-muted-foreground">Receber alertas sobre documentos vencendo</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Backup Automático</Label>
                    <p className="text-sm text-muted-foreground">Fazer backup automático dos documentos</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Assinatura Digital</Label>
                    <p className="text-sm text-muted-foreground">Habilitar assinatura digital nos documentos</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

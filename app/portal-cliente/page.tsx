import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  FolderOpen,
  Clock,
  CheckCircle,
  MessageSquare,
  FileText,
  CreditCard,
  Star,
  Download,
  Eye,
  Calendar,
  Users,
  AlertCircle,
  ThumbsUp,
  Send,
  Bell,
  Plus,
} from "lucide-react"

export default function PortalClientePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Portal do Cliente</h1>
            <p className="text-slate-600 mt-1">Acompanhe seus projetos e serviços em tempo real</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Bell className="h-4 w-4" />
              Notificações
              <Badge variant="destructive" className="ml-1">
                3
              </Badge>
            </Button>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>TC</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">Tech Corp</div>
                <div className="text-sm text-muted-foreground">Cliente Premium</div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
              <FolderOpen className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600">2 em andamento</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendências</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-orange-600">Aguardando aprovação</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Concluídos</CardTitle>
              <CheckCircle className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-emerald-600">Este ano</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Satisfação</CardTitle>
              <Star className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.9</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-purple-600">Média geral</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="projetos" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="projetos">Projetos</TabsTrigger>
            <TabsTrigger value="propostas">Propostas</TabsTrigger>
            <TabsTrigger value="comunicacao">Comunicação</TabsTrigger>
            <TabsTrigger value="documentos">Documentos</TabsTrigger>
            <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
            <TabsTrigger value="suporte">Suporte</TabsTrigger>
          </TabsList>

          {/* Projetos Tab */}
          <TabsContent value="projetos" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[
                {
                  name: "Sistema de Gestão Interna",
                  status: "Em Andamento",
                  progress: 75,
                  team: ["JS", "MS", "PC"],
                  deadline: "15/02/2024",
                  budget: "R$ 85.000",
                  phase: "Desenvolvimento",
                },
                {
                  name: "App Mobile Corporativo",
                  status: "Em Andamento",
                  progress: 45,
                  team: ["AO", "RF", "LM"],
                  deadline: "28/02/2024",
                  budget: "R$ 120.000",
                  phase: "Design",
                },
                {
                  name: "Integração API Terceiros",
                  status: "Aguardando Aprovação",
                  progress: 90,
                  team: ["JS", "PC"],
                  deadline: "10/02/2024",
                  budget: "R$ 45.000",
                  phase: "Testes",
                },
              ].map((project, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      <Badge
                        variant={
                          project.status === "Em Andamento"
                            ? "default"
                            : project.status === "Aguardando Aprovação"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <CardDescription>Fase atual: {project.phase}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progresso</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Prazo</div>
                        <div className="font-medium flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {project.deadline}
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Orçamento</div>
                        <div className="font-medium">{project.budget}</div>
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Equipe</div>
                      <div className="flex items-center gap-2">
                        {project.team.map((member, i) => (
                          <Avatar key={i} className="w-6 h-6">
                            <AvatarFallback className="text-xs">{member}</AvatarFallback>
                          </Avatar>
                        ))}
                        <span className="text-xs text-muted-foreground">+{project.team.length} membros</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2 border-t">
                      <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
                        <Eye className="h-3 w-3" />
                        Detalhes
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
                        <MessageSquare className="h-3 w-3" />
                        Chat
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Propostas Tab */}
          <TabsContent value="propostas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Propostas Pendentes
                </CardTitle>
                <CardDescription>Propostas aguardando sua aprovação</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      title: "Expansão do Sistema de Gestão",
                      description: "Adição de módulos de RH e Financeiro",
                      value: "R$ 65.000",
                      deadline: "20/01/2024",
                      status: "Pendente",
                    },
                    {
                      title: "Manutenção Anual - App Mobile",
                      description: "Suporte técnico e atualizações por 12 meses",
                      value: "R$ 24.000",
                      deadline: "25/01/2024",
                      status: "Pendente",
                    },
                  ].map((proposal, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{proposal.title}</div>
                        <div className="text-sm text-muted-foreground mt-1">{proposal.description}</div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>Válida até: {proposal.deadline}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-bold text-lg">{proposal.value}</div>
                          <Badge variant="secondary">{proposal.status}</Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            Ver
                          </Button>
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                            <ThumbsUp className="h-3 w-3 mr-1" />
                            Aprovar
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Comunicação Tab */}
          <TabsContent value="comunicacao" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Chat com a Equipe
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 h-96 overflow-y-auto">
                    {[
                      {
                        sender: "João Silva",
                        message: "Olá! O módulo de relatórios está pronto para revisão.",
                        time: "14:30",
                        isTeam: true,
                      },
                      {
                        sender: "Você",
                        message: "Perfeito! Vou revisar ainda hoje. Quando podemos agendar uma apresentação?",
                        time: "14:35",
                        isTeam: false,
                      },
                      {
                        sender: "Maria Santos",
                        message: "Que tal amanhã às 15h? Posso preparar uma demo completa.",
                        time: "14:40",
                        isTeam: true,
                      },
                      {
                        sender: "Você",
                        message: "Perfeito! Confirmo presença.",
                        time: "14:42",
                        isTeam: false,
                      },
                    ].map((msg, index) => (
                      <div key={index} className={`flex ${msg.isTeam ? "justify-start" : "justify-end"}`}>
                        <div className={`max-w-xs p-3 rounded-lg ${msg.isTeam ? "bg-slate-100" : "bg-emerald-100"}`}>
                          <div className="text-xs text-muted-foreground mb-1">
                            {msg.sender} - {msg.time}
                          </div>
                          <div className="text-sm">{msg.message}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-4 pt-4 border-t">
                    <input
                      type="text"
                      placeholder="Digite sua mensagem..."
                      className="flex-1 px-3 py-2 border rounded-lg text-sm"
                    />
                    <Button size="sm" className="gap-2">
                      <Send className="h-3 w-3" />
                      Enviar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Equipe do Projeto
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "João Silva", role: "Gerente de Projeto", status: "online" },
                      { name: "Maria Santos", role: "Desenvolvedora", status: "online" },
                      { name: "Pedro Costa", role: "Designer", status: "away" },
                      { name: "Ana Oliveira", role: "QA Tester", status: "offline" },
                    ].map((member, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="text-xs">
                              {member.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div
                            className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                              member.status === "online"
                                ? "bg-emerald-500"
                                : member.status === "away"
                                  ? "bg-yellow-500"
                                  : "bg-slate-400"
                            }`}
                          ></div>
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium">{member.name}</div>
                          <div className="text-xs text-muted-foreground">{member.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Documentos Tab */}
          <TabsContent value="documentos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Documentos do Projeto
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Especificação Técnica - Sistema Gestão.pdf", size: "2.4 MB", date: "15/01/2024" },
                    { name: "Wireframes - App Mobile.fig", size: "8.1 MB", date: "12/01/2024" },
                    { name: "Contrato de Desenvolvimento.pdf", size: "1.2 MB", date: "08/01/2024" },
                    { name: "Manual do Usuário - v1.0.pdf", size: "3.7 MB", date: "10/01/2024" },
                    { name: "Relatório de Testes - Janeiro.pdf", size: "1.8 MB", date: "14/01/2024" },
                  ].map((doc, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <div>
                          <div className="font-medium text-sm">{doc.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {doc.size} • {doc.date}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Financeiro Tab */}
          <TabsContent value="financeiro" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Faturas Recentes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { number: "FAT-2024-001", amount: "R$ 25.000", date: "15/01/2024", status: "Paga" },
                      { number: "FAT-2024-002", amount: "R$ 30.000", date: "01/01/2024", status: "Paga" },
                      { number: "FAT-2024-003", amount: "R$ 20.000", date: "20/01/2024", status: "Pendente" },
                    ].map((invoice, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{invoice.number}</div>
                          <div className="text-sm text-muted-foreground">{invoice.date}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{invoice.amount}</div>
                          <Badge variant={invoice.status === "Paga" ? "default" : "secondary"}>{invoice.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Resumo Financeiro</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Contratado</span>
                    <span className="font-medium">R$ 250.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Já Faturado</span>
                    <span className="font-medium">R$ 75.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pendente</span>
                    <span className="font-medium">R$ 20.000</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="font-medium">Saldo Restante</span>
                    <span className="font-bold text-emerald-600">R$ 155.000</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Suporte Tab */}
          <TabsContent value="suporte" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Tickets de Suporte
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: "SUP-001",
                      title: "Erro no módulo de relatórios",
                      status: "Em Andamento",
                      priority: "Alta",
                      date: "14/01/2024",
                    },
                    {
                      id: "SUP-002",
                      title: "Solicitação de nova funcionalidade",
                      status: "Aguardando",
                      priority: "Média",
                      date: "12/01/2024",
                    },
                    {
                      id: "SUP-003",
                      title: "Dúvida sobre integração",
                      status: "Resolvido",
                      priority: "Baixa",
                      date: "10/01/2024",
                    },
                  ].map((ticket, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{ticket.id}</span>
                          <Badge
                            variant={
                              ticket.priority === "Alta"
                                ? "destructive"
                                : ticket.priority === "Média"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {ticket.priority}
                          </Badge>
                        </div>
                        <div className="text-sm mt-1">{ticket.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">{ticket.date}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            ticket.status === "Resolvido"
                              ? "default"
                              : ticket.status === "Em Andamento"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {ticket.status}
                        </Badge>
                        <Button size="sm" variant="outline">
                          Ver
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t">
                  <Button className="w-full gap-2">
                    <Plus className="h-4 w-4" />
                    Abrir Novo Ticket
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

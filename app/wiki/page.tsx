"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Users,
  Settings,
  CreditCard,
  Search,
  Book,
  Shield,
  Zap,
  Brain,
  Clock,
  Target,
  MessageSquare,
  Smartphone,
  ChevronRight,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

export default function WikiPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeSection, setActiveSection] = useState("overview")

  const sections = [
    { id: "overview", title: "Visão Geral", icon: Book },
    { id: "profiles", title: "Perfis de Usuário", icon: Users },
    { id: "features", title: "Funcionalidades", icon: Zap },
    { id: "business-rules", title: "Regras de Negócio", icon: Shield },
    { id: "workflows", title: "Fluxos de Trabalho", icon: Target },
    { id: "integrations", title: "Integrações", icon: Settings },
    { id: "security", title: "Segurança", icon: Shield },
    { id: "support", title: "Suporte", icon: MessageSquare },
  ]

  const userProfiles = [
    {
      name: "Administrador",
      color: "bg-red-500",
      permissions: [
        "Gestão completa do sistema",
        "Configurações avançadas",
        "Backup e restauração",
        "Gerenciamento de usuários",
        "Relatórios executivos",
      ],
      access: ["Todas as funcionalidades", "Configurações de sistema", "Logs de auditoria", "Integrações"],
    },
    {
      name: "Gerente",
      color: "bg-blue-500",
      permissions: [
        "Supervisão de equipes",
        "Aprovação de solicitações",
        "Relatórios gerenciais",
        "Gestão de projetos",
      ],
      access: ["Dashboard gerencial", "Relatórios de equipe", "Aprovações", "Metas e OKRs"],
    },
    {
      name: "Funcionário",
      color: "bg-green-500",
      permissions: ["Registro de ponto", "Solicitações pessoais", "Visualização de dados próprios", "Chat com IA"],
      access: ["Ponto eletrônico", "Meus dados", "Solicitações", "Assistente IA"],
    },
    {
      name: "Prestador de Serviço",
      color: "bg-orange-500",
      permissions: ["Controle de horas", "Faturamento", "Aprovação de trabalhos", "Relatórios de produtividade"],
      access: ["Controle de tempo", "Faturamento", "Projetos", "Pagamentos"],
    },
    {
      name: "RH",
      color: "bg-purple-500",
      permissions: ["Gestão de pessoal", "Admissão/Demissão", "Folha de pagamento", "Treinamentos"],
      access: ["Dashboard RH", "Gestão de funcionários", "Relatórios de RH", "Documentos"],
    },
    {
      name: "Financeiro",
      color: "bg-teal-500",
      permissions: ["Controle financeiro", "Faturamento", "Contas a pagar/receber", "Relatórios financeiros"],
      access: ["Dashboard financeiro", "Fluxo de caixa", "Faturamento", "Relatórios"],
    },
  ]

  const features = [
    {
      name: "ProdutivERP",
      icon: Target,
      description: "Sistema completo de monitoramento de produtividade com IA integrada",
      details: [
        "Monitoramento em tempo real de atividades",
        "Análise de produtividade com IA",
        "Relatórios detalhados de performance",
        "Alertas automáticos de baixa produtividade",
        "Integração com ferramentas de trabalho",
      ],
    },
    {
      name: "Assistente IA",
      icon: Brain,
      description: "IA especializada para cada perfil de usuário",
      details: [
        "Respostas contextuais por perfil",
        "Análise de dados em tempo real",
        "Sugestões inteligentes de otimização",
        "Automação de tarefas repetitivas",
        "Aprendizado contínuo do comportamento",
      ],
    },
    {
      name: "Ponto Eletrônico",
      icon: Clock,
      description: "Sistema avançado de controle de ponto com geolocalização",
      details: [
        "Registro por geolocalização",
        "Reconhecimento facial (opcional)",
        "Controle de jornada flexível",
        "Relatórios de frequência",
        "Integração com folha de pagamento",
      ],
    },
    {
      name: "Gestão Financeira",
      icon: CreditCard,
      description: "Controle financeiro completo com IA preditiva",
      details: [
        "Fluxo de caixa em tempo real",
        "Previsões financeiras com IA",
        "Controle de contas a pagar/receber",
        "Faturamento automatizado",
        "Relatórios fiscais",
      ],
    },
    {
      name: "Mobile App",
      icon: Smartphone,
      description: "Aplicativo móvel com funcionalidades offline",
      details: [
        "Acesso offline às funcionalidades principais",
        "Sincronização automática",
        "Notificações push",
        "Interface otimizada para mobile",
        "Biometria para segurança",
      ],
    },
  ]

  const businessRules = [
    {
      category: "Autenticação e Segurança",
      rules: [
        "Senhas devem ter no mínimo 8 caracteres",
        "Bloqueio automático após 5 tentativas incorretas",
        "Sessão expira após 8 horas de inatividade",
        "Logs de auditoria para todas as ações críticas",
        "Criptografia end-to-end para dados sensíveis",
      ],
    },
    {
      category: "Controle de Ponto",
      rules: [
        "Tolerância de 10 minutos para entrada/saída",
        "Registro obrigatório de localização",
        "Máximo 2 ajustes de ponto por mês",
        "Aprovação gerencial para horas extras",
        "Bloqueio de registro fora do horário permitido",
      ],
    },
    {
      category: "Aprovações",
      rules: [
        "Solicitações de férias com 15 dias de antecedência",
        "Aprovação automática para valores até R$ 500",
        "Duas aprovações para valores acima de R$ 5.000",
        "Timeout de 72h para aprovações pendentes",
        "Histórico completo de todas as aprovações",
      ],
    },
    {
      category: "Prestadores de Serviço",
      rules: [
        "Controle de horas mensais com limite configurável",
        "Aprovação obrigatória antes do faturamento",
        "Pagamento até 30 dias após aprovação",
        "Retenção de impostos conforme legislação",
        "Relatórios mensais obrigatórios",
      ],
    },
  ]

  const workflows = [
    {
      name: "Admissão de Funcionário",
      steps: [
        "RH cria perfil do novo funcionário",
        "Sistema gera credenciais temporárias",
        "Envio automático de email de boas-vindas",
        "Funcionário completa dados pessoais",
        "Aprovação final pelo gestor direto",
      ],
    },
    {
      name: "Solicitação de Férias",
      steps: [
        "Funcionário solicita férias no sistema",
        "Verificação automática de saldo disponível",
        "Notificação para aprovação do gestor",
        "Aprovação/rejeição com justificativa",
        "Atualização automática do calendário",
      ],
    },
    {
      name: "Faturamento de Prestador",
      steps: [
        "Prestador registra horas trabalhadas",
        "Sistema calcula valores automaticamente",
        "Aprovação do gestor responsável",
        "Geração automática da nota fiscal",
        "Processamento do pagamento",
      ],
    },
  ]

  const integrations = [
    {
      name: "WhatsApp Business",
      description: "Notificações e comunicação via WhatsApp",
      features: ["Notificações automáticas", "Suporte via chat", "Confirmações de ações"],
    },
    {
      name: "Stripe Payments",
      description: "Processamento de pagamentos online",
      features: ["Pagamentos seguros", "Múltiplas moedas", "Relatórios financeiros"],
    },
    {
      name: "Google Workspace",
      description: "Sincronização com ferramentas Google",
      features: ["Calendário integrado", "Documentos compartilhados", "Email corporativo"],
    },
    {
      name: "Salesforce CRM",
      description: "Gestão de relacionamento com clientes",
      features: ["Sincronização de contatos", "Pipeline de vendas", "Relatórios comerciais"],
    },
  ]

  const filteredContent = (content: any[]) => {
    if (!searchTerm) return content
    return content.filter(
      (item) =>
        item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category?.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 text-slate-600 hover:text-slate-900">
                <ArrowLeft className="h-5 w-5" />
                <span>Voltar</span>
              </Link>
              <div className="h-6 w-px bg-slate-300" />
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">TI</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Wiki Talent Inova</h1>
                  <p className="text-sm text-slate-500">Documentação completa do sistema</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Buscar na wiki..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Navegação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeSection === section.id
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{section.title}</span>
                    </button>
                  )
                })}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {activeSection === "overview" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Book className="h-6 w-6 text-blue-600" />
                      <span>Visão Geral do Talent Inova</span>
                    </CardTitle>
                    <CardDescription>
                      Sistema ERP completo com IA integrada para gestão empresarial inteligente
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      O <strong>Talent Inova</strong> é uma plataforma revolucionária de gestão empresarial que combina
                      tecnologia de ponta, inteligência artificial e soluções completas para transformar a forma como
                      sua empresa gerencia pessoas, processos e resultados.
                    </p>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">🎯 Missão</h4>
                        <p className="text-blue-800 text-sm">
                          Revolucionar a gestão empresarial através de tecnologia inteligente e soluções inovadoras.
                        </p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-900 mb-2">🚀 Visão</h4>
                        <p className="text-green-800 text-sm">
                          Ser a plataforma líder em gestão empresarial inteligente no Brasil.
                        </p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                      <h4 className="font-semibold text-slate-900 mb-3">✨ Principais Diferenciais</h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        <div className="flex items-center space-x-2">
                          <Brain className="h-4 w-4 text-blue-600" />
                          <span className="text-sm">IA Integrada em Todas as Funcionalidades</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Smartphone className="h-4 w-4 text-green-600" />
                          <span className="text-sm">Aplicativo Mobile Completo</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Shield className="h-4 w-4 text-red-600" />
                          <span className="text-sm">Segurança Avançada</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Zap className="h-4 w-4 text-yellow-600" />
                          <span className="text-sm">Automação Inteligente</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeSection === "profiles" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="h-6 w-6 text-blue-600" />
                      <span>Perfis de Usuário</span>
                    </CardTitle>
                    <CardDescription>Conheça todos os perfis disponíveis no sistema e suas permissões</CardDescription>
                  </CardHeader>
                </Card>

                <div className="grid gap-6">
                  {userProfiles.map((profile, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-full ${profile.color}`} />
                          <span>{profile.name}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-3">🔑 Permissões</h4>
                            <ul className="space-y-2">
                              {profile.permissions.map((permission, idx) => (
                                <li key={idx} className="flex items-start space-x-2">
                                  <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                                  <span className="text-sm text-slate-700">{permission}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-3">📱 Acesso às Funcionalidades</h4>
                            <ul className="space-y-2">
                              {profile.access.map((access, idx) => (
                                <li key={idx} className="flex items-start space-x-2">
                                  <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                                  <span className="text-sm text-slate-700">{access}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "features" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Zap className="h-6 w-6 text-blue-600" />
                      <span>Funcionalidades do Sistema</span>
                    </CardTitle>
                    <CardDescription>Explore todas as funcionalidades disponíveis no Talent Inova</CardDescription>
                  </CardHeader>
                </Card>

                <div className="grid gap-6">
                  {filteredContent(features).map((feature, index) => {
                    const Icon = feature.icon
                    return (
                      <Card key={index}>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-3">
                            <Icon className="h-6 w-6 text-blue-600" />
                            <span>{feature.name}</span>
                          </CardTitle>
                          <CardDescription>{feature.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <h4 className="font-semibold text-slate-900">📋 Características Principais</h4>
                            <ul className="grid md:grid-cols-2 gap-2">
                              {feature.details.map((detail, idx) => (
                                <li key={idx} className="flex items-start space-x-2">
                                  <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                                  <span className="text-sm text-slate-700">{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            )}

            {activeSection === "business-rules" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="h-6 w-6 text-blue-600" />
                      <span>Regras de Negócio</span>
                    </CardTitle>
                    <CardDescription>Entenda as regras e políticas que governam o sistema</CardDescription>
                  </CardHeader>
                </Card>

                <div className="grid gap-6">
                  {businessRules.map((category, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle>{category.category}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {category.rules.map((rule, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                              <span className="text-slate-700">{rule}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "workflows" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="h-6 w-6 text-blue-600" />
                      <span>Fluxos de Trabalho</span>
                    </CardTitle>
                    <CardDescription>Processos automatizados e fluxos de aprovação do sistema</CardDescription>
                  </CardHeader>
                </Card>

                <div className="grid gap-6">
                  {workflows.map((workflow, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle>{workflow.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {workflow.steps.map((step, idx) => (
                            <div key={idx} className="flex items-start space-x-4">
                              <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                                  {idx + 1}
                                </div>
                              </div>
                              <div className="flex-1">
                                <p className="text-slate-700">{step}</p>
                                {idx < workflow.steps.length - 1 && <div className="w-px h-6 bg-slate-200 ml-4 mt-2" />}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "integrations" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Settings className="h-6 w-6 text-blue-600" />
                      <span>Integrações Disponíveis</span>
                    </CardTitle>
                    <CardDescription>Conecte o Talent Inova com suas ferramentas favoritas</CardDescription>
                  </CardHeader>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  {integrations.map((integration, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="text-lg">{integration.name}</CardTitle>
                        <CardDescription>{integration.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <h4 className="font-semibold text-slate-900">🔧 Recursos</h4>
                          <ul className="space-y-2">
                            {integration.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-slate-700">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "security" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="h-6 w-6 text-blue-600" />
                      <span>Segurança e Privacidade</span>
                    </CardTitle>
                    <CardDescription>Como protegemos seus dados e garantimos a segurança do sistema</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-slate-900">🔒 Criptografia</h4>
                        <ul className="space-y-2">
                          <li className="flex items-start space-x-2">
                            <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-700">Criptografia AES-256 para dados em repouso</span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-700">TLS 1.3 para dados em trânsito</span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-700">Chaves gerenciadas por HSM</span>
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-slate-900">👤 Autenticação</h4>
                        <ul className="space-y-2">
                          <li className="flex items-start space-x-2">
                            <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-700">Autenticação multifator (MFA)</span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-700">Biometria em dispositivos móveis</span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <ChevronRight className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-slate-700">Sessões com timeout automático</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-red-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-red-900 mb-2">🚨 Monitoramento</h4>
                      <p className="text-red-800 text-sm mb-3">
                        Sistema de monitoramento 24/7 com detecção de anomalias e resposta automática a incidentes.
                      </p>
                      <ul className="space-y-1">
                        <li className="flex items-start space-x-2">
                          <ChevronRight className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-red-800">Logs de auditoria completos</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <ChevronRight className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-red-800">Alertas em tempo real</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <ChevronRight className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-red-800">Backup automático diário</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeSection === "support" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageSquare className="h-6 w-6 text-blue-600" />
                      <span>Suporte e Ajuda</span>
                    </CardTitle>
                    <CardDescription>Canais de suporte e recursos de ajuda disponíveis</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg text-center">
                        <MessageSquare className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <h4 className="font-semibold text-blue-900 mb-1">Chat Online</h4>
                        <p className="text-blue-800 text-sm">Suporte em tempo real</p>
                        <p className="text-blue-600 text-xs mt-1">24/7 disponível</p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg text-center">
                        <span className="text-2xl mb-2 block">📧</span>
                        <h4 className="font-semibold text-green-900 mb-1">Email</h4>
                        <p className="text-green-800 text-sm">suporte@talentinova.com</p>
                        <p className="text-green-600 text-xs mt-1">Resposta em 2h</p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg text-center">
                        <span className="text-2xl mb-2 block">📞</span>
                        <h4 className="font-semibold text-purple-900 mb-1">Telefone</h4>
                        <p className="text-purple-800 text-sm">+55 (11) 9999-9999</p>
                        <p className="text-purple-600 text-xs mt-1">Seg-Sex 8h-18h</p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                      <h4 className="font-semibold text-slate-900 mb-4">📚 Recursos de Aprendizado</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-medium text-slate-800 mb-2">🎥 Tutoriais em Vídeo</h5>
                          <ul className="space-y-1 text-sm text-slate-600">
                            <li>• Como começar no Talent Inova</li>
                            <li>• Configuração inicial do sistema</li>
                            <li>• Uso avançado das funcionalidades</li>
                            <li>• Dicas e truques de produtividade</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium text-slate-800 mb-2">📖 Documentação</h5>
                          <ul className="space-y-1 text-sm text-slate-600">
                            <li>• Guia do usuário completo</li>
                            <li>• API de integração</li>
                            <li>• Perguntas frequentes (FAQ)</li>
                            <li>• Notas de versão</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-yellow-900 mb-2">💡 Dica</h4>
                      <p className="text-yellow-800 text-sm">
                        Use o Assistente IA integrado no sistema para obter ajuda contextual em tempo real. Ele pode
                        responder dúvidas específicas sobre sua função e fornecer orientações personalizadas.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

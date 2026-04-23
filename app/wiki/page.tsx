"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import {
  BookOpen,
  Users,
  Shield,
  DollarSign,
  BarChart3,
  Settings,
  Clock,
  FileText,
  Building2,
  Truck,
  Brain,
  Smartphone,
  Globe,
  ChevronRight,
  Search,
  Home,
  UserCog,
  Briefcase,
  Calculator,
  HeartHandshake,
  ClipboardList,
  FolderKanban,
} from "lucide-react"

interface DocSection {
  id: string
  title: string
  icon: any
  description: string
  profiles: string[]
  content: {
    overview: string
    features: { name: string; description: string }[]
    howToUse: string[]
    tips: string[]
  }
}

const profilesInfo = [
  {
    id: "admin",
    name: "Administrador",
    icon: Shield,
    color: "bg-orange-600/15 text-orange-400 border-orange-600/30",
    description: "Acesso total ao sistema. Gerencia todos os modulos, usuarios, configuracoes e permissoes.",
    capabilities: [
      "Gestao completa de usuarios e permissoes",
      "Configuracoes globais do sistema",
      "Backup e recuperacao de dados",
      "Monitoramento de atividades",
      "Gestao de tenants (multi-empresa)",
      "Acesso a todos os relatorios executivos",
      "Configuracao de integracoes",
    ],
  },
  {
    id: "manager",
    name: "Gerente",
    icon: UserCog,
    color: "bg-gray-600/15 text-gray-400 border-gray-600/30",
    description: "Gestao operacional de equipes e departamentos. Acesso a relatorios gerenciais e aprovacoes.",
    capabilities: [
      "Dashboard gerencial com KPIs",
      "Aprovacao de solicitacoes da equipe",
      "Gestao de metas e OKRs",
      "Reunioes 1:1 e feedback",
      "Orcamento departamental",
      "Planejamento estrategico",
      "Relatorios de desempenho",
    ],
  },
  {
    id: "supervisor",
    name: "Supervisor",
    icon: Users,
    color: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    description: "Supervisao direta de equipes operacionais. Acompanhamento de ponto e produtividade.",
    capabilities: [
      "Supervisao de equipes",
      "Aprovacao de ponto e justificativas",
      "Acompanhamento de projetos",
      "Relatorios de produtividade",
      "Gestao de chamados da equipe",
      "Avaliacao de desempenho",
    ],
  },
  {
    id: "employee",
    name: "Funcionario",
    icon: Briefcase,
    color: "bg-gray-500/15 text-gray-400 border-gray-500/30",
    description: "Colaborador CLT com acesso as funcionalidades de autoatendimento e registro de ponto.",
    capabilities: [
      "Registro de ponto eletronico",
      "Visualizacao de holerite",
      "Solicitacoes (ferias, folgas, etc.)",
      "Abertura de chamados",
      "Consulta de beneficios",
      "Treinamentos e desenvolvimento",
      "Comunicacao interna",
    ],
  },
  {
    id: "hr",
    name: "RH",
    icon: HeartHandshake,
    color: "bg-orange-500/15 text-orange-300 border-orange-500/30",
    description: "Gestao de pessoas, folha de pagamento, recrutamento e desenvolvimento organizacional.",
    capabilities: [
      "Gestao completa de pessoas",
      "Processamento de folha de pagamento",
      "Recrutamento e selecao",
      "Gestao de beneficios",
      "Ferias e 13o salario",
      "Medicina e seguranca do trabalho",
      "Treinamentos e certificacoes",
      "Dashboard RH com indicadores",
    ],
  },
  {
    id: "financial",
    name: "Financeiro",
    icon: Calculator,
    color: "bg-gray-600/15 text-gray-400 border-gray-600/30",
    description: "Controle financeiro, contabilidade, contas a pagar/receber e gestao de contratos.",
    capabilities: [
      "Controle financeiro completo",
      "Contas a pagar e receber",
      "Fluxo de caixa",
      "Conciliacao bancaria",
      "Folha de pagamento",
      "Pagamento de prestadores PJ",
      "Relatorios contabeis (DRE, Balanco)",
      "Compliance fiscal",
    ],
  },
  {
    id: "contractor",
    name: "Prestador PJ",
    icon: FileText,
    color: "bg-orange-600/15 text-orange-400 border-orange-600/30",
    description: "Prestador de servicos pessoa juridica. Controle de horas, faturamento e pagamentos.",
    capabilities: [
      "Registro de horas trabalhadas",
      "ProdutivERP para controle de atividades",
      "Acompanhamento de pagamentos",
      "Configuracao de faturamento",
      "Aprovacao de horas pelo gestor",
      "Abertura de chamados",
      "App mobile com ponto geolocalizado",
    ],
  },
  {
    id: "project_manager",
    name: "Gestao de Projetos",
    icon: FolderKanban,
    color: "bg-orange-600/15 text-orange-400 border-orange-600/30",
    description: "Gestao completa de projetos com acesso a recursos CLT e PJ, orcamentos e entregas.",
    capabilities: [
      "Gestao completa de projetos",
      "Acesso a CLTs e PJs do projeto",
      "Aprovacao de horas de prestadores",
      "Controle de orcamento do projeto",
      "Portal do cliente",
      "Analytics e BI de projetos",
      "Gestao de contratos",
      "ProdutivERP integrado",
    ],
  },
]

const documentation: DocSection[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: Home,
    description: "Visao geral do sistema com indicadores e metricas principais",
    profiles: ["admin", "manager", "supervisor", "employee", "hr", "financial", "contractor", "project_manager"],
    content: {
      overview:
        "O Dashboard e a tela inicial do sistema, oferecendo uma visao consolidada das principais metricas e indicadores de acordo com o perfil do usuario. Cada perfil visualiza informacoes relevantes para sua funcao.",
      features: [
        { name: "KPIs em tempo real", description: "Indicadores chave atualizados automaticamente" },
        { name: "Graficos interativos", description: "Visualizacoes de dados com drill-down" },
        { name: "Alertas e notificacoes", description: "Avisos importantes e pendencias" },
        { name: "Acesso rapido", description: "Atalhos para funcoes mais utilizadas" },
      ],
      howToUse: [
        "Acesse o sistema com suas credenciais",
        "O Dashboard e exibido automaticamente apos o login",
        "Clique nos cards para acessar detalhes",
        "Use os filtros para personalizar a visualizacao",
      ],
      tips: [
        "Configure seus widgets favoritos",
        "Defina alertas personalizados para metricas criticas",
        "Exporte dados para analises externas",
      ],
    },
  },
  {
    id: "ponto",
    title: "Ponto Eletronico",
    icon: Clock,
    description: "Registro e controle de jornada de trabalho",
    profiles: ["admin", "manager", "supervisor", "employee", "hr", "contractor"],
    content: {
      overview:
        "Modulo completo para registro e gestao de ponto eletronico, incluindo registro por geolocalizacao, justificativas de ausencia, banco de horas e integracao com folha de pagamento.",
      features: [
        { name: "Registro de ponto", description: "Entrada, saida, intervalo com geolocalizacao" },
        { name: "Banco de horas", description: "Controle automatico de horas extras e compensacao" },
        { name: "Justificativas", description: "Solicitacao e aprovacao de justificativas de ausencia" },
        { name: "Relatorios", description: "Espelho de ponto, horas por periodo, inconsistencias" },
        { name: "Jornada flexivel", description: "Suporte a diferentes tipos de jornada" },
      ],
      howToUse: [
        "Acesse o menu Ponto Eletronico",
        "Clique em 'Registrar Ponto' para bater o ponto",
        "Permita a geolocalizacao quando solicitado",
        "Para justificativas, acesse 'Minhas Justificativas'",
      ],
      tips: [
        "Mantenha a localizacao do celular ativada para registro mobile",
        "Justifique ausencias em ate 48 horas",
        "Consulte seu espelho de ponto mensalmente",
      ],
    },
  },
  {
    id: "folha",
    title: "Folha de Pagamento",
    icon: DollarSign,
    description: "Processamento de folha, holerites e encargos",
    profiles: ["admin", "hr", "financial", "employee"],
    content: {
      overview:
        "Modulo para processamento completo da folha de pagamento, incluindo calculos de salarios, beneficios, descontos, encargos e geracao de holerites digitais.",
      features: [
        { name: "Processamento de folha", description: "Calculo automatico de salarios e descontos" },
        { name: "Holerite digital", description: "Acesso online com assinatura digital" },
        { name: "Encargos", description: "Calculo automatico de INSS, FGTS, IR" },
        { name: "Provisoes", description: "Ferias, 13o salario, rescisoes" },
        { name: "Integracoes", description: "eSocial, SEFIP, CAGED, RAIS" },
      ],
      howToUse: [
        "RH/Financeiro: Acesse Gestao de Pessoas > Folha de Pagamento",
        "Configure os parametros do mes",
        "Execute o processamento",
        "Funcionario: Acesse Folha de Pagamento > Holerite",
      ],
      tips: [
        "Processe a folha ate o dia 25 para evitar atrasos",
        "Verifique inconsistencias antes de fechar a folha",
        "Mantenha os dados cadastrais atualizados",
      ],
    },
  },
  {
    id: "rh",
    title: "Gestao de Pessoas",
    icon: Users,
    description: "Administracao de colaboradores, beneficios e desenvolvimento",
    profiles: ["admin", "hr", "manager"],
    content: {
      overview:
        "Modulo central para gestao de recursos humanos, incluindo cadastro de colaboradores, gestao de beneficios, recrutamento, treinamentos e desenvolvimento de carreira.",
      features: [
        { name: "Cadastro de colaboradores", description: "Dados pessoais, contratuais e documentos" },
        { name: "Gestao de beneficios", description: "VR, VT, plano de saude, seguro de vida" },
        { name: "Recrutamento", description: "Vagas, candidatos, processo seletivo" },
        { name: "Admissao digital", description: "Onboarding 100% digital" },
        { name: "Organograma", description: "Estrutura hierarquica da empresa" },
      ],
      howToUse: [
        "Acesse Gestao de Pessoas no menu lateral",
        "Selecione a funcionalidade desejada",
        "Para admissoes, use o wizard de admissao digital",
        "Acompanhe indicadores no Dashboard RH",
      ],
      tips: [
        "Use templates para agilizar admissoes",
        "Configure alertas para vencimento de contratos",
        "Mantenha a documentacao digitalizada",
      ],
    },
  },
  {
    id: "projetos",
    title: "Gestao de Projetos",
    icon: FolderKanban,
    description: "Planejamento, execucao e acompanhamento de projetos com acesso completo a recursos",
    profiles: ["admin", "manager", "supervisor", "project_manager"],
    content: {
      overview:
        "Modulo completo para gestao de projetos corporativos. O perfil Gestao de Projetos possui acesso total a CLTs, PJs, contratos, orcamentos, entregas e analytics. Permite gerenciar todo o ciclo de vida do projeto, desde a concepcao ate o encerramento, com controle de recursos humanos (funcionarios e prestadores), financeiro e relacionamento com clientes.",
      features: [
        { name: "Kanban de projetos", description: "Visualizacao de status, tarefas e entregas em quadro interativo" },
        { name: "Alocacao de CLTs", description: "Alocar funcionarios CLT no projeto com controle de horas e custos" },
        { name: "Alocacao de PJs", description: "Alocar prestadores PJ com aprovacao de horas e pagamentos" },
        { name: "Aprovacao de horas PJ", description: "Workflow de aprovacao de horas trabalhadas por prestadores" },
        { name: "Cronograma Gantt", description: "Planejamento visual com dependencias e marcos" },
        { name: "Orcamento detalhado", description: "Custos planejados vs realizados, margem e desvios" },
        { name: "Portal do cliente", description: "Acompanhamento externo de entregas e comunicacao" },
        { name: "Analytics de projetos", description: "Indicadores de performance, produtividade e rentabilidade" },
        { name: "Gestao de contratos", description: "Contratos vinculados ao projeto com faturamento" },
        { name: "ProdutivERP integrado", description: "Controle de atividades e produtividade por recurso" },
        { name: "IA e BI", description: "Insights preditivos e business intelligence de projetos" },
      ],
      howToUse: [
        "Acesse Gestao de Projetos no menu lateral",
        "Crie um novo projeto definindo escopo, cliente e prazo",
        "Aloque recursos CLT e PJ na aba Equipe",
        "Configure o cronograma com marcos e entregas",
        "Defina o orcamento por categoria de custo",
        "Acompanhe horas trabalhadas e aprove registros de PJs",
        "Use o portal do cliente para comunicacao externa",
        "Monitore indicadores no Analytics de projetos",
      ],
      tips: [
        "Defina marcos claros para acompanhamento de entregas",
        "Aprove horas de PJs semanalmente para evitar atrasos no pagamento",
        "Use o portal do cliente para manter transparencia e evitar retrabalho",
        "Integre com o ProdutivERP para controle detalhado de atividades",
        "Acompanhe a margem do projeto no dashboard financeiro",
        "Use os relatorios de IA para identificar riscos e oportunidades",
      ],
    },
  },
  {
    id: "produtiv",
    title: "ProdutivERP",
    icon: BarChart3,
    description: "Controle de produtividade e horas trabalhadas",
    profiles: ["admin", "manager", "contractor", "project_manager"],
    content: {
      overview:
        "Sistema de controle de produtividade integrado, especialmente para prestadores PJ. Permite registro de horas, atividades, aprovacoes e integracao com faturamento.",
      features: [
        { name: "Registro de horas", description: "Timesheet detalhado por atividade" },
        { name: "Atividades e tarefas", description: "Vinculacao com projetos e entregas" },
        { name: "Aprovacao de horas", description: "Workflow de aprovacao por gestores" },
        { name: "Anti-burla", description: "Validacao de registros com capturas" },
        { name: "Relatorios", description: "Produtividade por periodo, projeto, recurso" },
      ],
      howToUse: [
        "Prestadores: Acesse ProdutivERP > Meu Tempo",
        "Registre suas horas diariamente",
        "Vincule a projetos e atividades",
        "Gestores: Aprove horas em Aprovacao de Horas",
      ],
      tips: [
        "Registre horas diariamente para maior precisao",
        "Detalhe as atividades para facilitar aprovacao",
        "Use o app mobile para registros em campo",
      ],
    },
  },
  {
    id: "financeiro",
    title: "Financeiro",
    icon: Calculator,
    description: "Controle financeiro, contas e fluxo de caixa",
    profiles: ["admin", "financial", "manager", "project_manager"],
    content: {
      overview:
        "Modulo completo de gestao financeira incluindo contas a pagar e receber, fluxo de caixa, conciliacao bancaria e relatorios contabeis.",
      features: [
        { name: "Contas a pagar", description: "Gestao de obrigacoes financeiras" },
        { name: "Contas a receber", description: "Faturamento e cobrancas" },
        { name: "Fluxo de caixa", description: "Projecao e acompanhamento" },
        { name: "Conciliacao", description: "Integracao bancaria automatica" },
        { name: "DRE e Balanco", description: "Demonstrativos contabeis" },
      ],
      howToUse: [
        "Acesse o menu Financeiro",
        "Cadastre lancamentos de contas a pagar/receber",
        "Acompanhe o fluxo de caixa diariamente",
        "Gere relatorios mensais para analise",
      ],
      tips: [
        "Configure alertas de vencimento",
        "Faca conciliacao bancaria diariamente",
        "Use categorias para melhor analise de custos",
      ],
    },
  },
  {
    id: "pagamentos-pj",
    title: "Pagamentos de Prestadores",
    icon: FileText,
    description: "Gestao de pagamentos para prestadores PJ",
    profiles: ["admin", "financial", "project_manager"],
    content: {
      overview:
        "Modulo especializado para gestao de pagamentos a prestadores de servicos PJ, incluindo aprovacao de horas, geracao de RPA/NF e processamento de pagamentos.",
      features: [
        { name: "Horas aprovadas", description: "Consolidacao de horas por prestador" },
        { name: "Calculo automatico", description: "Valor baseado em taxa horaria/mensal" },
        { name: "Lotes de pagamento", description: "Processamento em lote" },
        { name: "Integracao bancaria", description: "Pagamento via PIX/TED" },
        { name: "Historico", description: "Extrato de pagamentos por prestador" },
      ],
      howToUse: [
        "Acesse CRM & Vendas > Pagamentos de Prestadores",
        "Revise horas aprovadas do periodo",
        "Gere o lote de pagamento",
        "Processe os pagamentos via integracao bancaria",
      ],
      tips: [
        "Feche o periodo de horas antes de gerar pagamentos",
        "Verifique dados bancarios atualizados",
        "Mantenha notas fiscais arquivadas",
      ],
    },
  },
  {
    id: "chamados",
    title: "Gestao de Chamados",
    icon: ClipboardList,
    description: "Abertura e acompanhamento de solicitacoes de suporte",
    profiles: ["admin", "manager", "supervisor", "employee", "hr", "contractor", "project_manager"],
    content: {
      overview:
        "Sistema de tickets para gestao de chamados internos, incluindo suporte de TI, RH, facilidades e outras areas. Permite abertura, acompanhamento e resolucao de solicitacoes.",
      features: [
        { name: "Abertura de chamados", description: "Formulario com categorias e prioridades" },
        { name: "Fila de atendimento", description: "Gestao de chamados por area" },
        { name: "SLA", description: "Controle de tempo de atendimento" },
        { name: "Base de conhecimento", description: "FAQ e solucoes comuns" },
        { name: "Historico", description: "Registro completo de interacoes" },
      ],
      howToUse: [
        "Acesse Suporte > Abrir Chamado",
        "Selecione a categoria e descreva o problema",
        "Acompanhe em Meus Chamados",
        "Consulte a Base de Conhecimento para duvidas comuns",
      ],
      tips: [
        "Descreva o problema com detalhes",
        "Anexe prints ou documentos relevantes",
        "Acompanhe o status regularmente",
      ],
    },
  },
  {
    id: "contratos",
    title: "Gestao de Contratos",
    icon: FileText,
    description: "Administracao de contratos com clientes e fornecedores",
    profiles: ["admin", "financial", "manager", "project_manager"],
    content: {
      overview:
        "Modulo para gestao do ciclo de vida de contratos, desde a criacao ate o encerramento, incluindo renovacoes, aditivos e controle de vigencia.",
      features: [
        { name: "Cadastro de contratos", description: "Dados, valores, vigencia e SLA" },
        { name: "Alertas de vencimento", description: "Notificacoes automaticas" },
        { name: "Aditivos", description: "Gestao de alteracoes contratuais" },
        { name: "Documentos", description: "Armazenamento digital com assinatura" },
        { name: "Relatorios", description: "Contratos por status, valor, cliente" },
      ],
      howToUse: [
        "Acesse Contratos no menu lateral",
        "Cadastre novos contratos com todos os dados",
        "Configure alertas de vencimento",
        "Acompanhe o dashboard de contratos",
      ],
      tips: [
        "Digitalize todos os contratos",
        "Configure alertas 60 dias antes do vencimento",
        "Mantenha historico de negociacoes",
      ],
    },
  },
  {
    id: "ia-analytics",
    title: "IA e Analytics",
    icon: Brain,
    description: "Inteligencia artificial e analise avancada de dados",
    profiles: ["admin", "manager", "project_manager"],
    content: {
      overview:
        "Modulo de inteligencia artificial e analytics avancado, incluindo previsoes, deteccao de anomalias, assistente virtual e business intelligence.",
      features: [
        { name: "IA Preditiva", description: "Previsoes de turnover, demanda, custos" },
        { name: "Chat IA", description: "Assistente virtual para duvidas" },
        { name: "Business Intelligence", description: "Dashboards interativos" },
        { name: "Analytics ML", description: "Modelos de machine learning" },
        { name: "Customer 360", description: "Visao completa do cliente" },
      ],
      howToUse: [
        "Acesse IA & Analytics no menu",
        "Explore os dashboards de BI",
        "Use o Chat IA para perguntas rapidas",
        "Configure alertas preditivos",
      ],
      tips: [
        "Alimente o sistema com dados de qualidade",
        "Revise previsoes periodicamente",
        "Use insights para tomada de decisao",
      ],
    },
  },
  {
    id: "mobile",
    title: "App Mobile e PWA",
    icon: Smartphone,
    description: "Acesso mobile ao sistema com funcionalidades offline",
    profiles: ["admin", "employee", "contractor", "project_manager"],
    content: {
      overview:
        "Aplicativo mobile (PWA) que permite acesso ao sistema de qualquer dispositivo, com funcionalidades de ponto geolocalizado, notificacoes push e modo offline.",
      features: [
        { name: "PWA", description: "Instalavel em qualquer dispositivo" },
        { name: "Ponto geolocalizado", description: "Registro com validacao de local" },
        { name: "Modo offline", description: "Funciona sem internet" },
        { name: "Push notifications", description: "Alertas em tempo real" },
        { name: "Assinatura digital", description: "Assine documentos pelo celular" },
      ],
      howToUse: [
        "Acesse o sistema pelo navegador do celular",
        "Aceite instalar o app quando solicitado",
        "Permita notificacoes e localizacao",
        "Use normalmente como um app nativo",
      ],
      tips: [
        "Mantenha o app atualizado",
        "Sincronize dados antes de entrar offline",
        "Configure notificacoes importantes",
      ],
    },
  },
  {
    id: "integracoes",
    title: "Integracoes",
    icon: Globe,
    description: "Integracao com sistemas externos e APIs",
    profiles: ["admin", "financial", "manager"],
    content: {
      overview:
        "Modulo de integracoes com sistemas externos incluindo Open Banking, eSocial, ERPs, marketplaces e APIs governamentais.",
      features: [
        { name: "Open Banking", description: "Integracao bancaria automatica" },
        { name: "eSocial", description: "Envio automatico de eventos" },
        { name: "APIs REST", description: "Integracao com qualquer sistema" },
        { name: "Marketplaces", description: "Conexao com plataformas de venda" },
        { name: "Gov Digital", description: "Certidoes e consultas automaticas" },
      ],
      howToUse: [
        "Acesse Integracoes no menu",
        "Configure as credenciais de cada sistema",
        "Ative as sincronizacoes automaticas",
        "Monitore logs de integracao",
      ],
      tips: [
        "Teste integrações em ambiente de homologacao",
        "Configure retry para falhas temporarias",
        "Monitore logs regularmente",
      ],
    },
  },
  {
    id: "seguranca",
    title: "Seguranca e Compliance",
    icon: Shield,
    description: "Controle de acesso, auditoria e conformidade",
    profiles: ["admin"],
    content: {
      overview:
        "Modulo de seguranca avancada incluindo controle de acesso, auditoria de acoes, compliance LGPD e certificacoes de seguranca.",
      features: [
        { name: "Controle de acesso", description: "Permissoes granulares por perfil" },
        { name: "Auditoria", description: "Log de todas as acoes no sistema" },
        { name: "LGPD", description: "Ferramentas de conformidade" },
        { name: "ISO 27001", description: "Conformidade com normas" },
        { name: "Zero Trust", description: "Validacao continua de identidade" },
      ],
      howToUse: [
        "Acesse Seguranca Avancada no menu",
        "Configure perfis e permissoes",
        "Monitore logs de auditoria",
        "Gere relatorios de conformidade",
      ],
      tips: [
        "Revise permissoes periodicamente",
        "Configure alertas de acoes suspeitas",
        "Mantenha politicas de seguranca atualizadas",
      ],
    },
  },
  {
    id: "config",
    title: "Configuracoes",
    icon: Settings,
    description: "Parametros gerais e personalizacao do sistema",
    profiles: ["admin", "manager", "hr", "financial"],
    content: {
      overview:
        "Modulo de configuracoes gerais do sistema, incluindo parametros de empresa, personalizacao visual, integrações e preferencias de usuario.",
      features: [
        { name: "Dados da empresa", description: "Informacoes cadastrais" },
        { name: "Parametros de RH", description: "Configuracoes de folha e ponto" },
        { name: "Parametros financeiros", description: "Configuracoes fiscais e contabeis" },
        { name: "Personalizacao", description: "Logo, cores e temas" },
        { name: "Notificacoes", description: "Configuracao de alertas" },
      ],
      howToUse: [
        "Acesse Configuracoes no menu",
        "Navegue pelas categorias de configuracao",
        "Altere os parametros desejados",
        "Salve as alteracoes",
      ],
      tips: [
        "Documente alteracoes de configuracao",
        "Teste em ambiente de homologacao antes",
        "Revise configuracoes apos atualizacoes",
      ],
    },
  },
]

export default function WikiPage() {
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null)
  const [selectedDoc, setSelectedDoc] = useState<DocSection | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const router = useRouter()

  const filteredDocs = documentation.filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredByProfile = selectedProfile
    ? filteredDocs.filter((doc) => doc.profiles.includes(selectedProfile))
    : filteredDocs

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => router.push("/dashboard")}>
                <Home className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold font-heading text-foreground">Wiki Talent Inova</h1>
                <p className="text-sm text-muted-foreground">Documentacao completa do sistema</p>
              </div>
            </div>
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar na documentacao..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-muted border-border"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar com perfis */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Perfis de Usuario
                </CardTitle>
                <CardDescription>Selecione um perfil para ver suas funcionalidades</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-2">
                    <Button
                      variant={selectedProfile === null ? "default" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => setSelectedProfile(null)}
                    >
                      <BookOpen className="mr-2 h-4 w-4" />
                      Todos os Modulos
                    </Button>
                    {profilesInfo.map((profile) => (
                      <Button
                        key={profile.id}
                        variant={selectedProfile === profile.id ? "default" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => {
                          setSelectedProfile(profile.id)
                          setSelectedDoc(null)
                        }}
                      >
                        <profile.icon className="mr-2 h-4 w-4" />
                        {profile.name}
                      </Button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Conteudo principal */}
          <div className="lg:col-span-3">
            {selectedDoc ? (
              /* Visualizacao de documentacao detalhada */
              <div className="space-y-6">
                <Button variant="ghost" onClick={() => setSelectedDoc(null)} className="mb-4">
                  <ChevronRight className="mr-2 h-4 w-4 rotate-180" />
                  Voltar
                </Button>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-primary/10">
                        <selectedDoc.icon className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{selectedDoc.title}</CardTitle>
                        <CardDescription>{selectedDoc.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {selectedDoc.profiles.map((profileId) => {
                        const profile = profilesInfo.find((p) => p.id === profileId)
                        return profile ? (
                          <Badge key={profileId} className={profile.color}>
                            {profile.name}
                          </Badge>
                        ) : null
                      })}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {/* Visao Geral */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3 text-foreground">Visao Geral</h3>
                      <p className="text-muted-foreground leading-relaxed">{selectedDoc.content.overview}</p>
                    </div>

                    {/* Funcionalidades */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3 text-foreground">Funcionalidades</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedDoc.content.features.map((feature, index) => (
                          <div key={index} className="p-4 rounded-lg bg-muted/50 border border-border">
                            <h4 className="font-medium text-foreground">{feature.name}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Como Usar */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3 text-foreground">Como Usar</h3>
                      <ol className="space-y-2">
                        {selectedDoc.content.howToUse.map((step, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center">
                              {index + 1}
                            </span>
                            <span className="text-muted-foreground">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Dicas */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3 text-foreground">Dicas</h3>
                      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                        <ul className="space-y-2">
                          {selectedDoc.content.tips.map((tip, index) => (
                            <li key={index} className="flex items-start gap-2 text-muted-foreground">
                              <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : selectedProfile ? (
              /* Visualizacao de perfil selecionado */
              <div className="space-y-6">
                {(() => {
                  const profile = profilesInfo.find((p) => p.id === selectedProfile)
                  return profile ? (
                    <>
                      <Card className="bg-card border-border">
                        <CardHeader>
                          <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-primary/10">
                              <profile.icon className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-2xl">{profile.name}</CardTitle>
                              <CardDescription>{profile.description}</CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <h3 className="text-lg font-semibold mb-4 text-foreground">Capacidades do Perfil</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {profile.capabilities.map((cap, index) => (
                              <div key={index} className="flex items-center gap-2 text-muted-foreground">
                                <ChevronRight className="h-4 w-4 text-primary flex-shrink-0" />
                                {cap}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <h3 className="text-xl font-semibold text-foreground">Modulos Disponiveis</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredByProfile.map((doc) => (
                          <Card
                            key={doc.id}
                            className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer"
                            onClick={() => setSelectedDoc(doc)}
                          >
                            <CardHeader>
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                  <doc.icon className="h-5 w-5 text-primary" />
                                </div>
                                <CardTitle className="text-lg">{doc.title}</CardTitle>
                              </div>
                              <CardDescription>{doc.description}</CardDescription>
                            </CardHeader>
                          </Card>
                        ))}
                      </div>
                    </>
                  ) : null
                })()}
              </div>
            ) : (
              /* Visualizacao padrao - todos os modulos */
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Documentacao do Sistema</h2>
                  <p className="text-muted-foreground">
                    Explore a documentacao completa do Talent Inova. Selecione um perfil no menu lateral para filtrar
                    por funcionalidades disponiveis ou navegue por todos os modulos abaixo.
                  </p>
                </div>

                {/* Cards de perfis */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {profilesInfo.map((profile) => (
                    <Card
                      key={profile.id}
                      className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedProfile(profile.id)}
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <profile.icon className="h-5 w-5 text-primary" />
                          </div>
                          <CardTitle className="text-base">{profile.name}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-2">{profile.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <h3 className="text-xl font-semibold text-foreground pt-4">Todos os Modulos</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredByProfile.map((doc) => (
                    <Card
                      key={doc.id}
                      className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedDoc(doc)}
                    >
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <doc.icon className="h-5 w-5 text-primary" />
                          </div>
                          <CardTitle className="text-lg">{doc.title}</CardTitle>
                        </div>
                        <CardDescription>{doc.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-1">
                          {doc.profiles.slice(0, 4).map((profileId) => {
                            const profile = profilesInfo.find((p) => p.id === profileId)
                            return profile ? (
                              <Badge key={profileId} variant="secondary" className="text-xs">
                                {profile.name}
                              </Badge>
                            ) : null
                          })}
                          {doc.profiles.length > 4 && (
                            <Badge variant="outline" className="text-xs">
                              +{doc.profiles.length - 4}
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

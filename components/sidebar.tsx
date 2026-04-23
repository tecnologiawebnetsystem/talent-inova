"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import {
  LayoutDashboard,
  Building2,
  Users,
  DollarSign,
  Truck,
  Shield,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  Lock,
  Brain,
  Smartphone,
  Globe,
  Zap,
  BookOpen,
} from "lucide-react"

interface MenuItem {
  title: string
  icon: any
  href?: string
  active?: boolean
  permission: string
  children?: {
    title: string
    href: string
    permission: string
    badge?: string
  }[]
}

const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    permission: "dashboard",
  },
  {
    title: "Gestão Gerencial",
    icon: Users,
    permission: "manager",
    children: [
      { title: "Dashboard Gerencial", href: "/gerencial/dashboard", permission: "manager", badge: "Novo" },
      { title: "Central de Aprovações", href: "/aprovacoes", permission: "manager", badge: "Novo" },
      { title: "Metas e OKRs", href: "/okrs", permission: "manager", badge: "Novo" },
      { title: "1:1 e Feedback", href: "/one-on-one", permission: "manager", badge: "Novo" },
      { title: "Orçamento Departamental", href: "/orcamento-departamental", permission: "manager", badge: "Novo" },
      { title: "Planejamento Estratégico", href: "/planejamento-estrategico", permission: "manager", badge: "Novo" },
      { title: "Gestão de Senhas", href: "/admin/gestao-senhas", permission: "admin" },
    ],
  },
  {
    title: "Gestão Empresarial",
    icon: Building2,
    permission: "backoffice",
    children: [
      { title: "Backoffice", href: "/backoffice", permission: "backoffice" },
      { title: "Compliance Fiscal", href: "/compliance", permission: "compliance" },
      { title: "ERP Banking", href: "/banking", permission: "banking" },
      { title: "Departamentos", href: "/admin/departamentos", permission: "admin" },
      { title: "Usuários Avançado", href: "/admin/usuarios", permission: "admin" },
      { title: "Monitoramento", href: "/admin/monitoramento", permission: "admin" },
      { title: "Configurações Globais", href: "/admin/configuracoes", permission: "admin" },
      { title: "Backup e Recuperação", href: "/admin/backup", permission: "admin" },
      { title: "Dashboard Executivo", href: "/admin/dashboard-executivo", permission: "admin" },
      { title: "Gestão de Chamados", href: "/gestao-chamados", permission: "gestao_chamados" },
      { title: "Dashboard Chamados", href: "/dashboard-chamados", permission: "admin" },
      { title: "Tenants", href: "/admin/tenants", permission: "admin" },
      { title: "Fornecedores", href: "/fornecedores", permission: "fornecedores" },
    ],
  },
  {
    title: "CRM & Vendas",
    icon: DollarSign,
    permission: "crm",
    children: [
      { title: "Relacionamento", href: "/crm", permission: "crm" },
      { title: "Marketing Intelligence", href: "/marketing", permission: "marketing" },
      { title: "Vendas", href: "/vendas", permission: "vendas" },
      { title: "Financeiro", href: "/financeiro", permission: "financeiro" },
      { title: "Pagamentos de Prestadores", href: "/pagamentos-prestadores", permission: "financeiro", badge: "PJ" },
      { title: "Contratos", href: "/contratos", permission: "contratos" },
    ],
  },
  {
    title: "Projetos & Serviços",
    icon: Truck,
    permission: "projetos",
    children: [
      { title: "Gestão de Projetos", href: "/projetos", permission: "projetos" },
      { title: "Portal do Cliente", href: "/portal-cliente", permission: "portal_cliente" },
      { title: "Analytics", href: "/analytics", permission: "analytics" },
      { title: "Automação", href: "/automacao", permission: "automacao" },
    ],
  },
  {
    title: "Logística",
    icon: Truck,
    permission: "logistica",
    children: [
      { title: "WMS", href: "/wms", permission: "wms" },
      { title: "TMS", href: "/tms", permission: "tms" },
      { title: "Gestão de Pátio", href: "/patio", permission: "patio" },
      { title: "Fretes", href: "/fretes", permission: "fretes" },
    ],
  },
  {
    title: "Gestão de Pessoas",
    icon: Users,
    permission: "rh",
    children: [
      { title: "Folha de Pagamento", href: "/folha-pagamento", permission: "folha" },
      { title: "Gestão de Benefícios", href: "/admin/gestao-beneficios", permission: "admin", badge: "Novo" },
      { title: "Férias e 13º Salário", href: "/admin/ferias-decimo", permission: "admin", badge: "Novo" },
      { title: "PLR e Bonificações", href: "/admin/plr-bonificacoes", permission: "admin", badge: "Novo" },
      { title: "Holerite Digital", href: "/holerite", permission: "folha" },
      { title: "Admissão e Demissão", href: "/admin/admissao-demissao", permission: "admin", badge: "Novo" },
      { title: "Ponto Eletrônico", href: "/ponto", permission: "ponto", badge: "Novo" },
      { title: "Recrutamento", href: "/admin/recrutamento", permission: "admin" },
      { title: "Benefícios", href: "/beneficios", permission: "beneficios" },
      { title: "Desempenho", href: "/desempenho", permission: "desempenho" },
      { title: "Medicina e Segurança", href: "/admin/medicina-seguranca", permission: "admin" },
      { title: "Cargos e Salários", href: "/admin/cargos-salarios", permission: "admin" },
      { title: "Jornada Avançada", href: "/admin/jornada-avancada", permission: "admin" },
      { title: "Terceirizados", href: "/admin/terceirizados", permission: "admin" },
      { title: "Dashboard RH", href: "/admin/dashboard-rh", permission: "admin" },
    ],
  },
  {
    title: "Treinamentos & Comunicação",
    icon: BarChart3,
    permission: "treinamentos",
    children: [
      { title: "Cursos", href: "/treinamentos", permission: "treinamentos" },
      { title: "Chat Online", href: "/comunicacao", permission: "comunicacao" },
      { title: "Notificações", href: "/notificacoes", permission: "notificacoes" },
    ],
  },
  {
    title: "Integrações",
    icon: Settings,
    permission: "integracoes",
    children: [
      { title: "Marketplace", href: "/integracoes", permission: "integracoes" },
      { title: "APIs", href: "/apis", permission: "apis" },
    ],
  },
  {
    title: "Segurança",
    icon: Shield,
    permission: "seguranca",
    children: [
      { title: "Controle de Acesso", href: "/acesso", permission: "acesso" },
      { title: "Gestão de Riscos", href: "/riscos", permission: "riscos" },
      { title: "Portarias", href: "/portarias", permission: "portarias" },
    ],
  },
  {
    title: "Relatórios",
    icon: BarChart3,
    permission: "relatorios",
    children: [
      { title: "Relatórios Padrão", href: "/relatorios", permission: "relatorios" },
      { title: "Relatórios Executivos", href: "/relatorios-executivos", permission: "relatorios" },
      { title: "Relatórios Contábeis", href: "/admin/relatorios-contabeis", permission: "admin", badge: "Novo" },
    ],
  },
  {
    title: "Configurações",
    icon: Settings,
    href: "/configuracoes",
    permission: "configuracoes",
  },
  {
    title: "IA & Analytics Avançado",
    icon: Brain,
    permission: "ia_analytics",
    children: [
      { title: "IA Preditiva", href: "/ia-preditiva", permission: "ia_preditiva", badge: "IA" },
      {
        title: "Business Intelligence",
        href: "/business-intelligence",
        permission: "business_intelligence",
        badge: "BI",
      },
      { title: "Analytics ML Avançado", href: "/analytics-ml-avancado", permission: "analytics_ml", badge: "ML" },
      { title: "Customer 360°", href: "/customer-360", permission: "customer_360", badge: "360°" },
      { title: "Detecção de Fraudes", href: "/deteccao-fraudes", permission: "fraud_detection", badge: "AI" },
      { title: "Modelos Preditivos", href: "/modelos-preditivos", permission: "predictive_models", badge: "ML" },
    ],
  },
  {
    title: "Experiência Digital",
    icon: Smartphone,
    permission: "digital_experience",
    children: [
      { title: "Mobile-First PWA", href: "/mobile-pwa", permission: "mobile_pwa", badge: "PWA" },
      { title: "AR/VR Empresarial", href: "/ar-vr", permission: "ar_vr", badge: "AR/VR" },
      { title: "UX Adaptativa", href: "/ux-adaptativa", permission: "ux_adaptativa", badge: "UX" },
      { title: "Comandos de Voz", href: "/comandos-voz", permission: "voice_commands", badge: "Voice" },
      { title: "Gamificação", href: "/gamificacao", permission: "gamification", badge: "Game" },
    ],
  },
  {
    title: "Integrações Estratégicas",
    icon: Globe,
    permission: "strategic_integrations",
    children: [
      { title: "Open Banking", href: "/open-banking", permission: "open_banking", badge: "Banking" },
      { title: "E-commerce Hub", href: "/ecommerce-hub", permission: "ecommerce", badge: "E-com" },
      { title: "Marketplaces", href: "/marketplaces", permission: "marketplaces", badge: "Market" },
      { title: "Gov Digital", href: "/gov-digital", permission: "gov_digital", badge: "Gov" },
      { title: "APIs Avançadas", href: "/apis-avancadas", permission: "advanced_apis", badge: "API" },
    ],
  },
  {
    title: "Segurança Avançada",
    icon: Shield,
    permission: "advanced_security",
    children: [
      { title: "Zero Trust", href: "/zero-trust", permission: "zero_trust", badge: "ZT" },
      { title: "Blockchain Audit", href: "/blockchain-audit", permission: "blockchain", badge: "BC" },
      { title: "SOC 24/7", href: "/soc-monitoring", permission: "soc", badge: "SOC" },
      { title: "Compliance LGPD", href: "/compliance-lgpd", permission: "lgpd", badge: "LGPD" },
      { title: "ISO 27001", href: "/iso-27001", permission: "iso27001", badge: "ISO" },
      { title: "Cyber Defense", href: "/cyber-defense", permission: "cyber_defense", badge: "Cyber" },
    ],
  },
  {
    title: "Wiki",
    icon: BookOpen,
    href: "/wiki",
    permission: "dashboard",
  },
]

const employeeMenuItems: MenuItem[] = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    permission: "dashboard",
  },
  {
    title: "Assistente IA",
    icon: Brain,
    permission: "ai_assistant",
    children: [
      { title: "Chat IA", href: "/chat-ia", permission: "ai_chat", badge: "IA" },
      { title: "Análise Pessoal", href: "/analise-pessoal", permission: "personal_analytics", badge: "Analytics" },
      { title: "Comandos de Voz", href: "/comandos-voz", permission: "voice_commands", badge: "Voice" },
    ],
  },
  {
    title: "Mobile & Digital",
    icon: Smartphone,
    permission: "mobile_digital",
    children: [
      { title: "App Mobile", href: "/mobile-app", permission: "mobile_app", badge: "PWA" },
      { title: "Ponto Geolocalizado", href: "/ponto-geo", permission: "geo_point", badge: "GPS" },
      { title: "Assinatura Digital", href: "/assinatura-digital", permission: "digital_signature", badge: "Digital" },
    ],
  },
  {
    title: "Meus Dados",
    icon: Users,
    permission: "meu_cadastro",
    children: [
      { title: "Alterar Cadastro", href: "/meu-cadastro", permission: "meu_cadastro" },
      { title: "Endereço", href: "/meu-endereco", permission: "meu_cadastro" },
      { title: "Documentos", href: "/meus-documentos", permission: "meu_cadastro" },
    ],
  },
  {
    title: "Solicitações",
    icon: DollarSign,
    permission: "solicitacoes",
    children: [
      { title: "Nova Solicitação", href: "/solicitacoes", permission: "solicitacoes" },
      { title: "Minhas Solicitações", href: "/minhas-solicitacoes", permission: "solicitacoes" },
      { title: "Histórico", href: "/historico-solicitacoes", permission: "solicitacoes" },
    ],
  },
  {
    title: "Folha de Pagamento",
    icon: DollarSign,
    permission: "holerite",
    children: [
      { title: "Holerite", href: "/holerite", permission: "holerite" },
      { title: "Histórico Salarial", href: "/historico-salarial", permission: "holerite" },
      { title: "Comprovante de Renda", href: "/comprovante-renda", permission: "holerite" },
    ],
  },
  {
    title: "Ponto Eletrônico",
    icon: Shield,
    permission: "ponto_funcionario",
    children: [
      { title: "Registrar Ponto", href: "/ponto", permission: "ponto_funcionario" },
      { title: "Ponto Manual", href: "/ponto-manual", permission: "ponto_manual" },
      { title: "Meu Histórico", href: "/meu-historico-ponto", permission: "ponto_funcionario" },
      { title: "Justificativas", href: "/justificativas-ponto", permission: "ponto_funcionario" },
    ],
  },
  {
    title: "Suporte",
    icon: Settings,
    permission: "chamados",
    children: [
      { title: "Abrir Chamado", href: "/abrir-chamado", permission: "chamados" },
      { title: "Meus Chamados", href: "/meus-chamados", permission: "chamados" },
      { title: "Base de Conhecimento", href: "/base-conhecimento", permission: "chamados" },
    ],
  },
  {
    title: "Benefícios",
    icon: Building2,
    permission: "beneficios_funcionario",
    children: [
      { title: "Meus Benefícios", href: "/beneficios", permission: "beneficios_funcionario" },
      { title: "Vale Refeição", href: "/vale-refeicao", permission: "beneficios_funcionario" },
      { title: "Plano de Saúde", href: "/plano-saude", permission: "beneficios_funcionario" },
    ],
  },
  {
    title: "Desenvolvimento",
    icon: BarChart3,
    permission: "desenvolvimento",
    children: [
      { title: "Meu Plano de Carreira", href: "/desenvolvimento", permission: "desenvolvimento" },
      { title: "Competências", href: "/competencias", permission: "desenvolvimento" },
      { title: "Mentoria", href: "/mentoria", permission: "desenvolvimento" },
    ],
  },
  {
    title: "Facilidades",
    icon: Building2,
    permission: "facilidades",
    children: [
      { title: "Carona Solidária", href: "/facilidades", permission: "facilidades" },
      { title: "Reserva de Salas", href: "/reservas", permission: "facilidades" },
      { title: "Cardápio", href: "/cardapio", permission: "facilidades" },
      { title: "Sugestões", href: "/sugestoes", permission: "facilidades" },
    ],
  },
  {
    title: "Treinamentos",
    icon: BarChart3,
    href: "/treinamentos",
    permission: "treinamentos",
  },
  {
    title: "Comunicação",
    icon: Users,
    href: "/comunicacao",
    permission: "comunicacao",
  },
  {
    title: "Meus Projetos",
    icon: Truck,
    href: "/meus-projetos",
    permission: "meus_projetos",
  },
  {
    title: "Wiki",
    icon: BookOpen,
    href: "/wiki",
    permission: "dashboard",
  },
]

const contractorMenuItems: MenuItem[] = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    permission: "dashboard",
  },
  {
    title: "ProdutivERP",
    icon: BarChart3,
    permission: "produtiv_erp",
    children: [
      { title: "Meu Tempo", href: "/produtiv-erp/meu-tempo", permission: "produtiv_erp", badge: "Novo" },
      { title: "Minhas Atividades", href: "/produtiv-erp/minhas-atividades", permission: "produtiv_erp" },
      { title: "Controle de Horas", href: "/produtiv-erp/controle-horas", permission: "contractor_hours", badge: "PJ" },
      { title: "Solicitações de Tempo", href: "/produtiv-erp/solicitacoes-tempo", permission: "produtiv_erp" },
    ],
  },
  {
    title: "Assistente IA",
    icon: Brain,
    permission: "ai_assistant",
    children: [
      { title: "Chat IA", href: "/chat-ia", permission: "ai_chat_contractor", badge: "IA" },
      { title: "Análise Pessoal", href: "/analise-pessoal", permission: "personal_analytics", badge: "Analytics" },
      { title: "Comandos de Voz", href: "/comandos-voz", permission: "voice_commands", badge: "Voice" },
    ],
  },
  {
    title: "Mobile & Digital",
    icon: Smartphone,
    permission: "mobile_digital",
    children: [
      { title: "App Mobile", href: "/mobile-app", permission: "mobile_app", badge: "PWA" },
      { title: "Ponto Geolocalizado", href: "/ponto-geo", permission: "geo_point", badge: "GPS" },
      { title: "Assinatura Digital", href: "/assinatura-digital", permission: "digital_signature", badge: "Digital" },
    ],
  },
  {
    title: "Meus Dados",
    icon: Users,
    permission: "meu_cadastro_contractor",
    children: [
      { title: "Dados da Empresa", href: "/meu-cadastro", permission: "meu_cadastro_contractor" },
      { title: "Informações Bancárias", href: "/dados-bancarios", permission: "meu_cadastro_contractor" },
      { title: "Documentos", href: "/meus-documentos", permission: "meu_cadastro_contractor" },
      { title: "Configurações de Faturamento", href: "/config-faturamento", permission: "contractor_invoicing" },
    ],
  },
  {
    title: "Solicitações",
    icon: DollarSign,
    permission: "solicitacoes_contractor",
    children: [
      { title: "Nova Solicitação", href: "/solicitacoes", permission: "solicitacoes_contractor" },
      { title: "Minhas Solicitações", href: "/minhas-solicitacoes", permission: "solicitacoes_contractor" },
      { title: "Aprovação de Horas", href: "/aprovacao-horas", permission: "contractor_approval", badge: "PJ" },
      { title: "Meus Pagamentos", href: "/pagamentos-prestadores", permission: "contractor_payments", badge: "PJ" },
      { title: "Histórico", href: "/historico-solicitacoes", permission: "solicitacoes_contractor" },
    ],
  },
  {
    title: "Suporte",
    icon: Settings,
    permission: "chamados",
    children: [
      { title: "Abrir Chamado", href: "/abrir-chamado", permission: "chamados" },
      { title: "Meus Chamados", href: "/meus-chamados", permission: "chamados" },
      { title: "Base de Conhecimento", href: "/base-conhecimento", permission: "chamados" },
    ],
  },
  {
    title: "Comunicação",
    icon: Users,
    href: "/comunicacao",
    permission: "comunicacao",
  },
  {
    title: "Wiki",
    icon: BookOpen,
    href: "/wiki",
    permission: "dashboard",
  },
]

const hrMenuItems: MenuItem[] = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    permission: "dashboard",
  },
  {
    title: "Gestão de Pessoas",
    icon: Users,
    permission: "rh",
    children: [
      { title: "Folha de Pagamento", href: "/folha-pagamento", permission: "folha" },
      { title: "Gestão de Benefícios", href: "/admin/gestao-beneficios", permission: "admin", badge: "RH" },
      { title: "Férias e 13º Salário", href: "/admin/ferias-decimo", permission: "admin", badge: "RH" },
      { title: "PLR e Bonificações", href: "/admin/plr-bonificacoes", permission: "admin", badge: "RH" },
      { title: "Admissão e Demissão", href: "/admin/admissao-demissao", permission: "admin", badge: "RH" },
      { title: "Recrutamento", href: "/admin/recrutamento", permission: "admin", badge: "RH" },
      { title: "Desempenho", href: "/desempenho", permission: "desempenho", badge: "RH" },
      { title: "Medicina e Segurança", href: "/admin/medicina-seguranca", permission: "admin", badge: "RH" },
      { title: "Cargos e Salários", href: "/admin/cargos-salarios", permission: "admin", badge: "RH" },
      { title: "Jornada Avançada", href: "/admin/jornada-avancada", permission: "admin", badge: "RH" },
      { title: "Terceirizados", href: "/admin/terceirizados", permission: "admin", badge: "RH" },
      { title: "Dashboard RH", href: "/admin/dashboard-rh", permission: "admin", badge: "RH" },
    ],
  },
  {
    title: "Ponto Eletrônico",
    icon: Shield,
    permission: "ponto",
    children: [
      { title: "Controle Geral", href: "/ponto", permission: "ponto", badge: "RH" },
      { title: "Relatórios de Ponto", href: "/relatorios-ponto", permission: "ponto", badge: "RH" },
      { title: "Justificativas", href: "/justificativas-ponto", permission: "ponto", badge: "RH" },
    ],
  },
  {
    title: "Treinamentos",
    icon: BarChart3,
    permission: "treinamentos",
    children: [
      { title: "Gestão de Cursos", href: "/treinamentos", permission: "treinamentos", badge: "RH" },
      { title: "Certificações", href: "/certificacoes", permission: "treinamentos", badge: "RH" },
      { title: "Planos de Desenvolvimento", href: "/planos-desenvolvimento", permission: "treinamentos", badge: "RH" },
    ],
  },
  {
    title: "Usuários e Perfis",
    icon: Users,
    permission: "usuarios_avancado",
    children: [
      { title: "Gestão de Usuários", href: "/admin/usuarios", permission: "admin", badge: "RH" },
      { title: "Departamentos", href: "/admin/departamentos", permission: "admin", badge: "RH" },
      { title: "Perfis e Permissões", href: "/admin/perfis", permission: "admin", badge: "RH" },
    ],
  },
  {
    title: "Relatórios RH",
    icon: BarChart3,
    permission: "relatorios",
    children: [
      { title: "Relatórios de Pessoal", href: "/relatorios-rh", permission: "relatorios", badge: "RH" },
      { title: "Indicadores RH", href: "/indicadores-rh", permission: "relatorios", badge: "RH" },
      { title: "Compliance Trabalhista", href: "/compliance-trabalhista", permission: "compliance", badge: "RH" },
    ],
  },
  {
    title: "Suporte",
    icon: Settings,
    permission: "gestao_chamados",
    children: [
      { title: "Gestão de Chamados", href: "/gestao-chamados", permission: "gestao_chamados", badge: "RH" },
      { title: "Base de Conhecimento", href: "/base-conhecimento", permission: "chamados", badge: "RH" },
    ],
  },
  {
    title: "Comunicação",
    icon: Users,
    href: "/comunicacao",
    permission: "comunicacao",
  },
  {
    title: "Configurações",
    icon: Settings,
    href: "/configuracoes",
    permission: "configuracoes",
  },
  {
    title: "Wiki",
    icon: BookOpen,
    href: "/wiki",
    permission: "dashboard",
  },
]

const projectManagerMenuItems: MenuItem[] = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    permission: "dashboard",
  },
  {
    title: "Gestao de Projetos",
    icon: Truck,
    permission: "projetos",
    children: [
      { title: "Todos os Projetos", href: "/projetos", permission: "projetos", badge: "Proj" },
      { title: "Meus Projetos", href: "/meus-projetos", permission: "meus_projetos", badge: "Proj" },
      { title: "Portal do Cliente", href: "/portal-cliente", permission: "portal_cliente", badge: "Proj" },
      { title: "Analytics de Projetos", href: "/analytics", permission: "analytics", badge: "Proj" },
      { title: "Automacao", href: "/automacao", permission: "automacao", badge: "Proj" },
    ],
  },
  {
    title: "Equipe e Recursos",
    icon: Users,
    permission: "rh",
    children: [
      { title: "CLTs do Projeto", href: "/admin/usuarios", permission: "admin", badge: "CLT" },
      { title: "PJs do Projeto", href: "/admin/terceirizados", permission: "admin", badge: "PJ" },
      { title: "Pagamentos PJs", href: "/pagamentos-prestadores", permission: "financeiro", badge: "PJ" },
      { title: "Aprovacao de Horas", href: "/aprovacao-horas", permission: "contractor_approval", badge: "PJ" },
      { title: "Desempenho", href: "/desempenho", permission: "desempenho", badge: "Proj" },
    ],
  },
  {
    title: "ProdutivERP",
    icon: BarChart3,
    permission: "produtiv_erp",
    children: [
      { title: "Visao Geral", href: "/produtiv-erp", permission: "produtiv_erp", badge: "Prod" },
      { title: "Atividades", href: "/produtiv-erp/atividades", permission: "produtiv_erp", badge: "Prod" },
      { title: "Controle de Horas", href: "/produtiv-erp/controle-horas", permission: "contractor_hours", badge: "Prod" },
      { title: "Relatorios", href: "/produtiv-erp/relatorios", permission: "produtiv_erp", badge: "Prod" },
    ],
  },
  {
    title: "Contratos",
    icon: Building2,
    permission: "contratos",
    children: [
      { title: "Gestao de Contratos", href: "/contratos", permission: "contratos", badge: "Fin" },
      { title: "Faturamento", href: "/faturamento", permission: "contratos", badge: "Fin" },
      { title: "Fornecedores", href: "/fornecedores", permission: "fornecedores", badge: "Fin" },
    ],
  },
  {
    title: "Financeiro do Projeto",
    icon: DollarSign,
    permission: "financeiro",
    children: [
      { title: "Orcamento", href: "/orcamento-departamental", permission: "financeiro", badge: "Fin" },
      { title: "Custos", href: "/financeiro", permission: "financeiro", badge: "Fin" },
      { title: "CRM", href: "/crm", permission: "crm", badge: "CRM" },
    ],
  },
  {
    title: "IA & Analytics",
    icon: Brain,
    permission: "ia_analytics",
    children: [
      { title: "IA Preditiva", href: "/ia-preditiva", permission: "ia_preditiva", badge: "IA" },
      { title: "Business Intelligence", href: "/business-intelligence", permission: "business_intelligence", badge: "BI" },
      { title: "Analytics Avancado", href: "/analytics-ml-avancado", permission: "analytics_ml", badge: "ML" },
    ],
  },
  {
    title: "Suporte",
    icon: Settings,
    permission: "gestao_chamados",
    children: [
      { title: "Gestao de Chamados", href: "/gestao-chamados", permission: "gestao_chamados", badge: "Sup" },
      { title: "Meus Chamados", href: "/meus-chamados", permission: "chamados", badge: "Sup" },
      { title: "Base de Conhecimento", href: "/base-conhecimento", permission: "chamados", badge: "Sup" },
    ],
  },
  {
    title: "Comunicacao",
    icon: Users,
    href: "/comunicacao",
    permission: "comunicacao",
  },
  {
    title: "Configuracoes",
    icon: Settings,
    href: "/configuracoes",
    permission: "configuracoes",
  },
  {
    title: "Wiki",
    icon: BookOpen,
    href: "/wiki",
    permission: "dashboard",
  },
]

const financialMenuItems: MenuItem[] = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    permission: "dashboard",
  },
  {
    title: "Financeiro",
    icon: DollarSign,
    permission: "financeiro",
    children: [
      { title: "Controle Financeiro", href: "/financeiro", permission: "financeiro", badge: "Fin" },
      { title: "Contas a Pagar", href: "/contas-pagar", permission: "financeiro", badge: "Fin" },
      { title: "Contas a Receber", href: "/contas-receber", permission: "financeiro", badge: "Fin" },
      { title: "Fluxo de Caixa", href: "/fluxo-caixa", permission: "financeiro", badge: "Fin" },
      { title: "Conciliação Bancária", href: "/conciliacao-bancaria", permission: "banking", badge: "Fin" },
    ],
  },
  {
    title: "Folha de Pagamento",
    icon: DollarSign,
    permission: "folha",
    children: [
      { title: "Processamento", href: "/folha-pagamento", permission: "folha", badge: "Fin" },
      { title: "Holerites", href: "/holerite", permission: "folha", badge: "Fin" },
      { title: "Provisões", href: "/provisoes", permission: "folha", badge: "Fin" },
      { title: "Encargos", href: "/encargos", permission: "folha", badge: "Fin" },
    ],
  },
  {
    title: "Pagamentos",
    icon: DollarSign,
    permission: "financeiro",
    children: [
      { title: "Pagamentos de Prestadores", href: "/pagamentos-prestadores", permission: "financeiro", badge: "PJ" },
      { title: "Fornecedores", href: "/fornecedores", permission: "fornecedores", badge: "Fin" },
      { title: "Lotes de Pagamento", href: "/lotes-pagamento", permission: "financeiro", badge: "Fin" },
    ],
  },
  {
    title: "Contratos",
    icon: Building2,
    permission: "contratos",
    children: [
      { title: "Gestão de Contratos", href: "/contratos", permission: "contratos", badge: "Fin" },
      { title: "Renovações", href: "/renovacoes-contratos", permission: "contratos", badge: "Fin" },
      { title: "Faturamento", href: "/faturamento", permission: "contratos", badge: "Fin" },
    ],
  },
  {
    title: "Compliance Fiscal",
    icon: Shield,
    permission: "compliance",
    children: [
      { title: "Obrigações Fiscais", href: "/compliance", permission: "compliance", badge: "Fin" },
      { title: "SPED", href: "/sped", permission: "compliance", badge: "Fin" },
      { title: "Impostos", href: "/impostos", permission: "compliance", badge: "Fin" },
    ],
  },
  {
    title: "Open Banking",
    icon: Globe,
    permission: "banking",
    children: [
      { title: "Integração Bancária", href: "/open-banking", permission: "banking", badge: "Bank" },
      { title: "Extratos", href: "/extratos-bancarios", permission: "banking", badge: "Bank" },
      { title: "PIX", href: "/pix", permission: "banking", badge: "PIX" },
    ],
  },
  {
    title: "CRM & Vendas",
    icon: DollarSign,
    permission: "crm",
    children: [
      { title: "Pipeline de Vendas", href: "/crm", permission: "crm", badge: "Fin" },
      { title: "Faturamento", href: "/vendas", permission: "vendas", badge: "Fin" },
      { title: "Comissões", href: "/comissoes", permission: "vendas", badge: "Fin" },
    ],
  },
  {
    title: "Relatórios Financeiros",
    icon: BarChart3,
    permission: "relatorios",
    children: [
      { title: "DRE", href: "/dre", permission: "relatorios", badge: "Fin" },
      { title: "Balanço", href: "/balanco", permission: "relatorios", badge: "Fin" },
      { title: "Relatórios Contábeis", href: "/admin/relatorios-contabeis", permission: "admin", badge: "Fin" },
      { title: "Indicadores Financeiros", href: "/indicadores-financeiros", permission: "relatorios", badge: "Fin" },
    ],
  },
  {
    title: "Backoffice",
    icon: Building2,
    permission: "backoffice",
    children: [
      { title: "Operações", href: "/backoffice", permission: "backoffice", badge: "Fin" },
      { title: "Auditoria", href: "/auditoria", permission: "backoffice", badge: "Fin" },
    ],
  },
  {
    title: "Configurações",
    icon: Settings,
    href: "/configuracoes",
    permission: "configuracoes",
  },
  {
    title: "Wiki",
    icon: BookOpen,
    href: "/wiki",
    permission: "dashboard",
  },
]

export function Sidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>(["Meus Dados", "ProdutivERP"])
  const { user, hasPermission } = useAuth()
  const router = useRouter()

  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) => (prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]))
  }

  const handleNavigation = (href: string) => {
    router.push(href)
  }

  const getMenuItems = () => {
    if (user?.role === "employee") return employeeMenuItems
    if (user?.role === "contractor") return contractorMenuItems
    if (user?.role === "hr") return hrMenuItems
    if (user?.role === "financial") return financialMenuItems
    if (user?.role === "project_manager") return projectManagerMenuItems
    if (user?.role === "supervisor") return menuItems // Supervisor uses manager menu but permissions filter items
    return menuItems
  }

  const currentMenuItems = getMenuItems()
  const filteredMenuItems = currentMenuItems.filter((item) => hasPermission(item.permission))

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center glow-red">
            <Zap className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-bold font-heading text-sidebar-foreground text-lg">Talent Inova</h2>
            <p className="text-xs text-primary">Sistema Inteligente</p>
            {user?.role === "contractor" && (
              <Badge className="mt-1 text-xs bg-orange-600/15 text-orange-400 border-orange-600/30">Prestador PJ</Badge>
            )}
            {user?.role === "hr" && (
              <Badge className="mt-1 text-xs bg-violet-600/15 text-violet-400 border-violet-600/30">RH</Badge>
            )}
            {user?.role === "financial" && (
              <Badge className="mt-1 text-xs bg-gray-600/15 text-gray-400 border-gray-600/30">Financeiro</Badge>
            )}
            {user?.role === "supervisor" && (
              <Badge className="mt-1 text-xs bg-orange-500/15 text-orange-400 border-orange-500/30">Supervisor</Badge>
            )}
            {user?.role === "admin" && (
              <Badge className="mt-1 text-xs bg-orange-600/15 text-orange-400 border-orange-600/30">Admin</Badge>
            )}
            {user?.role === "manager" && (
              <Badge className="mt-1 text-xs bg-gray-600/15 text-gray-400 border-gray-600/30">Gerente</Badge>
            )}
            {user?.role === "employee" && (
              <Badge className="mt-1 text-xs bg-orange-600/15 text-orange-400 border-orange-600/30">Funcionário</Badge>
            )}
            {user?.role === "project_manager" && (
              <Badge className="mt-1 text-xs bg-orange-600/15 text-orange-400 border-orange-600/30">Gestão de Projetos</Badge>
            )}
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {filteredMenuItems.map((item) => (
            <div key={item.title}>
              {item.children ? (
                <div>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-primary transition-all duration-200"
                    onClick={() => toggleExpanded(item.title)}
                  >
                    <item.icon className="mr-3 h-4 w-4" />
                    <span className="flex-1 text-left">{item.title}</span>
                    {expandedItems.includes(item.title) ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                  {expandedItems.includes(item.title) && (
                    <div className="ml-6 mt-1 space-y-0.5 border-l border-border pl-2">
                      {item.children
                        .filter((child) => hasPermission(child.permission))
                        .map((child) => (
                          <Button
                            key={child.title}
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start text-muted-foreground hover:bg-sidebar-accent hover:text-primary transition-all duration-200"
                            onClick={() => handleNavigation(child.href)}
                          >
                            <span className="flex-1 text-left">{child.title}</span>
                            {child.badge && (
                              <Badge
                                variant="secondary"
                                className="ml-2 text-xs bg-primary/10 text-primary border-primary/20"
                              >
                                {child.badge}
                              </Badge>
                            )}
                          </Button>
                        ))}
                      {item.children
                        .filter((child) => !hasPermission(child.permission))
                        .map((child) => (
                          <Button
                            key={child.title}
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start text-muted-foreground/40 cursor-not-allowed"
                            disabled
                          >
                            <Lock className="mr-2 h-3 w-3" />
                            <span className="flex-1 text-left">{child.title}</span>
                            <Badge variant="outline" className="ml-2 text-xs border-border text-muted-foreground/40">
                              Sem acesso
                            </Badge>
                          </Button>
                        ))}
                    </div>
                  )}
                </div>
              ) : (
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-primary transition-all duration-200"
                  onClick={() => item.href && handleNavigation(item.href)}
                >
                  <item.icon className="mr-3 h-4 w-4" />
                  {item.title}
                </Button>
              )}
            </div>
          ))}
        </nav>
      </ScrollArea>
    </div>
  )
}

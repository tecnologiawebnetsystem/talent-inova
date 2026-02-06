import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Route-to-permission mapping
// Routes that require specific permissions to access
const routePermissions: Record<string, string> = {
  // Admin-only routes
  "/admin/tenants": "admin",
  "/admin/usuarios": "admin",
  "/admin/departamentos": "admin",
  "/admin/monitoramento": "admin",
  "/admin/configuracoes": "admin",
  "/admin/backup": "admin",
  "/admin/dashboard-executivo": "admin",
  "/admin/medicina-seguranca": "admin",
  "/admin/cargos-salarios": "admin",
  "/admin/jornada-avancada": "admin",
  "/admin/terceirizados": "admin",
  "/admin/dashboard-rh": "admin",
  "/admin/recrutamento": "admin",
  "/admin/gestao-beneficios": "admin",
  "/admin/ferias-decimo": "admin",
  "/admin/plr-bonificacoes": "admin",
  "/admin/admissao-demissao": "admin",
  "/admin/relatorios-contabeis": "admin",
  "/admin/gestao-senhas": "admin",
  "/admin/perfis": "admin",
  "/dashboard-chamados": "admin",

  // Manager routes
  "/gerencial/dashboard": "manager",
  "/aprovacoes": "manager",
  "/okrs": "manager",
  "/one-on-one": "manager",
  "/orcamento-departamental": "manager",
  "/planejamento-estrategico": "manager",

  // CRM & Sales
  "/crm": "crm",
  "/marketing": "marketing",
  "/vendas": "vendas",
  "/contratos": "contratos",

  // Financial
  "/financeiro": "financeiro",
  "/pagamentos-prestadores": "financeiro",
  "/contas-pagar": "financeiro",
  "/contas-receber": "financeiro",
  "/fluxo-caixa": "financeiro",
  "/lotes-pagamento": "financeiro",

  // Backoffice
  "/backoffice": "backoffice",
  "/compliance": "compliance",
  "/banking": "banking",
  "/conciliacao-bancaria": "banking",
  "/extratos-bancarios": "banking",
  "/pix": "banking",

  // HR
  "/folha-pagamento": "folha",
  "/ponto": "ponto",
  "/beneficios": "beneficios",
  "/desempenho": "desempenho",

  // Projects
  "/projetos": "projetos",
  "/portal-cliente": "portal_cliente",
  "/analytics": "analytics",
  "/automacao": "automacao",

  // Logistics
  "/wms": "wms",
  "/tms": "tms",
  "/patio": "patio",
  "/fretes": "fretes",

  // Reports
  "/relatorios": "relatorios",
  "/relatorios-executivos": "relatorios",

  // Security
  "/acesso": "acesso",
  "/riscos": "riscos",
  "/portarias": "portarias",

  // Integrations
  "/integracoes": "integracoes",
  "/apis": "apis",

  // Gestao chamados
  "/gestao-chamados": "gestao_chamados",
  "/fornecedores": "fornecedores",
}

// Roles and their permissions (simplified for middleware - full check happens client-side)
const rolePermissions: Record<string, string[]> = {
  admin: ["*"],
  manager: [
    "dashboard", "manager", "backoffice", "crm", "vendas", "relatorios", "folha", "ponto",
    "recrutamento", "acesso", "financeiro", "contratos", "projetos", "analytics", "automacao",
    "desempenho", "fornecedores", "gestao_chamados", "usuarios_avancado", "rh", "beneficios",
    "compliance", "banking", "marketing", "portal_cliente", "logistica", "wms", "tms", "patio",
    "fretes", "treinamentos", "comunicacao", "notificacoes", "integracoes", "apis", "seguranca",
    "riscos", "portarias", "configuracoes", "admin",
    "ia_analytics", "ia_preditiva", "business_intelligence", "analytics_ml", "customer_360",
    "fraud_detection", "predictive_models", "digital_experience", "mobile_pwa", "ar_vr",
    "ux_adaptativa", "voice_commands", "gamification", "strategic_integrations", "open_banking",
    "ecommerce", "marketplaces", "gov_digital", "advanced_apis", "advanced_security",
    "zero_trust", "blockchain", "soc", "lgpd", "iso27001", "cyber_defense",
  ],
  supervisor: [
    "dashboard", "manager", "backoffice", "crm", "vendas", "relatorios", "folha", "ponto",
    "recrutamento", "financeiro", "contratos", "projetos", "analytics", "desempenho",
    "fornecedores", "gestao_chamados", "rh", "beneficios", "treinamentos", "comunicacao",
    "notificacoes", "configuracoes",
  ],
  employee: [
    "dashboard", "meu_cadastro", "holerite", "ponto_funcionario", "ponto_manual", "chamados",
    "beneficios_funcionario", "treinamentos", "comunicacao", "meus_projetos", "solicitacoes",
    "desenvolvimento", "facilidades", "notificacoes", "produtiv_erp", "ai_assistant", "ai_chat",
    "personal_analytics", "voice_commands", "mobile_digital", "mobile_app", "geo_point",
    "digital_signature",
  ],
  hr: [
    "dashboard", "rh", "folha", "ponto", "recrutamento", "beneficios", "desempenho",
    "treinamentos", "comunicacao", "admin", "relatorios", "usuarios_avancado", "gestao_chamados",
    "compliance", "backoffice", "configuracoes",
  ],
  financial: [
    "dashboard", "financeiro", "folha", "relatorios", "admin", "contratos", "compliance",
    "banking", "backoffice", "crm", "vendas", "fornecedores", "configuracoes",
  ],
  contractor: [
    "dashboard", "produtiv_erp", "contractor_hours", "ai_assistant", "ai_chat_contractor",
    "mobile_digital", "mobile_app", "geo_point", "digital_signature", "meu_cadastro_contractor",
    "solicitacoes_contractor", "chamados", "comunicacao", "contractor_invoicing",
    "contractor_approval", "personal_analytics", "voice_commands",
  ],
}

function hasPermission(role: string, permission: string): boolean {
  const perms = rolePermissions[role]
  if (!perms) return false
  if (perms.includes("*")) return true
  return perms.includes(permission)
}

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  // Define public paths that don't require authentication
  const publicPaths = ["/", "/login", "/recuperar-senha", "/sobre-nos"]
  const isPublicPath = publicPaths.some((pp) => path === pp)

  // Get auth tokens
  const authToken = request.cookies.get("auth-token")?.value || ""
  const sessionCookie = request.cookies.get("auth-session")?.value || ""

  // If user is on login/home path and authenticated, redirect to dashboard
  // (but not for content pages like /sobre-nos)
  const loginPaths = ["/", "/login"]
  const isLoginPath = loginPaths.some((pp) => path === pp)
  if (isLoginPath && authToken) {
    return NextResponse.redirect(new URL("/dashboard", request.nextUrl))
  }

  // If user is on protected path and not authenticated, redirect to login
  if (!isPublicPath && !authToken) {
    return NextResponse.redirect(new URL("/", request.nextUrl))
  }

  // Check route-level permissions if user is authenticated
  if (!isPublicPath && sessionCookie) {
    try {
      const sessionData = JSON.parse(Buffer.from(sessionCookie, "base64").toString())
      const userRole = sessionData.role

      // Find the matching route permission
      const requiredPermission = routePermissions[path]

      if (requiredPermission && !hasPermission(userRole, requiredPermission)) {
        // Redirect to dashboard with access denied
        const url = new URL("/dashboard", request.nextUrl)
        url.searchParams.set("access_denied", "1")
        url.searchParams.set("route", path)
        return NextResponse.redirect(url)
      }
    } catch {
      // If session parsing fails, let client-side handle it
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|manifest.json|sw.js|icon-.*\\.png).*)",
  ],
}

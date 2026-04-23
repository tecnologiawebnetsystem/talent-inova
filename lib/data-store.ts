// In-memory data store for the application
// This serves as the backend until a real database is connected

export type UserRole = "admin" | "manager" | "supervisor" | "employee" | "hr" | "financial" | "contractor" | "project_manager"

export type UserSegment =
  | "agronegocio"
  | "atacado"
  | "construtoras"
  | "servicos"
  | "governo"
  | "industria"
  | "logistica"

export interface Employee {
  id: string
  name: string
  email: string
  password: string // In production, this would be hashed
  role: UserRole
  segment: UserSegment
  department: string
  position: string
  salary: number
  hireDate: string
  status: "active" | "inactive" | "vacation" | "terminated"
  phone: string
  cpf: string
  address: {
    street: string
    number: string
    complement?: string
    neighborhood: string
    city: string
    state: string
    zip: string
  }
  benefits: string[]
  avatar?: string
  managerId?: string
  contractorInfo?: {
    companyName: string
    consultantName: string
    cnpj: string
    hourlyRate?: number
    monthlyRate?: number
    bankInfo: {
      bank: string
      agency: string
      account: string
      pix: string
    }
  }
}

export interface Permission {
  id: string
  name: string
  description: string
  module: string
}

export interface RolePermissions {
  role: UserRole
  permissions: string[]
  description: string
}

export interface Department {
  id: string
  name: string
  managerId: string
  employeeCount: number
  budget: number
}

export interface TimeRecord {
  id: string
  employeeId: string
  date: string
  entries: { time: string; type: "in" | "out" }[]
  totalHours: number
  status: "complete" | "incomplete" | "justified"
  justification?: string
}

export interface Ticket {
  id: string
  title: string
  description: string
  status: "open" | "in_progress" | "resolved" | "closed"
  priority: "low" | "medium" | "high" | "critical"
  category: string
  createdBy: string
  assignedTo?: string
  createdAt: string
  updatedAt: string
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  read: boolean
  createdAt: string
  actionUrl?: string
}

export interface PaySlip {
  id: string
  employeeId: string
  month: string
  year: number
  grossSalary: number
  deductions: { name: string; value: number }[]
  additions: { name: string; value: number }[]
  netSalary: number
  status: "draft" | "processed" | "paid"
}

export interface Project {
  id: string
  name: string
  description: string
  status: "planning" | "in_progress" | "completed" | "on_hold"
  startDate: string
  endDate: string
  managerId: string
  teamMembers: string[]
  progress: number
  budget: number
}

export interface Solicitation {
  id: string
  type: "vacation" | "time_off" | "expense" | "equipment" | "training" | "other"
  title: string
  description: string
  status: "pending" | "approved" | "rejected"
  createdBy: string
  createdAt: string
  approvedBy?: string
  approvedAt?: string
}

// ============================================
// ROLE PERMISSIONS DEFINITIONS
// ============================================

export const rolePermissionsMap: RolePermissions[] = [
  {
    role: "admin",
    description: "Administrador - Acesso total ao sistema",
    permissions: ["*"], // Wildcard = all permissions
  },
  {
    role: "manager",
    description: "Gerente - Gestao operacional e relatorios",
    permissions: [
      "dashboard", "manager", "backoffice", "crm", "vendas", "relatorios", "folha", "ponto",
      "recrutamento", "acesso", "financeiro", "contratos", "projetos", "analytics", "automacao",
      "desempenho", "fornecedores", "gestao_chamados", "usuarios_avancado", "rh", "beneficios",
      "compliance", "banking", "marketing", "portal_cliente", "logistica", "wms", "tms", "patio",
      "fretes", "treinamentos", "comunicacao", "notificacoes", "integracoes", "apis", "seguranca",
      "riscos", "portarias", "configuracoes", "admin",
      // IA & Analytics
      "ia_analytics", "ia_preditiva", "business_intelligence", "analytics_ml", "customer_360",
      "fraud_detection", "predictive_models",
      // Digital Experience
      "digital_experience", "mobile_pwa", "ar_vr", "ux_adaptativa", "voice_commands", "gamification",
      // Strategic Integrations
      "strategic_integrations", "open_banking", "ecommerce", "marketplaces", "gov_digital", "advanced_apis",
      // Advanced Security
      "advanced_security", "zero_trust", "blockchain", "soc", "lgpd", "iso27001", "cyber_defense",
    ],
  },
  {
    role: "supervisor",
    description: "Supervisor - Supervisao de equipes e operacoes",
    permissions: [
      "dashboard", "manager", "backoffice", "crm", "vendas", "relatorios", "folha", "ponto",
      "recrutamento", "financeiro", "contratos", "projetos", "analytics", "desempenho",
      "fornecedores", "gestao_chamados", "rh", "beneficios", "treinamentos", "comunicacao",
      "notificacoes", "configuracoes",
    ],
  },
  {
    role: "employee",
    description: "Funcionario - Acesso basico e ponto eletronico",
    permissions: [
      "dashboard", "meu_cadastro", "holerite", "ponto_funcionario", "ponto_manual", "chamados",
      "beneficios_funcionario", "treinamentos", "comunicacao", "meus_projetos", "solicitacoes",
      "desenvolvimento", "facilidades", "notificacoes", "produtiv_erp", "ai_assistant", "ai_chat",
      "personal_analytics", "voice_commands", "mobile_digital", "mobile_app", "geo_point",
      "digital_signature",
    ],
  },
  {
    role: "hr",
    description: "RH - Gestao de pessoas e processos de RH",
    permissions: [
      "dashboard", "rh", "folha", "ponto", "recrutamento", "beneficios", "desempenho",
      "treinamentos", "comunicacao", "admin", "relatorios", "usuarios_avancado", "gestao_chamados",
      "compliance", "backoffice", "configuracoes",
    ],
  },
  {
    role: "financial",
    description: "Financeiro - Gestao financeira e contabil",
    permissions: [
      "dashboard", "financeiro", "folha", "relatorios", "admin", "contratos", "compliance",
      "banking", "backoffice", "crm", "vendas", "fornecedores", "configuracoes",
    ],
  },
  {
    role: "contractor",
    description: "Prestador PJ - Acesso restrito para prestadores",
    permissions: [
      "dashboard", "produtiv_erp", "contractor_hours", "ai_assistant", "ai_chat_contractor",
      "mobile_digital", "mobile_app", "geo_point", "digital_signature", "meu_cadastro_contractor",
      "solicitacoes_contractor", "chamados", "comunicacao", "contractor_invoicing",
      "contractor_approval", "personal_analytics", "voice_commands",
    ],
  },
  {
    role: "project_manager",
    description: "Gestao de Projetos - Acesso completo a projetos, PJs e CLTs",
    permissions: [
      "dashboard", "projetos", "portal_cliente", "analytics", "automacao", "contratos",
      "crm", "financeiro", "pagamentos_prestadores", "rh", "folha", "ponto", "desempenho",
      "treinamentos", "comunicacao", "notificacoes", "relatorios", "gestao_chamados",
      "fornecedores", "backoffice", "admin", "produtiv_erp", "contractor_hours",
      "solicitacoes_contractor", "contractor_approval", "meus_projetos",
      "ia_analytics", "ia_preditiva", "business_intelligence", "analytics_ml",
      "customer_360", "configuracoes",
    ],
  },
]

// ============================================
// EMPLOYEES / USERS DATABASE
// ============================================

export const employees: Employee[] = [
  // ADMIN
  {
    id: "USR001",
    name: "Ricardo Mendes",
    email: "admin@talentinova.com",
    password: "admin123",
    role: "admin",
    segment: "servicos",
    department: "Diretoria",
    position: "Diretor Geral",
    salary: 35000,
    hireDate: "2020-01-15",
    status: "active",
    phone: "(11) 99999-0001",
    cpf: "111.111.111-01",
    address: {
      street: "Av. Paulista",
      number: "1000",
      complement: "Sala 1501",
      neighborhood: "Bela Vista",
      city: "Sao Paulo",
      state: "SP",
      zip: "01310-100",
    },
    benefits: ["VR", "VT", "Plano de Saude", "PLR", "Stock Options"],
  },
  // MANAGER 1
  {
    id: "USR002",
    name: "Patricia Oliveira",
    email: "gerente@talentinova.com",
    password: "gerente123",
    role: "manager",
    segment: "servicos",
    department: "Operacoes",
    position: "Gerente de Operacoes",
    salary: 18000,
    hireDate: "2021-03-10",
    status: "active",
    phone: "(11) 99999-0002",
    cpf: "222.222.222-02",
    address: {
      street: "Rua Augusta",
      number: "500",
      neighborhood: "Consolacao",
      city: "Sao Paulo",
      state: "SP",
      zip: "01304-000",
    },
    benefits: ["VR", "VT", "Plano de Saude", "PLR"],
    managerId: "USR001",
  },
  // MANAGER 2
  {
    id: "USR003",
    name: "Fernando Costa",
    email: "gerente2@talentinova.com",
    password: "gerente123",
    role: "manager",
    segment: "servicos",
    department: "Comercial",
    position: "Gerente Comercial",
    salary: 17000,
    hireDate: "2021-06-01",
    status: "active",
    phone: "(11) 99999-0003",
    cpf: "333.333.333-03",
    address: {
      street: "Rua Frei Caneca",
      number: "200",
      neighborhood: "Consolacao",
      city: "Sao Paulo",
      state: "SP",
      zip: "01307-000",
    },
    benefits: ["VR", "VT", "Plano de Saude", "PLR"],
    managerId: "USR001",
  },
  // SUPERVISOR
  {
    id: "USR004",
    name: "Marcos Souza",
    email: "supervisor@talentinova.com",
    password: "supervisor123",
    role: "supervisor",
    segment: "servicos",
    department: "Operacoes",
    position: "Supervisor de Equipe",
    salary: 12000,
    hireDate: "2022-01-20",
    status: "active",
    phone: "(11) 99999-0004",
    cpf: "444.444.444-04",
    address: {
      street: "Rua da Consolacao",
      number: "300",
      neighborhood: "Consolacao",
      city: "Sao Paulo",
      state: "SP",
      zip: "01302-000",
    },
    benefits: ["VR", "VT", "Plano de Saude"],
    managerId: "USR002",
  },
  // HR
  {
    id: "USR005",
    name: "Maria Santos",
    email: "rh@talentinova.com",
    password: "rh123",
    role: "hr",
    segment: "servicos",
    department: "Recursos Humanos",
    position: "Coordenadora de RH",
    salary: 14000,
    hireDate: "2021-02-15",
    status: "active",
    phone: "(11) 99999-0005",
    cpf: "555.555.555-05",
    address: {
      street: "Rua Oscar Freire",
      number: "100",
      neighborhood: "Jardim Paulista",
      city: "Sao Paulo",
      state: "SP",
      zip: "01426-000",
    },
    benefits: ["VR", "VT", "Plano de Saude", "PLR"],
    managerId: "USR001",
  },
  // HR 2
  {
    id: "USR006",
    name: "Ana Beatriz Lima",
    email: "rh2@talentinova.com",
    password: "rh123",
    role: "hr",
    segment: "servicos",
    department: "Recursos Humanos",
    position: "Analista de RH",
    salary: 8000,
    hireDate: "2022-08-01",
    status: "active",
    phone: "(11) 99999-0006",
    cpf: "666.666.666-06",
    address: {
      street: "Rua Haddock Lobo",
      number: "400",
      neighborhood: "Jardim Paulista",
      city: "Sao Paulo",
      state: "SP",
      zip: "01414-000",
    },
    benefits: ["VR", "VT", "Plano de Saude"],
    managerId: "USR005",
  },
  // FINANCIAL
  {
    id: "USR007",
    name: "Carlos Lima",
    email: "financeiro@talentinova.com",
    password: "financeiro123",
    role: "financial",
    segment: "servicos",
    department: "Financeiro",
    position: "Gerente Financeiro",
    salary: 16000,
    hireDate: "2021-04-01",
    status: "active",
    phone: "(11) 99999-0007",
    cpf: "777.777.777-07",
    address: {
      street: "Rua Bela Cintra",
      number: "600",
      neighborhood: "Consolacao",
      city: "Sao Paulo",
      state: "SP",
      zip: "01415-000",
    },
    benefits: ["VR", "VT", "Plano de Saude", "PLR"],
    managerId: "USR001",
  },
  // FINANCIAL 2
  {
    id: "USR008",
    name: "Juliana Pereira",
    email: "financeiro2@talentinova.com",
    password: "financeiro123",
    role: "financial",
    segment: "servicos",
    department: "Financeiro",
    position: "Analista Financeiro",
    salary: 8500,
    hireDate: "2022-09-15",
    status: "active",
    phone: "(11) 99999-0008",
    cpf: "888.888.888-08",
    address: {
      street: "Rua Pamplona",
      number: "200",
      neighborhood: "Jardim Paulista",
      city: "Sao Paulo",
      state: "SP",
      zip: "01405-000",
    },
    benefits: ["VR", "VT", "Plano de Saude"],
    managerId: "USR007",
  },
  // EMPLOYEE 1
  {
    id: "USR009",
    name: "Joao Silva",
    email: "funcionario@talentinova.com",
    password: "func123",
    role: "employee",
    segment: "servicos",
    department: "Operacoes",
    position: "Analista de Operacoes",
    salary: 6500,
    hireDate: "2022-03-01",
    status: "active",
    phone: "(11) 99999-0009",
    cpf: "999.999.999-09",
    address: {
      street: "Rua Vergueiro",
      number: "1500",
      neighborhood: "Paraiso",
      city: "Sao Paulo",
      state: "SP",
      zip: "01504-000",
    },
    benefits: ["VR", "VT", "Plano de Saude"],
    managerId: "USR004",
  },
  // EMPLOYEE 2
  {
    id: "USR010",
    name: "Camila Rodrigues",
    email: "funcionario2@talentinova.com",
    password: "func123",
    role: "employee",
    segment: "servicos",
    department: "Comercial",
    position: "Analista Comercial",
    salary: 6000,
    hireDate: "2022-05-15",
    status: "active",
    phone: "(11) 99999-0010",
    cpf: "101.010.101-10",
    address: {
      street: "Rua Domingos de Morais",
      number: "800",
      neighborhood: "Vila Mariana",
      city: "Sao Paulo",
      state: "SP",
      zip: "04010-000",
    },
    benefits: ["VR", "VT", "Plano de Saude"],
    managerId: "USR003",
  },
  // EMPLOYEE 3
  {
    id: "USR011",
    name: "Lucas Almeida",
    email: "funcionario3@talentinova.com",
    password: "func123",
    role: "employee",
    segment: "servicos",
    department: "TI",
    position: "Desenvolvedor Full Stack",
    salary: 9500,
    hireDate: "2022-07-01",
    status: "active",
    phone: "(11) 99999-0011",
    cpf: "111.010.111-11",
    address: {
      street: "Rua Tutoia",
      number: "350",
      neighborhood: "Paraiso",
      city: "Sao Paulo",
      state: "SP",
      zip: "04007-000",
    },
    benefits: ["VR", "VT", "Plano de Saude"],
    managerId: "USR004",
  },
  // EMPLOYEE 4
  {
    id: "USR012",
    name: "Rafaela Nunes",
    email: "funcionario4@talentinova.com",
    password: "func123",
    role: "employee",
    segment: "servicos",
    department: "Marketing",
    position: "Analista de Marketing",
    salary: 6200,
    hireDate: "2023-01-10",
    status: "active",
    phone: "(11) 99999-0012",
    cpf: "121.212.121-12",
    address: {
      street: "Rua Cubatao",
      number: "100",
      neighborhood: "Paraiso",
      city: "Sao Paulo",
      state: "SP",
      zip: "04013-000",
    },
    benefits: ["VR", "VT", "Plano de Saude"],
    managerId: "USR003",
  },
  // EMPLOYEE 5
  {
    id: "USR013",
    name: "Bruno Ferreira",
    email: "funcionario5@talentinova.com",
    password: "func123",
    role: "employee",
    segment: "servicos",
    department: "Operacoes",
    position: "Tecnico de Suporte",
    salary: 5000,
    hireDate: "2023-03-20",
    status: "active",
    phone: "(11) 99999-0013",
    cpf: "131.313.131-13",
    address: {
      street: "Rua Afonso Celso",
      number: "250",
      neighborhood: "Vila Mariana",
      city: "Sao Paulo",
      state: "SP",
      zip: "04119-000",
    },
    benefits: ["VR", "VT", "Plano de Saude"],
    managerId: "USR004",
  },
  // CONTRACTOR 1
  {
    id: "USR014",
    name: "Tech Solutions LTDA",
    email: "prestador@talentinova.com",
    password: "prestador123",
    role: "contractor",
    segment: "servicos",
    department: "TI",
    position: "Consultoria de TI",
    salary: 0,
    hireDate: "2023-06-01",
    status: "active",
    phone: "(11) 99999-0014",
    cpf: "00.000.000/0001-00",
    address: {
      street: "Av. Brigadeiro Faria Lima",
      number: "3477",
      complement: "Sala 201",
      neighborhood: "Itaim Bibi",
      city: "Sao Paulo",
      state: "SP",
      zip: "04538-133",
    },
    benefits: [],
    contractorInfo: {
      companyName: "Tech Solutions LTDA",
      consultantName: "Ana Costa",
      cnpj: "12.345.678/0001-90",
      hourlyRate: 150,
      bankInfo: {
        bank: "Banco do Brasil",
        agency: "1234-5",
        account: "12345-6",
        pix: "12345678000190",
      },
    },
  },
  // CONTRACTOR 2
  {
    id: "USR015",
    name: "Data Analytics MEI",
    email: "prestador2@talentinova.com",
    password: "prestador123",
    role: "contractor",
    segment: "servicos",
    department: "Dados",
    position: "Consultoria de Dados",
    salary: 0,
    hireDate: "2023-09-01",
    status: "active",
    phone: "(11) 99999-0015",
    cpf: "00.000.000/0002-00",
    address: {
      street: "Rua Funchal",
      number: "411",
      complement: "Conj 31",
      neighborhood: "Vila Olimpia",
      city: "Sao Paulo",
      state: "SP",
      zip: "04551-060",
    },
    benefits: [],
    contractorInfo: {
      companyName: "Data Analytics MEI",
      consultantName: "Pedro Rocha",
      cnpj: "98.765.432/0001-10",
      monthlyRate: 12000,
      bankInfo: {
        bank: "Itau",
        agency: "5678-9",
        account: "98765-4",
        pix: "pedro@analytics.com",
      },
    },
  },
  // PROJECT MANAGER
  {
    id: "USR016",
    name: "Roberto Goncalves",
    email: "projetos@talentinova.com",
    password: "projetos123",
    role: "project_manager",
    segment: "servicos",
    department: "Projetos",
    position: "Gestor de Projetos",
    salary: 15000,
    hireDate: "2023-01-15",
    status: "active",
    phone: "(11) 99999-0016",
    cpf: "161.616.161-16",
    address: {
      street: "Av. Brigadeiro Luis Antonio",
      number: "2050",
      complement: "Sala 501",
      neighborhood: "Bela Vista",
      city: "Sao Paulo",
      state: "SP",
      zip: "01318-002",
    },
    benefits: ["VR", "VT", "Plano de Saude", "PLR"],
    managerId: "USR001",
  },
]

// ============================================
// DEPARTMENTS
// ============================================

export const departments: Department[] = [
  { id: "DEP001", name: "Diretoria", managerId: "USR001", employeeCount: 1, budget: 500000 },
  { id: "DEP002", name: "Operacoes", managerId: "USR002", employeeCount: 8, budget: 250000 },
  { id: "DEP003", name: "Comercial", managerId: "USR003", employeeCount: 5, budget: 200000 },
  { id: "DEP004", name: "Recursos Humanos", managerId: "USR005", employeeCount: 3, budget: 150000 },
  { id: "DEP005", name: "Financeiro", managerId: "USR007", employeeCount: 3, budget: 180000 },
  { id: "DEP006", name: "TI", managerId: "USR004", employeeCount: 4, budget: 300000 },
  { id: "DEP007", name: "Marketing", managerId: "USR003", employeeCount: 2, budget: 120000 },
  { id: "DEP008", name: "Dados", managerId: "USR002", employeeCount: 2, budget: 100000 },
  { id: "DEP009", name: "Projetos", managerId: "USR016", employeeCount: 5, budget: 280000 },
]

// ============================================
// TIME RECORDS
// ============================================

export const timeRecords: TimeRecord[] = [
  {
    id: "TR001", employeeId: "USR009", date: "2026-02-05",
    entries: [
      { time: "08:00", type: "in" }, { time: "12:00", type: "out" },
      { time: "13:00", type: "in" }, { time: "17:30", type: "out" },
    ],
    totalHours: 8.5, status: "complete",
  },
  {
    id: "TR002", employeeId: "USR010", date: "2026-02-05",
    entries: [
      { time: "08:30", type: "in" }, { time: "12:00", type: "out" },
      { time: "13:00", type: "in" }, { time: "17:00", type: "out" },
    ],
    totalHours: 7.5, status: "complete",
  },
  {
    id: "TR003", employeeId: "USR011", date: "2026-02-05",
    entries: [
      { time: "09:00", type: "in" }, { time: "12:30", type: "out" },
      { time: "13:30", type: "in" }, { time: "18:30", type: "out" },
    ],
    totalHours: 8.5, status: "complete",
  },
  {
    id: "TR004", employeeId: "USR009", date: "2026-02-04",
    entries: [
      { time: "08:15", type: "in" }, { time: "12:00", type: "out" },
    ],
    totalHours: 3.75, status: "incomplete",
    justification: "Saiu por motivo de saude - atestado medico anexado",
  },
]

// ============================================
// TICKETS
// ============================================

export const tickets: Ticket[] = [
  {
    id: "TK001", title: "Computador nao liga", description: "Meu computador nao liga desde ontem",
    status: "open", priority: "high", category: "TI", createdBy: "USR009",
    assignedTo: "USR011", createdAt: "2026-02-05T10:00:00", updatedAt: "2026-02-05T10:00:00",
  },
  {
    id: "TK002", title: "Erro no holerite", description: "O valor do VR esta incorreto no holerite de janeiro",
    status: "in_progress", priority: "medium", category: "RH", createdBy: "USR010",
    assignedTo: "USR005", createdAt: "2026-02-04T14:30:00", updatedAt: "2026-02-05T09:00:00",
  },
  {
    id: "TK003", title: "Solicitar novo monitor", description: "Preciso de um monitor adicional para trabalho",
    status: "resolved", priority: "low", category: "Facilidades", createdBy: "USR012",
    assignedTo: "USR004", createdAt: "2026-02-03T11:00:00", updatedAt: "2026-02-05T08:00:00",
  },
  {
    id: "TK004", title: "Acesso ao sistema CRM", description: "Preciso de acesso ao modulo de CRM",
    status: "open", priority: "medium", category: "Acessos", createdBy: "USR013",
    assignedTo: "USR001", createdAt: "2026-02-05T08:00:00", updatedAt: "2026-02-05T08:00:00",
  },
]

// ============================================
// NOTIFICATIONS
// ============================================

export const notifications: Notification[] = [
  {
    id: "NOT001", userId: "USR001", title: "Novo chamado criado",
    message: "Chamado TK004 aguarda sua atribuicao", type: "info",
    read: false, createdAt: "2026-02-05T08:00:00", actionUrl: "/gestao-chamados",
  },
  {
    id: "NOT002", userId: "USR005", title: "Chamado atribuido",
    message: "O chamado TK002 sobre erro no holerite foi atribuido a voce", type: "warning",
    read: false, createdAt: "2026-02-04T14:30:00", actionUrl: "/gestao-chamados",
  },
  {
    id: "NOT003", userId: "USR009", title: "Ponto incompleto",
    message: "Seu ponto do dia 04/02 esta incompleto. Justifique.", type: "warning",
    read: false, createdAt: "2026-02-05T07:00:00", actionUrl: "/justificativas-ponto",
  },
  {
    id: "NOT004", userId: "USR010", title: "Chamado atualizado",
    message: "Seu chamado TK002 esta em andamento", type: "success",
    read: true, createdAt: "2026-02-05T09:00:00", actionUrl: "/meus-chamados",
  },
  {
    id: "NOT005", userId: "USR012", title: "Chamado resolvido",
    message: "Seu chamado TK003 foi resolvido", type: "success",
    read: true, createdAt: "2026-02-05T08:00:00", actionUrl: "/meus-chamados",
  },
]

// ============================================
// PAY SLIPS
// ============================================

export const paySlips: PaySlip[] = [
  {
    id: "PS001", employeeId: "USR009", month: "01", year: 2026,
    grossSalary: 6500,
    deductions: [
      { name: "INSS", value: 751.99 },
      { name: "IRRF", value: 317.14 },
      { name: "Vale Transporte", value: 390 },
    ],
    additions: [
      { name: "VR", value: 880 },
      { name: "Hora Extra", value: 240 },
    ],
    netSalary: 6160.87, status: "paid",
  },
  {
    id: "PS002", employeeId: "USR010", month: "01", year: 2026,
    grossSalary: 6000,
    deductions: [
      { name: "INSS", value: 693.00 },
      { name: "IRRF", value: 247.08 },
      { name: "Vale Transporte", value: 360 },
    ],
    additions: [
      { name: "VR", value: 880 },
    ],
    netSalary: 5579.92, status: "paid",
  },
]

// ============================================
// PROJECTS
// ============================================

export const projects: Project[] = [
  {
    id: "PRJ001", name: "Implantacao ERP", description: "Projeto de implantacao do sistema ERP",
    status: "in_progress", startDate: "2025-06-01", endDate: "2026-06-01",
    managerId: "USR002", teamMembers: ["USR004", "USR009", "USR011", "USR013"],
    progress: 65, budget: 500000,
  },
  {
    id: "PRJ002", name: "Campanha Marketing Digital", description: "Nova campanha de marketing digital Q1 2026",
    status: "in_progress", startDate: "2026-01-01", endDate: "2026-03-31",
    managerId: "USR003", teamMembers: ["USR010", "USR012"],
    progress: 40, budget: 80000,
  },
  {
    id: "PRJ003", name: "Migracao Infraestrutura Cloud", description: "Migracao de servidores on-premise para cloud",
    status: "planning", startDate: "2026-03-01", endDate: "2026-09-30",
    managerId: "USR004", teamMembers: ["USR011"],
    progress: 10, budget: 200000,
  },
]

// ============================================
// SOLICITATIONS
// ============================================

export const solicitations: Solicitation[] = [
  {
    id: "SOL001", type: "vacation", title: "Ferias - Marco 2026",
    description: "Solicito ferias de 15 dias a partir de 01/03/2026",
    status: "pending", createdBy: "USR009", createdAt: "2026-02-01T10:00:00",
  },
  {
    id: "SOL002", type: "equipment", title: "Notebook novo",
    description: "Solicito troca de notebook - atual com defeito na tela",
    status: "approved", createdBy: "USR012", createdAt: "2026-01-28T09:00:00",
    approvedBy: "USR003", approvedAt: "2026-01-29T14:00:00",
  },
  {
    id: "SOL003", type: "training", title: "Curso de Power BI",
    description: "Gostaria de fazer o curso de Power BI avancado",
    status: "pending", createdBy: "USR010", createdAt: "2026-02-03T11:00:00",
  },
  {
    id: "SOL004", type: "time_off", title: "Abono - Consulta medica",
    description: "Solicito abono de 4 horas para consulta medica dia 10/02",
    status: "approved", createdBy: "USR013", createdAt: "2026-02-04T16:00:00",
    approvedBy: "USR004", approvedAt: "2026-02-04T17:00:00",
  },
]

// ============================================
// HELPER FUNCTIONS
// ============================================

export function findUserByEmail(email: string): Employee | undefined {
  return employees.find((e) => e.email === email)
}

export function findUserById(id: string): Employee | undefined {
  return employees.find((e) => e.id === id)
}

export function getPermissionsForRole(role: UserRole): string[] {
  const roleConfig = rolePermissionsMap.find((r) => r.role === role)
  return roleConfig?.permissions || []
}

export function hasPermission(role: UserRole, permission: string): boolean {
  const perms = getPermissionsForRole(role)
  if (perms.includes("*")) return true
  return perms.includes(permission)
}

export function getEmployeesByDepartment(department: string): Employee[] {
  return employees.filter((e) => e.department === department && e.status === "active")
}

export function getEmployeesByManager(managerId: string): Employee[] {
  return employees.filter((e) => e.managerId === managerId && e.status === "active")
}

export function getTicketsByUser(userId: string): Ticket[] {
  return tickets.filter((t) => t.createdBy === userId || t.assignedTo === userId)
}

export function getNotificationsByUser(userId: string): Notification[] {
  return notifications.filter((n) => n.userId === userId)
}

export function getPaySlipsByEmployee(employeeId: string): PaySlip[] {
  return paySlips.filter((p) => p.employeeId === employeeId)
}

export function getProjectsByMember(userId: string): Project[] {
  return projects.filter((p) => p.managerId === userId || p.teamMembers.includes(userId))
}

export function getSolicitationsByUser(userId: string): Solicitation[] {
  return solicitations.filter((s) => s.createdBy === userId)
}

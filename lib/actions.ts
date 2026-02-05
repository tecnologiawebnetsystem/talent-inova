"use server"

import {
  employees,
  departments,
  timeRecords,
  tickets,
  notifications,
  paySlips,
  projects,
  solicitations,
  rolePermissionsMap,
  findUserByEmail,
  findUserById,
  getPermissionsForRole,
  getEmployeesByDepartment,
  getEmployeesByManager,
  getTicketsByUser,
  getNotificationsByUser,
  getPaySlipsByEmployee,
  getProjectsByMember,
  getSolicitationsByUser,
  type Employee,
  type UserRole,
} from "./data-store"
import { cookies } from "next/headers"

// ============================================
// AUTH ACTIONS
// ============================================

export async function loginAction(email: string, password: string) {
  const user = findUserByEmail(email)

  if (!user) {
    return { success: false, error: "Usuario nao encontrado" }
  }

  if (user.password !== password) {
    return { success: false, error: "Senha incorreta" }
  }

  if (user.status !== "active") {
    return { success: false, error: "Usuario inativo" }
  }

  // Set auth cookie with user info (in production, use JWT)
  const cookieStore = await cookies()
  const sessionData = JSON.stringify({
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    segment: user.segment,
  })

  cookieStore.set("auth-session", Buffer.from(sessionData).toString("base64"), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 86400, // 24 hours
    path: "/",
  })

  // Also set a simple auth-token for middleware check
  // httpOnly: true to prevent client-side JS from reading/stealing the token
  cookieStore.set("auth-token", "authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 86400,
    path: "/",
  })

  const permissions = getPermissionsForRole(user.role)

  return {
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      segment: user.segment,
      permissions,
      contractorInfo: user.contractorInfo ? {
        companyName: user.contractorInfo.companyName,
        consultantName: user.contractorInfo.consultantName,
        hourlyRate: user.contractorInfo.hourlyRate,
        monthlyRate: user.contractorInfo.monthlyRate,
        bankInfo: user.contractorInfo.bankInfo,
      } : undefined,
    },
  }
}

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete("auth-session")
  cookieStore.delete("auth-token")
  return { success: true }
}

export async function getSessionAction() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get("auth-session")

  if (!sessionCookie) {
    return { user: null }
  }

  try {
    const sessionData = JSON.parse(Buffer.from(sessionCookie.value, "base64").toString())
    const user = findUserById(sessionData.id)

    if (!user || user.status !== "active") {
      return { user: null }
    }

    const permissions = getPermissionsForRole(user.role)

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        segment: user.segment,
        permissions,
        department: user.department,
        position: user.position,
        contractorInfo: user.contractorInfo ? {
          companyName: user.contractorInfo.companyName,
          consultantName: user.contractorInfo.consultantName,
          hourlyRate: user.contractorInfo.hourlyRate,
          monthlyRate: user.contractorInfo.monthlyRate,
          bankInfo: user.contractorInfo.bankInfo,
        } : undefined,
      },
    }
  } catch {
    return { user: null }
  }
}

// ============================================
// EMPLOYEE ACTIONS
// ============================================

export async function getEmployeesAction() {
  return employees.map((e) => ({
    id: e.id,
    name: e.name,
    email: e.email,
    role: e.role,
    department: e.department,
    position: e.position,
    status: e.status,
    hireDate: e.hireDate,
    phone: e.phone,
  }))
}

export async function getEmployeeByIdAction(id: string) {
  const emp = findUserById(id)
  if (!emp) return null

  return {
    id: emp.id,
    name: emp.name,
    email: emp.email,
    role: emp.role,
    segment: emp.segment,
    department: emp.department,
    position: emp.position,
    salary: emp.salary,
    hireDate: emp.hireDate,
    status: emp.status,
    phone: emp.phone,
    cpf: emp.cpf,
    address: emp.address,
    benefits: emp.benefits,
    managerId: emp.managerId,
    contractorInfo: emp.contractorInfo,
  }
}

export async function getEmployeesByDepartmentAction(department: string) {
  return getEmployeesByDepartment(department).map((e) => ({
    id: e.id,
    name: e.name,
    email: e.email,
    role: e.role,
    position: e.position,
    status: e.status,
  }))
}

export async function getEmployeesByManagerAction(managerId: string) {
  return getEmployeesByManager(managerId).map((e) => ({
    id: e.id,
    name: e.name,
    email: e.email,
    role: e.role,
    department: e.department,
    position: e.position,
    status: e.status,
  }))
}

// ============================================
// DEPARTMENT ACTIONS
// ============================================

export async function getDepartmentsAction() {
  return departments.map((d) => {
    const manager = findUserById(d.managerId)
    return {
      ...d,
      managerName: manager?.name || "N/A",
    }
  })
}

// ============================================
// TIME RECORD ACTIONS
// ============================================

export async function getTimeRecordsAction(employeeId?: string) {
  if (employeeId) {
    return timeRecords.filter((tr) => tr.employeeId === employeeId)
  }
  return timeRecords.map((tr) => {
    const emp = findUserById(tr.employeeId)
    return { ...tr, employeeName: emp?.name || "N/A" }
  })
}

export async function registerTimeEntryAction(employeeId: string) {
  const now = new Date()
  const dateStr = now.toISOString().split("T")[0]
  const timeStr = now.toTimeString().slice(0, 5)

  let existingRecord = timeRecords.find(
    (tr) => tr.employeeId === employeeId && tr.date === dateStr
  )

  if (!existingRecord) {
    const newRecord = {
      id: `TR${String(timeRecords.length + 1).padStart(3, "0")}`,
      employeeId,
      date: dateStr,
      entries: [{ time: timeStr, type: "in" as const }],
      totalHours: 0,
      status: "incomplete" as const,
    }
    timeRecords.push(newRecord)
    return { success: true, entry: { time: timeStr, type: "in" }, record: newRecord }
  }

  const lastEntry = existingRecord.entries[existingRecord.entries.length - 1]
  const newType = lastEntry.type === "in" ? "out" : "in"
  existingRecord.entries.push({ time: timeStr, type: newType as "in" | "out" })

  // Calculate total hours if we have pairs
  if (existingRecord.entries.length % 2 === 0) {
    let total = 0
    for (let i = 0; i < existingRecord.entries.length; i += 2) {
      const inTime = existingRecord.entries[i].time.split(":").map(Number)
      const outTime = existingRecord.entries[i + 1].time.split(":").map(Number)
      total += (outTime[0] * 60 + outTime[1] - (inTime[0] * 60 + inTime[1])) / 60
    }
    existingRecord.totalHours = Math.round(total * 100) / 100
    if (existingRecord.entries.length >= 4) {
      existingRecord.status = "complete"
    }
  }

  return { success: true, entry: { time: timeStr, type: newType }, record: existingRecord }
}

// ============================================
// TICKET ACTIONS
// ============================================

export async function getTicketsAction(userId?: string) {
  if (userId) {
    return getTicketsByUser(userId).map((t) => {
      const creator = findUserById(t.createdBy)
      const assignee = t.assignedTo ? findUserById(t.assignedTo) : null
      return { ...t, creatorName: creator?.name || "N/A", assigneeName: assignee?.name || "N/A atribuido" }
    })
  }
  return tickets.map((t) => {
    const creator = findUserById(t.createdBy)
    const assignee = t.assignedTo ? findUserById(t.assignedTo) : null
    return { ...t, creatorName: creator?.name || "N/A", assigneeName: assignee?.name || "Nao atribuido" }
  })
}

export async function createTicketAction(data: {
  title: string
  description: string
  priority: "low" | "medium" | "high" | "critical"
  category: string
  createdBy: string
}) {
  const newTicket = {
    id: `TK${String(tickets.length + 1).padStart(3, "0")}`,
    ...data,
    status: "open" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  tickets.push(newTicket)
  return { success: true, ticket: newTicket }
}

export async function updateTicketStatusAction(ticketId: string, status: string, assignedTo?: string) {
  const ticket = tickets.find((t) => t.id === ticketId)
  if (!ticket) return { success: false, error: "Chamado nao encontrado" }

  ticket.status = status as any
  ticket.updatedAt = new Date().toISOString()
  if (assignedTo) ticket.assignedTo = assignedTo
  return { success: true, ticket }
}

// ============================================
// NOTIFICATION ACTIONS
// ============================================

export async function getNotificationsAction(userId: string) {
  return getNotificationsByUser(userId).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export async function markNotificationReadAction(notificationId: string) {
  const notification = notifications.find((n) => n.id === notificationId)
  if (notification) {
    notification.read = true
  }
  return { success: true }
}

export async function markAllNotificationsReadAction(userId: string) {
  notifications
    .filter((n) => n.userId === userId)
    .forEach((n) => { n.read = true })
  return { success: true }
}

// ============================================
// PAY SLIP ACTIONS
// ============================================

export async function getPaySlipsAction(employeeId: string) {
  return getPaySlipsByEmployee(employeeId)
}

// ============================================
// PROJECT ACTIONS
// ============================================

export async function getProjectsAction(userId?: string) {
  if (userId) {
    return getProjectsByMember(userId).map((p) => {
      const manager = findUserById(p.managerId)
      return { ...p, managerName: manager?.name || "N/A" }
    })
  }
  return projects.map((p) => {
    const manager = findUserById(p.managerId)
    return { ...p, managerName: manager?.name || "N/A" }
  })
}

// ============================================
// SOLICITATION ACTIONS
// ============================================

export async function getSolicitationsAction(userId?: string) {
  if (userId) {
    return getSolicitationsByUser(userId).map((s) => {
      const creator = findUserById(s.createdBy)
      const approver = s.approvedBy ? findUserById(s.approvedBy) : null
      return { ...s, creatorName: creator?.name || "N/A", approverName: approver?.name }
    })
  }
  return solicitations.map((s) => {
    const creator = findUserById(s.createdBy)
    const approver = s.approvedBy ? findUserById(s.approvedBy) : null
    return { ...s, creatorName: creator?.name || "N/A", approverName: approver?.name }
  })
}

export async function createSolicitationAction(data: {
  type: "vacation" | "time_off" | "expense" | "equipment" | "training" | "other"
  title: string
  description: string
  createdBy: string
}) {
  const newSolicitation = {
    id: `SOL${String(solicitations.length + 1).padStart(3, "0")}`,
    ...data,
    status: "pending" as const,
    createdAt: new Date().toISOString(),
  }
  solicitations.push(newSolicitation)
  return { success: true, solicitation: newSolicitation }
}

export async function approveSolicitationAction(solicitationId: string, approvedBy: string, approved: boolean) {
  const solicitation = solicitations.find((s) => s.id === solicitationId)
  if (!solicitation) return { success: false, error: "Solicitacao nao encontrada" }

  solicitation.status = approved ? "approved" : "rejected"
  solicitation.approvedBy = approvedBy
  solicitation.approvedAt = new Date().toISOString()
  return { success: true, solicitation }
}

// ============================================
// PERMISSION ACTIONS
// ============================================

export async function getRolePermissionsAction() {
  return rolePermissionsMap
}

export async function checkPermissionAction(role: UserRole, permission: string) {
  const perms = getPermissionsForRole(role)
  if (perms.includes("*")) return true
  return perms.includes(permission)
}

// ============================================
// DASHBOARD STATS
// ============================================

export async function getDashboardStatsAction(role: UserRole) {
  const activeEmployees = employees.filter((e) => e.status === "active").length
  const openTickets = tickets.filter((t) => t.status === "open" || t.status === "in_progress").length
  const pendingSolicitations = solicitations.filter((s) => s.status === "pending").length
  const activeProjects = projects.filter((p) => p.status === "in_progress").length
  const totalPayroll = employees
    .filter((e) => e.role !== "contractor" && e.status === "active")
    .reduce((sum, e) => sum + e.salary, 0)

  return {
    activeEmployees,
    openTickets,
    pendingSolicitations,
    activeProjects,
    totalPayroll,
    departments: departments.length,
    contractors: employees.filter((e) => e.role === "contractor" && e.status === "active").length,
    totalBudget: departments.reduce((sum, d) => sum + d.budget, 0),
  }
}

// ============================================
// PROFILE/USER DATA
// ============================================

export async function getUserProfileAction(userId: string) {
  const user = findUserById(userId)
  if (!user) return null

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    segment: user.segment,
    department: user.department,
    position: user.position,
    phone: user.phone,
    cpf: user.cpf,
    address: user.address,
    benefits: user.benefits,
    hireDate: user.hireDate,
    status: user.status,
    contractorInfo: user.contractorInfo,
  }
}

// ============================================
// ALL USERS LIST (for admin)
// ============================================

export async function getAllUsersAction() {
  // Verify caller is admin via session
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get("auth-session")
  if (sessionCookie) {
    try {
      const sessionData = JSON.parse(Buffer.from(sessionCookie.value, "base64").toString())
      if (sessionData.role !== "admin") {
        return { error: "Acesso negado: apenas administradores podem listar usuarios" }
      }
    } catch {
      return { error: "Sessao invalida" }
    }
  } else {
    return { error: "Nao autenticado" }
  }

  // NEVER expose passwords - return only safe fields
  return employees.map((e) => ({
    id: e.id,
    name: e.name,
    email: e.email,
    role: e.role,
    department: e.department,
    position: e.position,
    status: e.status,
  }))
}

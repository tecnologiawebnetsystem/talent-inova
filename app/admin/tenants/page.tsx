"use client"

import { ModulePage } from "@/components/module-page"
import { Building2 } from "lucide-react"

export default function TenantsPage() {
  return (
    <ModulePage
      title="Gestao de Tenants"
      description="Gerenciamento multi-tenancy do sistema"
      icon={Building2}
      permission="admin"
      status="development"
    />
  )
}

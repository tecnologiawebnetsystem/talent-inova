"use client"

import { ModulePage } from "@/components/module-page"
import { Building2 } from "lucide-react"

export default function AuditoriaPage() {
  return <ModulePage title="Auditoria" description="Trilha de auditoria e compliance operacional" icon={Building2} permission="backoffice" status="development" />
}

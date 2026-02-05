"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function ComplianceTrabalhistaPage() {
  return <ModulePage title="Compliance Trabalhista" description="Conformidade com legislacao trabalhista e convencoes" icon={Shield} permission="compliance" status="development" />
}

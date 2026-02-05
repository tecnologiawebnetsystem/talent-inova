"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function ComplianceLgpdPage() {
  return <ModulePage title="Compliance LGPD" description="Gestao de conformidade com a Lei Geral de Protecao de Dados" icon={Shield} permission="lgpd" status="development" />
}

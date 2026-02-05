"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function RiscosPage() {
  return <ModulePage title="Gestao de Riscos" description="Identificacao, avaliacao e mitigacao de riscos" icon={Shield} permission="riscos" status="development" />
}

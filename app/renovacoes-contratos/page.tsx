"use client"

import { ModulePage } from "@/components/module-page"
import { Building2 } from "lucide-react"

export default function RenovacoesContratosPage() {
  return <ModulePage title="Renovacoes de Contratos" description="Gestao de renovacoes e vigencias de contratos" icon={Building2} permission="contratos" status="development" />
}

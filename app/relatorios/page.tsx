"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function RelatoriosPage() {
  return <ModulePage title="Relatorios Padrao" description="Relatorios gerenciais e operacionais do sistema" icon={BarChart3} permission="relatorios" status="development" />
}

"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function RelatoriosRhPage() {
  return <ModulePage title="Relatorios de Pessoal" description="Relatorios detalhados de recursos humanos" icon={BarChart3} permission="relatorios" status="development" />
}

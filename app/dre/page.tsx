"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function DrePage() {
  return <ModulePage title="DRE" description="Demonstrativo de Resultado do Exercicio" icon={BarChart3} permission="relatorios" status="development" />
}

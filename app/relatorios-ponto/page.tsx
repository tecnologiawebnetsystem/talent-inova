"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function RelatoriosPontoPage() {
  return <ModulePage title="Relatorios de Ponto" description="Relatorios detalhados de ponto eletronico" icon={BarChart3} permission="ponto" status="development" />
}

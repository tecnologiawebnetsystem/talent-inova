"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function BalancoPage() {
  return <ModulePage title="Balanco Patrimonial" description="Balanco patrimonial e demonstracoes contabeis" icon={BarChart3} permission="relatorios" status="development" />
}

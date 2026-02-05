"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function IndicadoresFinanceirosPage() {
  return <ModulePage title="Indicadores Financeiros" description="KPIs e indicadores financeiros do negocio" icon={BarChart3} permission="relatorios" status="development" />
}

"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function IndicadoresRhPage() {
  return <ModulePage title="Indicadores RH" description="KPIs e indicadores de recursos humanos" icon={BarChart3} permission="relatorios" status="development" />
}

"use client"

import { ModulePage } from "@/components/module-page"
import { Brain } from "lucide-react"

export default function ModelosPreditivosPage() {
  return <ModulePage title="Modelos Preditivos" description="Modelos de machine learning para previsao empresarial" icon={Brain} permission="predictive_models" status="development" />
}

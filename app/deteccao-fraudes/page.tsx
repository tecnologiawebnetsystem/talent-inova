"use client"

import { ModulePage } from "@/components/module-page"
import { Brain } from "lucide-react"

export default function DeteccaoFraudesPage() {
  return <ModulePage title="Deteccao de Fraudes" description="Sistema de deteccao de fraudes com inteligencia artificial" icon={Brain} permission="fraud_detection" status="development" />
}

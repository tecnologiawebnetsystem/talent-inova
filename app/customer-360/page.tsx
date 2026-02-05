"use client"

import { ModulePage } from "@/components/module-page"
import { Brain } from "lucide-react"

export default function Customer360Page() {
  return <ModulePage title="Customer 360" description="Visao completa do cliente com analytics avancado" icon={Brain} permission="customer_360" status="development" />
}

"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function ImpostosPage() {
  return <ModulePage title="Impostos" description="Gestao e calculo de impostos e tributos" icon={Shield} permission="compliance" status="development" />
}

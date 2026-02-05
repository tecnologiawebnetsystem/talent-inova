"use client"

import { ModulePage } from "@/components/module-page"
import { Building2 } from "lucide-react"

export default function BankingPage() {
  return (
    <ModulePage
      title="ERP Banking"
      description="Integracoes bancarias e operacoes financeiras"
      icon={Building2}
      permission="banking"
      status="development"
    />
  )
}

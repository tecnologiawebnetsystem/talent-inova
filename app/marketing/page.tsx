"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function MarketingPage() {
  return (
    <ModulePage
      title="Marketing Intelligence"
      description="Gestao de campanhas, analytics e inteligencia de marketing"
      icon={BarChart3}
      permission="marketing"
      status="development"
    />
  )
}

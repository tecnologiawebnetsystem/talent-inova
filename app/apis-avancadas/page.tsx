"use client"

import { ModulePage } from "@/components/module-page"
import { Globe } from "lucide-react"

export default function ApisAvancadasPage() {
  return <ModulePage title="APIs Avancadas" description="Gestao avancada de APIs e webhooks" icon={Globe} permission="advanced_apis" status="development" />
}

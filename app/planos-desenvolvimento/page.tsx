"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function PlanosDesenvolvimentoPage() {
  return <ModulePage title="Planos de Desenvolvimento" description="PDIs e planos de desenvolvimento individual" icon={BarChart3} permission="treinamentos" status="development" />
}

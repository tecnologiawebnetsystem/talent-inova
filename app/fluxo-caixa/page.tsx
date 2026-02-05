"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function FluxoCaixaPage() {
  return <ModulePage title="Fluxo de Caixa" description="Gestao de fluxo de caixa e projecoes financeiras" icon={DollarSign} permission="financeiro" status="development" />
}

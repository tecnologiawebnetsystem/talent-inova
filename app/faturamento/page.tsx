"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function FaturamentoPage() {
  return <ModulePage title="Faturamento" description="Emissao de notas fiscais e faturamento" icon={DollarSign} permission="contratos" status="development" />
}

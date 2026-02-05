"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function ContasPagarPage() {
  return <ModulePage title="Contas a Pagar" description="Gestao de contas a pagar e vencimentos" icon={DollarSign} permission="financeiro" status="development" />
}

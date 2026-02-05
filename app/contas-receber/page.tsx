"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function ContasReceberPage() {
  return <ModulePage title="Contas a Receber" description="Gestao de recebiveis e cobrancas" icon={DollarSign} permission="financeiro" status="development" />
}

"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function ComissoesPage() {
  return <ModulePage title="Comissoes" description="Gestao de comissoes de vendas" icon={DollarSign} permission="vendas" status="development" />
}

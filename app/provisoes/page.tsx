"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function ProvisoesPage() {
  return <ModulePage title="Provisoes" description="Gestao de provisoes trabalhistas e financeiras" icon={DollarSign} permission="folha" status="development" />
}

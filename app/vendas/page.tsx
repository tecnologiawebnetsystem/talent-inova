"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function VendasPage() {
  return (
    <ModulePage
      title="Vendas"
      description="Pipeline de vendas, propostas e faturamento"
      icon={DollarSign}
      permission="vendas"
      status="development"
    />
  )
}

"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function ConciliacaoBancariaPage() {
  return <ModulePage title="Conciliacao Bancaria" description="Conciliacao automatica de extratos bancarios" icon={DollarSign} permission="banking" status="development" />
}

"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function LotesPagamentoPage() {
  return <ModulePage title="Lotes de Pagamento" description="Processamento de lotes de pagamento" icon={DollarSign} permission="financeiro" status="development" />
}

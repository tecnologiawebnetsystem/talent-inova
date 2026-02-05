"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function DadosBancariosPage() {
  return <ModulePage title="Informacoes Bancarias" description="Gerenciar dados bancarios e informacoes de pagamento" icon={DollarSign} permission="meu_cadastro_contractor" status="development" />
}

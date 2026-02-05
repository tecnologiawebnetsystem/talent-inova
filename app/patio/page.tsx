"use client"

import { ModulePage } from "@/components/module-page"
import { Truck } from "lucide-react"

export default function PatioPage() {
  return <ModulePage title="Gestao de Patio" description="Controle de patio e movimentacao de veiculos" icon={Truck} permission="patio" status="development" />
}

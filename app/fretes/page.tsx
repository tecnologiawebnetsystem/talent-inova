"use client"

import { ModulePage } from "@/components/module-page"
import { Truck } from "lucide-react"

export default function FretesPage() {
  return <ModulePage title="Fretes" description="Gestao de fretes e cotacoes de transporte" icon={Truck} permission="fretes" status="development" />
}

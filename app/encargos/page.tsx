"use client"

import { ModulePage } from "@/components/module-page"
import { DollarSign } from "lucide-react"

export default function EncargosPage() {
  return <ModulePage title="Encargos" description="Gestao de encargos sociais e trabalhistas" icon={DollarSign} permission="folha" status="development" />
}

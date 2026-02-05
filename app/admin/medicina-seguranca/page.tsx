"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function MedicinaSegurancaPage() {
  return (
    <ModulePage
      title="Medicina e Seguranca do Trabalho"
      description="Gestao de saude ocupacional e seguranca no trabalho"
      icon={Shield}
      permission="admin"
      status="development"
    />
  )
}

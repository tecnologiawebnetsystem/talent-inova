"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function PerfisPage() {
  return (
    <ModulePage
      title="Perfis e Permissoes"
      description="Gestao de perfis de acesso e permissoes do sistema"
      icon={Shield}
      permission="admin"
      status="development"
    />
  )
}

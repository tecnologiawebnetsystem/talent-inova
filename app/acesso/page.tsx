"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function AcessoPage() {
  return <ModulePage title="Controle de Acesso" description="Gestao de acessos e seguranca do sistema" icon={Shield} permission="acesso" status="development" />
}

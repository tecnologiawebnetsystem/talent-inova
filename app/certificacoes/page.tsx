"use client"

import { ModulePage } from "@/components/module-page"
import { BarChart3 } from "lucide-react"

export default function CertificacoesPage() {
  return <ModulePage title="Certificacoes" description="Gestao de certificacoes e programas de capacitacao" icon={BarChart3} permission="treinamentos" status="development" />
}

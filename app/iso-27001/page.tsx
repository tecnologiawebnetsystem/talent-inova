"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function Iso27001Page() {
  return <ModulePage title="ISO 27001" description="Gestao de seguranca da informacao - ISO 27001" icon={Shield} permission="iso27001" status="development" />
}

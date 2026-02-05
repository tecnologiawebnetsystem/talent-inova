"use client"

import { ModulePage } from "@/components/module-page"
import { Globe } from "lucide-react"

export default function ExtratosBancariosPage() {
  return <ModulePage title="Extratos Bancarios" description="Consulta e importacao de extratos bancarios" icon={Globe} permission="banking" status="development" />
}

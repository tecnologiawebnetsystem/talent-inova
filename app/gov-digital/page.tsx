"use client"

import { ModulePage } from "@/components/module-page"
import { Globe } from "lucide-react"

export default function GovDigitalPage() {
  return <ModulePage title="Gov Digital" description="Integracoes com servicos governamentais digitais" icon={Globe} permission="gov_digital" status="development" />
}

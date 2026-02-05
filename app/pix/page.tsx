"use client"

import { ModulePage } from "@/components/module-page"
import { Globe } from "lucide-react"

export default function PixPage() {
  return <ModulePage title="PIX" description="Gestao de pagamentos e recebimentos via PIX" icon={Globe} permission="banking" status="development" />
}

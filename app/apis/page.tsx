"use client"

import { ModulePage } from "@/components/module-page"
import { Settings } from "lucide-react"

export default function ApisPage() {
  return <ModulePage title="APIs" description="Gestao de APIs e integracoes do sistema" icon={Settings} permission="apis" status="development" />
}

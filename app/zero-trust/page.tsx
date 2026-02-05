"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function ZeroTrustPage() {
  return <ModulePage title="Zero Trust" description="Arquitetura de seguranca Zero Trust" icon={Shield} permission="zero_trust" status="development" />
}

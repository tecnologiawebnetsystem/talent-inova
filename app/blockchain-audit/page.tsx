"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function BlockchainAuditPage() {
  return <ModulePage title="Blockchain Audit" description="Auditoria e rastreabilidade com blockchain" icon={Shield} permission="blockchain" status="development" />
}

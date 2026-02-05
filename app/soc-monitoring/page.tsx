"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function SocMonitoringPage() {
  return <ModulePage title="SOC 24/7" description="Security Operations Center - Monitoramento continuo" icon={Shield} permission="soc" status="development" />
}

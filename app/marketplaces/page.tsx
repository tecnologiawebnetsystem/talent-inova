"use client"

import { ModulePage } from "@/components/module-page"
import { Globe } from "lucide-react"

export default function MarketplacesPage() {
  return <ModulePage title="Marketplaces" description="Integracao com marketplaces B2B e B2C" icon={Globe} permission="marketplaces" status="development" />
}

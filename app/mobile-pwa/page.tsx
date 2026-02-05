"use client"

import { ModulePage } from "@/components/module-page"
import { Smartphone } from "lucide-react"

export default function MobilePwaPage() {
  return <ModulePage title="Mobile-First PWA" description="Aplicativo progressivo mobile-first" icon={Smartphone} permission="mobile_pwa" status="development" />
}

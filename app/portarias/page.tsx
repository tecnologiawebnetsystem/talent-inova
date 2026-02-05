"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function PortariasPage() {
  return <ModulePage title="Portarias" description="Controle de portarias e acessos fisicos" icon={Shield} permission="portarias" status="development" />
}

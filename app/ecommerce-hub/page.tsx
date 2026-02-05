"use client"

import { ModulePage } from "@/components/module-page"
import { Globe } from "lucide-react"

export default function EcommerceHubPage() {
  return <ModulePage title="E-commerce Hub" description="Integracao com plataformas de e-commerce" icon={Globe} permission="ecommerce" status="development" />
}

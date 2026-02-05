"use client"

import { ModulePage } from "@/components/module-page"
import { Smartphone } from "lucide-react"

export default function ArVrPage() {
  return <ModulePage title="AR/VR Empresarial" description="Realidade aumentada e virtual para treinamento e operacoes" icon={Smartphone} permission="ar_vr" status="development" />
}

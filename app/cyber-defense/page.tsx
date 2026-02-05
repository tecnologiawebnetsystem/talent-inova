"use client"

import { ModulePage } from "@/components/module-page"
import { Shield } from "lucide-react"

export default function CyberDefensePage() {
  return <ModulePage title="Cyber Defense" description="Sistema de defesa cibernetica e resposta a incidentes" icon={Shield} permission="cyber_defense" status="development" />
}

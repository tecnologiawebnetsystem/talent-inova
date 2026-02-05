"use client"

import { ModulePage } from "@/components/module-page"
import { Smartphone } from "lucide-react"

export default function GamificacaoPage() {
  return <ModulePage title="Gamificacao" description="Sistema de gamificacao e engajamento de colaboradores" icon={Smartphone} permission="gamification" status="development" />
}

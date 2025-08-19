"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ScreenshotCapture } from "@/components/screenshot-capture"

export default function CapturaPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Sistema de Captura de Tela</h1>
          <p className="text-muted-foreground">
            Monitoramento automático de produtividade com captura inteligente de tela
          </p>
        </div>

        <ScreenshotCapture />
      </div>
    </DashboardLayout>
  )
}

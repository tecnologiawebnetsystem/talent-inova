"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { TimeTracker } from "@/components/time-tracker"

export default function TempoPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Rastreamento de Tempo</h1>
          <p className="text-muted-foreground">
            Sistema inteligente de rastreamento automático de tempo e produtividade
          </p>
        </div>

        <TimeTracker />
      </div>
    </DashboardLayout>
  )
}

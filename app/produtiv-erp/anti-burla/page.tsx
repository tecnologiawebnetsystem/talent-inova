"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { AntiFraudSystem } from "@/components/anti-fraud-system"

export default function AntiBurlaPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Sistema Anti-Burla</h1>
          <p className="text-muted-foreground">
            Detecção avançada de atividades suspeitas e proteção contra fraudes no monitoramento
          </p>
        </div>

        <AntiFraudSystem />
      </div>
    </DashboardLayout>
  )
}

"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ActivityManagement } from "@/components/activity-management"

export default function AtividadesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Gestão de Atividades</h1>
          <p className="text-muted-foreground">Configure e monitore atividades para controle de produtividade</p>
        </div>

        <ActivityManagement />
      </div>
    </DashboardLayout>
  )
}

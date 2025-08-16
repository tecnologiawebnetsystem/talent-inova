import { DashboardLayout } from "@/components/dashboard-layout"
import { PontoRegistro } from "@/components/ponto-registro"
import { PontoHistorico } from "@/components/ponto-historico"
import { PontoEstatisticas } from "@/components/ponto-estatisticas"
import { PontoJustificativas } from "@/components/ponto-justificativas"

export default function PontoPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Ponto Eletrônico</h1>
          <p className="text-muted-foreground">Controle de presença e registro de horários</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Registro de Ponto - Takes 1 column */}
          <div>
            <PontoRegistro />
          </div>

          {/* Estatísticas - Takes 2 columns */}
          <div className="lg:col-span-2">
            <PontoEstatisticas />
          </div>
        </div>

        {/* Histórico e Justificativas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PontoHistorico />
          <PontoJustificativas />
        </div>
      </div>
    </DashboardLayout>
  )
}

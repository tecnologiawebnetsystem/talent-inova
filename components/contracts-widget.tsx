"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, PenTool, Calendar, AlertTriangle, ChevronRight, Plus, Brain, DollarSign, Zap } from "lucide-react"

export function ContractsWidget() {
  const [isExpanded, setIsExpanded] = useState(false)

  const alerts = [
    { message: "5 contratos vencem em 15 dias", value: "R$ 450K", urgent: true },
    { message: "3 assinaturas pendentes", value: "R$ 180K", urgent: true },
    { message: "12 renovações automáticas", value: "R$ 890K", urgent: false },
  ]

  const contracts = [
    { id: "CTR-2024-001", client: "Tech Corp", status: "Ativo", value: "R$ 85K", renewal: 345 },
    { id: "CTR-2024-002", client: "Inovação Ltda", status: "Ativo", value: "R$ 45K", renewal: 180 },
    { id: "CTR-2024-003", client: "Digital Solutions", status: "Pendente", value: "R$ 24K", renewal: 0 },
  ]

  if (!isExpanded) {
    return (
      <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setIsExpanded(true)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <FileText className="h-4 w-4 text-blue-600" />
            Contratos - Ativos
          </CardTitle>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">47</div>
          <p className="text-xs text-muted-foreground">
            <span className="text-blue-600">R$ 3.2M</span> valor total
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Brain className="h-3 w-3 text-purple-600" />
            <span className="text-xs">87% taxa renovação</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-blue-600" />
          Contratos Inteligentes
        </CardTitle>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setIsExpanded(false)}>
            Minimizar
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-3 w-3" />
            Novo Contrato
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* KPIs Resumidos */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">47</div>
            <div className="text-xs text-muted-foreground">Contratos Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-600">R$ 3.2M</div>
            <div className="text-xs text-muted-foreground">Valor Total</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">12</div>
            <div className="text-xs text-muted-foreground">Renovações</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">87%</div>
            <div className="text-xs text-muted-foreground">Taxa Renovação</div>
          </div>
        </div>

        {/* Geração Automática IA */}
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <Zap className="h-4 w-4 text-yellow-600" />
            Geração Automática IA
          </h4>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-yellow-600">23</div>
              <div className="text-xs text-muted-foreground">Gerados</div>
            </div>
            <div>
              <div className="text-lg font-bold">156h</div>
              <div className="text-xs text-muted-foreground">Economizadas</div>
            </div>
            <div>
              <div className="text-lg font-bold">98.5%</div>
              <div className="text-xs text-muted-foreground">Precisão</div>
            </div>
          </div>
        </div>

        {/* Contratos Recentes */}
        <div>
          <h4 className="font-medium mb-3">Contratos Recentes</h4>
          <div className="space-y-2">
            {contracts.map((contract, index) => (
              <div key={index} className="flex items-center justify-between p-2 border rounded hover:bg-slate-50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <FileText className="h-3 w-3 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{contract.id}</div>
                    <div className="text-xs text-muted-foreground">{contract.client}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge size="sm" variant={contract.status === "Ativo" ? "default" : "secondary"}>
                    {contract.status}
                  </Badge>
                  <span className="text-xs font-medium">{contract.value}</span>
                  {contract.renewal > 0 && <div className="text-xs text-muted-foreground">{contract.renewal}d</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alertas */}
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            Alertas Importantes
          </h4>
          <div className="space-y-2">
            {alerts.slice(0, 3).map((alert, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-2 rounded border text-xs ${
                  alert.urgent ? "bg-orange-50 border-orange-200" : "bg-slate-50 border-slate-200"
                }`}
              >
                <span>{alert.message}</span>
                <span className="font-medium">{alert.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="flex gap-2 pt-2 border-t">
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <PenTool className="h-3 w-3" />
            Assinaturas
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <Calendar className="h-3 w-3" />
            Renovações
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <DollarSign className="h-3 w-3" />
            Relatórios
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

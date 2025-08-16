"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ChevronRight,
  Plus,
  Brain,
  CreditCard,
  Banknote,
} from "lucide-react"

export function FinanceWidget() {
  const [isExpanded, setIsExpanded] = useState(false)

  const alerts = [
    { message: "5 faturas vencem em 3 dias", amount: "R$ 45.2K", urgent: true },
    { message: "Fluxo de caixa baixo previsto", amount: "R$ 89K", urgent: true },
    { message: "Meta de receita atingida", amount: "R$ 847K", urgent: false },
  ]

  const cashFlow = [
    { period: "Semana 1", saldo: 1347, trend: "up" },
    { period: "Semana 2", saldo: 1447, trend: "up" },
    { period: "Semana 3", saldo: 1547, trend: "up" },
    { period: "Semana 4", saldo: 1657, trend: "up" },
  ]

  if (!isExpanded) {
    return (
      <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setIsExpanded(true)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-emerald-600" />
            Financeiro - Fluxo de Caixa
          </CardTitle>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">R$ 1.2M</div>
          <p className="text-xs text-muted-foreground">
            <span className="text-emerald-600">Saldo atual</span>
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Brain className="h-3 w-3 text-orange-600" />
            <span className="text-xs">Previsão 90d: R$ 1.8M</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-emerald-600" />
          Dashboard Financeiro
        </CardTitle>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setIsExpanded(false)}>
            Minimizar
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-3 w-3" />
            Nova Transação
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* KPIs Resumidos */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-600">R$ 847K</div>
            <div className="text-xs text-muted-foreground">Receita Mensal</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">R$ 524K</div>
            <div className="text-xs text-muted-foreground">Despesas</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">R$ 1.2M</div>
            <div className="text-xs text-muted-foreground">Saldo Atual</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">R$ 1.8M</div>
            <div className="text-xs text-muted-foreground">Previsão 90d</div>
          </div>
        </div>

        {/* Projeção de Fluxo de Caixa */}
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <Brain className="h-4 w-4 text-orange-600" />
            Projeção Fluxo de Caixa (IA)
          </h4>
          <div className="space-y-2">
            {cashFlow.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm">{item.period}</span>
                <div className="flex items-center gap-3 flex-1 ml-4">
                  <Progress value={75 + index * 5} className="flex-1 h-2" />
                  <div className="flex items-center gap-1">
                    {item.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 text-emerald-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    )}
                    <span className="text-sm font-medium w-12">R$ {item.saldo}K</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alertas Financeiros */}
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
                <div className="flex items-center gap-2">
                  {alert.urgent && <AlertTriangle className="h-3 w-3 text-orange-600" />}
                  <span>{alert.message}</span>
                </div>
                <span className="font-medium">{alert.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="flex gap-2 pt-2 border-t">
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <CreditCard className="h-3 w-3" />A Receber
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <Banknote className="h-3 w-3" />A Pagar
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <TrendingUp className="h-3 w-3" />
            Relatórios
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, TrendingUp, Phone, Mail, Star, Brain, ChevronRight, Plus } from "lucide-react"

export function CRMWidget() {
  const [isExpanded, setIsExpanded] = useState(false)

  const leads = [
    { name: "João Silva", company: "Tech Corp", score: 92, status: "Quente", value: "R$ 45K" },
    { name: "Maria Santos", company: "Inovação Ltda", score: 78, status: "Morno", value: "R$ 32K" },
    { name: "Pedro Costa", company: "Digital Solutions", score: 65, status: "Frio", value: "R$ 28K" },
  ]

  const pipelineData = [
    { stage: "Prospecção", count: 45, percentage: 35 },
    { stage: "Qualificação", count: 32, percentage: 65 },
    { stage: "Proposta", count: 18, percentage: 45 },
    { stage: "Fechamento", count: 8, percentage: 80 },
  ]

  if (!isExpanded) {
    return (
      <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setIsExpanded(true)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Users className="h-4 w-4 text-emerald-600" />
            CRM - Leads Ativos
          </CardTitle>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">1,247</div>
          <p className="text-xs text-muted-foreground">
            <span className="text-emerald-600">+12%</span> vs mês anterior
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Brain className="h-3 w-3 text-orange-600" />
            <span className="text-xs">Previsão IA: R$ 890K</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-emerald-600" />
          CRM Dashboard
        </CardTitle>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setIsExpanded(false)}>
            Minimizar
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-3 w-3" />
            Novo Lead
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* KPIs Resumidos */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-600">1,247</div>
            <div className="text-xs text-muted-foreground">Leads Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">24.8%</div>
            <div className="text-xs text-muted-foreground">Taxa Conversão</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">R$ 2.4M</div>
            <div className="text-xs text-muted-foreground">Pipeline</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">R$ 890K</div>
            <div className="text-xs text-muted-foreground">Previsão IA</div>
          </div>
        </div>

        {/* Pipeline Resumido */}
        <div>
          <h4 className="font-medium mb-3">Pipeline de Vendas</h4>
          <div className="space-y-2">
            {pipelineData.map((stage, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm">{stage.stage}</span>
                <div className="flex items-center gap-3 flex-1 ml-4">
                  <Progress value={stage.percentage} className="flex-1 h-2" />
                  <span className="text-sm font-medium w-8">{stage.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Leads */}
        <div>
          <h4 className="font-medium mb-3">Top Leads (Score IA)</h4>
          <div className="space-y-2">
            {leads.map((lead, index) => (
              <div key={index} className="flex items-center justify-between p-2 border rounded hover:bg-slate-50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                    <span className="text-emerald-600 text-xs font-medium">{lead.name[0]}</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium">{lead.name}</div>
                    <div className="text-xs text-muted-foreground">{lead.company}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-yellow-500 fill-current" />
                    <span className="text-xs">{lead.score}</span>
                  </div>
                  <Badge size="sm" variant={lead.status === "Quente" ? "default" : "secondary"}>
                    {lead.status}
                  </Badge>
                  <span className="text-xs font-medium">{lead.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="flex gap-2 pt-2 border-t">
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <Phone className="h-3 w-3" />
            Ligar
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <Mail className="h-3 w-3" />
            Email
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <TrendingUp className="h-3 w-3" />
            Relatório
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

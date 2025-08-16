"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Brain,
  Target,
  DollarSign,
  Users,
  X,
  Minimize2,
  Maximize2,
  RefreshCw,
} from "lucide-react"

interface AnalyticsWidgetProps {
  isOpen: boolean
  onClose: () => void
  isMinimized: boolean
  onToggleMinimize: () => void
}

export function AnalyticsWidget({ isOpen, onClose, isMinimized, onToggleMinimize }: AnalyticsWidgetProps) {
  const [isLoading, setIsLoading] = useState(false)

  const kpis = [
    { title: "Receita", value: "R$ 348k", change: "+12.5%", trend: "up", icon: DollarSign },
    { title: "Clientes", value: "156", change: "+8.2%", trend: "up", icon: Users },
    { title: "Conversão", value: "23.4%", change: "-2.1%", trend: "down", icon: Target },
  ]

  const insights = [
    {
      title: "Oportunidade B2B",
      description: "25% potencial de crescimento",
      confidence: 92,
      type: "opportunity",
    },
    {
      title: "Alerta Conversão",
      description: "Taxa caiu 15% em 7 dias",
      confidence: 88,
      type: "warning",
    },
  ]

  const handleRefresh = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 2000)
  }

  if (!isOpen) return null

  return (
    <div
      className={`fixed top-4 right-4 z-40 transition-all duration-300 ${isMinimized ? "w-80 h-16" : "w-80 h-[600px]"}`}
    >
      <Card className="h-full shadow-xl border-primary/20">
        <CardHeader className="pb-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              <CardTitle className="text-sm">Analytics IA</CardTitle>
              <Badge variant="secondary" className="text-xs bg-accent/20">
                Live
              </Badge>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefresh}
                disabled={isLoading}
                className="h-6 w-6 p-0 hover:bg-primary-foreground/20"
              >
                <RefreshCw className={`h-3 w-3 ${isLoading ? "animate-spin" : ""}`} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleMinimize}
                className="h-6 w-6 p-0 hover:bg-primary-foreground/20"
              >
                {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-6 w-6 p-0 hover:bg-primary-foreground/20"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-[calc(100%-4rem)]">
            {/* KPIs */}
            <div className="p-3 border-b">
              <div className="space-y-3">
                {kpis.map((kpi, idx) => {
                  const IconComponent = kpi.icon
                  return (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1 bg-primary/10 rounded">
                          <IconComponent className="h-3 w-3 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">{kpi.title}</p>
                          <p className="text-sm font-bold">{kpi.value}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {kpi.trend === "up" ? (
                          <TrendingUp className="h-3 w-3 text-green-600" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-600" />
                        )}
                        <span
                          className={`text-xs font-medium ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}
                        >
                          {kpi.change}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Performance */}
            <div className="p-3 border-b">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Performance Hoje</span>
                  <span>78%</span>
                </div>
                <Progress value={78} className="h-2" />
                <p className="text-xs text-muted-foreground">18 vendas de 25 meta</p>
              </div>
            </div>

            {/* AI Insights */}
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Brain className="h-3 w-3" />
                  Insights IA
                </h4>
                {insights.map((insight, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border ${
                      insight.type === "opportunity" ? "border-green-200 bg-green-50" : "border-yellow-200 bg-yellow-50"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <h5 className="text-sm font-medium">{insight.title}</h5>
                        <Badge variant="outline" className="text-xs">
                          {insight.confidence}%
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{insight.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            <div className="p-3 border-t">
              <Button size="sm" className="w-full">
                <BarChart3 className="h-3 w-3 mr-1" />
                Ver Dashboard Completo
              </Button>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}

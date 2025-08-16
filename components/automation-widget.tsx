"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Zap, Settings, TrendingUp, CheckCircle, AlertTriangle, Bot, X, Minimize2, Maximize2 } from "lucide-react"

interface AutomationWidgetProps {
  isOpen: boolean
  onClose: () => void
  isMinimized: boolean
  onToggleMinimize: () => void
}

export function AutomationWidget({ isOpen, onClose, isMinimized, onToggleMinimize }: AutomationWidgetProps) {
  const [activeAutomations] = useState(4)
  const [totalExecutions] = useState(1247)
  const [successRate] = useState(98.5)

  const recentActivity = [
    {
      name: "Aprovação de Despesas",
      action: "Executada com sucesso",
      time: "2 min",
      status: "success",
    },
    {
      name: "Follow-up de Vendas",
      action: "Email enviado",
      time: "15 min",
      status: "success",
    },
    {
      name: "Backup Inteligente",
      action: "Pausado por erro",
      time: "2h",
      status: "error",
    },
  ]

  if (!isOpen) return null

  return (
    <div
      className={`fixed bottom-4 left-4 z-40 transition-all duration-300 ${
        isMinimized ? "w-80 h-16" : "w-80 h-[500px]"
      }`}
    >
      <Card className="h-full shadow-xl border-primary/20">
        <CardHeader className="pb-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              <CardTitle className="text-sm">Automações</CardTitle>
              <Badge variant="secondary" className="text-xs bg-accent/20">
                {activeAutomations} ativas
              </Badge>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-primary-foreground/20">
                <Settings className="h-3 w-3" />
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
            {/* Quick Stats */}
            <div className="p-3 border-b bg-muted/30">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-lg font-bold text-primary">{totalExecutions}</p>
                  <p className="text-xs text-muted-foreground">Execuções</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-secondary">{successRate}%</p>
                  <p className="text-xs text-muted-foreground">Sucesso</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-accent">95h</p>
                  <p className="text-xs text-muted-foreground">Economizadas</p>
                </div>
              </div>
            </div>

            {/* Performance */}
            <div className="p-3 border-b">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Performance Geral</span>
                  <span>{successRate}%</span>
                </div>
                <Progress value={successRate} className="h-2" />
              </div>
            </div>

            {/* Recent Activity */}
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-muted-foreground">Atividade Recente</h4>
                {recentActivity.map((activity, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50">
                    <div
                      className={`p-1 rounded-full ${activity.status === "success" ? "bg-green-100" : "bg-red-100"}`}
                    >
                      {activity.status === "success" ? (
                        <CheckCircle className="h-3 w-3 text-green-600" />
                      ) : (
                        <AlertTriangle className="h-3 w-3 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{activity.name}</p>
                      <p className="text-xs text-muted-foreground">{activity.action}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            <div className="p-3 border-t">
              <div className="flex gap-2">
                <Button size="sm" className="flex-1">
                  <Bot className="h-3 w-3 mr-1" />
                  IA Sugere
                </Button>
                <Button size="sm" variant="outline">
                  <TrendingUp className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}

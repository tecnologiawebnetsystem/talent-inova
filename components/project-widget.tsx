"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { FolderOpen, Target, Clock, AlertTriangle, X, Minimize2, Maximize2, Plus } from "lucide-react"

interface ProjectWidgetProps {
  isOpen: boolean
  onClose: () => void
  isMinimized: boolean
  onToggleMinimize: () => void
}

export function ProjectWidget({ isOpen, onClose, isMinimized, onToggleMinimize }: ProjectWidgetProps) {
  const [activeProjects] = useState(3)
  const [pendingTasks] = useState(12)

  const recentProjects = [
    {
      name: "Sistema Hospitalar",
      progress: 65,
      status: "active",
      dueDate: "30/06",
      priority: "high",
    },
    {
      name: "Consultoria Processos",
      progress: 40,
      status: "active",
      dueDate: "15/05",
      priority: "medium",
    },
    {
      name: "Auditoria Segurança",
      progress: 10,
      status: "planning",
      dueDate: "30/07",
      priority: "urgent",
    },
  ]

  const urgentTasks = [
    { title: "Revisão de código", project: "Sistema Hospitalar", dueDate: "Hoje" },
    { title: "Reunião com cliente", project: "Consultoria", dueDate: "Amanhã" },
    { title: "Entrega do relatório", project: "Auditoria", dueDate: "2 dias" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "planning":
        return "bg-blue-500"
      case "paused":
        return "bg-yellow-500"
      default:
        return "bg-gray-400"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-green-100 text-green-800"
    }
  }

  if (!isOpen) return null

  return (
    <div
      className={`fixed bottom-4 right-96 z-40 transition-all duration-300 ${
        isMinimized ? "w-80 h-16" : "w-80 h-[600px]"
      }`}
    >
      <Card className="h-full shadow-xl border-primary/20">
        <CardHeader className="pb-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FolderOpen className="h-5 w-5" />
              <CardTitle className="text-sm">Projetos</CardTitle>
              <Badge variant="secondary" className="text-xs bg-accent/20">
                {activeProjects} ativos
              </Badge>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-primary-foreground/20">
                <Plus className="h-3 w-3" />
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
                  <p className="text-lg font-bold text-primary">{activeProjects}</p>
                  <p className="text-xs text-muted-foreground">Ativos</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-secondary">{pendingTasks}</p>
                  <p className="text-xs text-muted-foreground">Tarefas</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-accent">94%</p>
                  <p className="text-xs text-muted-foreground">Entrega</p>
                </div>
              </div>
            </div>

            {/* Recent Projects */}
            <div className="p-3 border-b">
              <h4 className="text-sm font-medium text-muted-foreground mb-3">Projetos Recentes</h4>
              <div className="space-y-3">
                {recentProjects.map((project, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${getStatusColor(project.status)}`} />
                        <span className="text-sm font-medium truncate">{project.name}</span>
                      </div>
                      <Badge className={`text-xs ${getPriorityColor(project.priority)}`}>
                        {project.priority === "urgent"
                          ? "Urgente"
                          : project.priority === "high"
                            ? "Alta"
                            : project.priority === "medium"
                              ? "Média"
                              : "Baixa"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{project.progress}%</span>
                      <span>Prazo: {project.dueDate}</span>
                    </div>
                    <Progress value={project.progress} className="h-1" />
                  </div>
                ))}
              </div>
            </div>

            {/* Urgent Tasks */}
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  Tarefas Urgentes
                </h4>
                {urgentTasks.map((task, idx) => (
                  <div key={idx} className="p-2 rounded-lg border bg-red-50 border-red-200">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.project}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-red-600 font-medium">{task.dueDate}</span>
                        <Button size="sm" variant="outline" className="h-6 text-xs bg-transparent">
                          Ver
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            <div className="p-3 border-t">
              <div className="flex gap-2">
                <Button size="sm" className="flex-1">
                  <Target className="h-3 w-3 mr-1" />
                  Ver Todos
                </Button>
                <Button size="sm" variant="outline">
                  <Clock className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}

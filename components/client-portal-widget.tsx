"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { FolderOpen, CheckCircle, MessageSquare, ChevronRight, Plus, Star, AlertCircle } from "lucide-react"

export function ClientPortalWidget() {
  const [isExpanded, setIsExpanded] = useState(false)

  const projects = [
    { name: "Sistema de Gestão", progress: 75, status: "Em Andamento", team: ["JS", "MS"] },
    { name: "App Mobile", progress: 45, status: "Em Andamento", team: ["AO", "RF"] },
    { name: "Integração API", progress: 90, status: "Aguardando", team: ["JS", "PC"] },
  ]

  const notifications = [
    { message: "Nova mensagem da equipe", urgent: true },
    { message: "Proposta aguardando aprovação", urgent: true },
    { message: "Documento disponível", urgent: false },
  ]

  if (!isExpanded) {
    return (
      <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setIsExpanded(true)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <FolderOpen className="h-4 w-4 text-blue-600" />
            Portal Cliente - Projetos
          </CardTitle>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">3</div>
          <p className="text-xs text-muted-foreground">
            <span className="text-blue-600">2 em andamento</span>
          </p>
          <div className="mt-3 flex items-center gap-2">
            <AlertCircle className="h-3 w-3 text-orange-600" />
            <span className="text-xs">2 pendências</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5 text-blue-600" />
          Portal do Cliente
        </CardTitle>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setIsExpanded(false)}>
            Minimizar
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-3 w-3" />
            Novo Projeto
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status Resumido */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">3</div>
            <div className="text-xs text-muted-foreground">Projetos Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">2</div>
            <div className="text-xs text-muted-foreground">Pendências</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-600">12</div>
            <div className="text-xs text-muted-foreground">Concluídos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">4.9</div>
            <div className="text-xs text-muted-foreground">Satisfação</div>
          </div>
        </div>

        {/* Projetos em Andamento */}
        <div>
          <h4 className="font-medium mb-3">Projetos em Andamento</h4>
          <div className="space-y-3">
            {projects.map((project, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded hover:bg-slate-50">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{project.name}</span>
                    <Badge size="sm" variant={project.status === "Em Andamento" ? "default" : "secondary"}>
                      {project.status}
                    </Badge>
                  </div>
                  <div className="mt-2">
                    <Progress value={project.progress} className="h-1" />
                    <div className="text-xs text-muted-foreground mt-1">{project.progress}% concluído</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <div className="flex -space-x-1">
                    {project.team.map((member, i) => (
                      <Avatar key={i} className="w-6 h-6 border-2 border-white">
                        <AvatarFallback className="text-xs">{member}</AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notificações */}
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-orange-600" />
            Notificações Recentes
          </h4>
          <div className="space-y-2">
            {notifications.map((notification, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-2 rounded border text-xs ${
                  notification.urgent ? "bg-orange-50 border-orange-200" : "bg-slate-50 border-slate-200"
                }`}
              >
                <span>{notification.message}</span>
                {notification.urgent && (
                  <Badge size="sm" variant="destructive">
                    Urgente
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="flex gap-2 pt-2 border-t">
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <MessageSquare className="h-3 w-3" />
            Chat
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <CheckCircle className="h-3 w-3" />
            Aprovar
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <Star className="h-3 w-3" />
            Avaliar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

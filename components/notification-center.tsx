"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Bell, CheckCircle, AlertTriangle, Eye } from "lucide-react"

interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  timestamp: string
  read: boolean
  actionUrl?: string
}

export function NotificationCenter() {
  const [notifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Novo chamado atribuído",
      message: "Chamado #TI-005 foi atribuído para você",
      type: "info",
      timestamp: "2024-01-15 14:30",
      read: false,
      actionUrl: "/gestao-chamados",
    },
    {
      id: "2",
      title: "SLA próximo do vencimento",
      message: "Chamado #TI-001 vence em 2 horas",
      type: "warning",
      timestamp: "2024-01-15 13:45",
      read: false,
    },
    {
      id: "3",
      title: "Chamado resolvido",
      message: "Chamado #RH-003 foi resolvido",
      type: "success",
      timestamp: "2024-01-15 12:20",
      read: true,
    },
  ])

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case "error":
        return <AlertTriangle className="w-4 h-4 text-red-600" />
      default:
        return <Bell className="w-4 h-4 text-blue-600" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "success":
        return "border-l-green-500 bg-green-600/10"
      case "warning":
        return "border-l-yellow-500 bg-yellow-600/10"
      case "error":
        return "border-l-red-500 bg-red-600/10"
      default:
        return "border-l-blue-500 bg-blue-600/10"
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 bg-card border-border" align="end">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Notificações</h4>
            <Badge variant="secondary">{unreadCount} novas</Badge>
          </div>
        </div>
        <ScrollArea className="h-80">
          <div className="p-2 space-y-2">
            {notifications.slice(0, 5).map((notification) => (
              <div
                key={notification.id}
                className={`border-l-4 rounded-lg p-3 ${getNotificationColor(notification.type)} ${
                  !notification.read ? "shadow-sm" : "opacity-75"
                }`}
              >
                <div className="flex items-start gap-2">
                  {getNotificationIcon(notification.type)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 mb-1">
                      <p className="text-sm font-medium truncate">{notification.title}</p>
                      {!notification.read && <div className="w-2 h-2 bg-primary rounded-full"></div>}
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{notification.message}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {new Date(notification.timestamp).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {notification.actionUrl && (
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                          <Eye className="h-3 w-3 mr-1" />
                          Ver
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="p-3 border-t border-border">
          <Button variant="outline" className="w-full bg-transparent border-border text-foreground" size="sm">
            Ver todas as notificacoes
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

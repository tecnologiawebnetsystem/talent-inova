"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageCircle, Send, X, Minimize2, Maximize2, Users, Bell, Settings } from "lucide-react"

interface ChatWidgetProps {
  isOpen: boolean
  onClose: () => void
  isMinimized: boolean
  onToggleMinimize: () => void
}

export function ChatWidget({ isOpen, onClose, isMinimized, onToggleMinimize }: ChatWidgetProps) {
  const [messageInput, setMessageInput] = useState("")
  const [unreadCount, setUnreadCount] = useState(3)

  const recentMessages = [
    {
      id: "1",
      sender: "Ana Silva",
      content: "Reunião às 14h confirmada!",
      timestamp: "10:30",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    {
      id: "2",
      sender: "Carlos Santos",
      content: "Sistema atualizado com sucesso",
      timestamp: "10:15",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    {
      id: "3",
      sender: "Equipe Vendas",
      content: "Meta do mês atingida! 🎉",
      timestamp: "09:45",
      avatar: "/placeholder.svg?height=32&width=32",
    },
  ]

  const handleSendMessage = () => {
    if (!messageInput.trim()) return
    // Implementar envio de mensagem
    setMessageInput("")
  }

  if (!isOpen) return null

  return (
    <div
      className={`fixed bottom-20 right-4 z-40 transition-all duration-300 ${
        isMinimized ? "w-80 h-16" : "w-80 h-[500px]"
      }`}
    >
      <Card className="h-full shadow-xl border-primary/20">
        <CardHeader className="pb-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              <CardTitle className="text-sm">Chat Empresarial</CardTitle>
              {unreadCount > 0 && (
                <Badge variant="secondary" className="text-xs bg-accent/20">
                  {unreadCount}
                </Badge>
              )}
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
            {/* Quick Actions */}
            <div className="p-3 border-b bg-muted/30">
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="text-xs h-7 bg-transparent">
                  <Users className="h-3 w-3 mr-1" />
                  Equipes
                </Button>
                <Button size="sm" variant="outline" className="text-xs h-7 bg-transparent">
                  <Bell className="h-3 w-3 mr-1" />
                  Notificações
                </Button>
              </div>
            </div>

            {/* Recent Messages */}
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-muted-foreground">Mensagens Recentes</h4>
                {recentMessages.map((message) => (
                  <div
                    key={message.id}
                    className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={message.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {message.sender
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium truncate">{message.sender}</p>
                        <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Quick Message */}
            <div className="p-3 border-t">
              <div className="flex gap-2">
                <Input
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Mensagem rápida..."
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1 text-sm"
                />
                <Button onClick={handleSendMessage} size="sm">
                  <Send className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}

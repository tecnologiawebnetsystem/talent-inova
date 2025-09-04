"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageCircle, X, Minimize2, Maximize2, Users, Bell, Settings, Bot, HelpCircle } from "lucide-react"

interface ChatWidgetProps {
  isOpen: boolean
  onClose: () => void
  isMinimized: boolean
  onToggleMinimize: () => void
}

export function ChatWidget({ isOpen, onClose, isMinimized, onToggleMinimize }: ChatWidgetProps) {
  const [messageInput, setMessageInput] = useState("")
  const [activeTab, setActiveTab] = useState("chats")
  const [unreadCount, setUnreadCount] = useState(5)

  const recentChats = [
    {
      id: "1",
      name: "Suporte TI",
      lastMessage: "Sistema atualizado com sucesso",
      timestamp: "10:30",
      avatar: "💻",
      unread: 2,
      isOnline: true,
      type: "support",
    },
    {
      id: "2",
      name: "Ana Silva",
      lastMessage: "Reunião às 14h confirmada!",
      timestamp: "10:15",
      avatar: "/placeholder.svg?height=32&width=32",
      unread: 0,
      isOnline: true,
      type: "direct",
    },
    {
      id: "3",
      name: "Equipe Vendas",
      lastMessage: "Meta do mês atingida! 🎉",
      timestamp: "09:45",
      avatar: "📈",
      unread: 1,
      isOnline: true,
      type: "channel",
    },
    {
      id: "4",
      name: "Assistente IA",
      lastMessage: "Como posso ajudá-lo hoje?",
      timestamp: "09:30",
      avatar: "🤖",
      unread: 0,
      isOnline: true,
      type: "ai",
    },
  ]

  const quickActions = [
    { icon: HelpCircle, label: "Abrir Chamado", action: "chamado" },
    { icon: Users, label: "Equipes", action: "teams" },
    { icon: Bell, label: "Notificações", action: "notifications" },
    { icon: Bot, label: "IA Assistant", action: "ai" },
  ]

  const aiSuggestions = ["Como registrar ponto?", "Política de férias", "Solicitar reembolso", "Configurar VPN"]

  const handleSendMessage = () => {
    if (!messageInput.trim()) return
    console.log("Enviando mensagem:", messageInput)
    setMessageInput("")
  }

  const handleQuickAction = (action: string) => {
    console.log("Ação rápida:", action)
    switch (action) {
      case "chamado":
        window.location.href = "/abrir-chamado"
        break
      case "ai":
        setActiveTab("ai")
        break
      default:
        break
    }
  }

  if (!isOpen) return null

  return (
    <div
      className={`fixed bottom-20 right-4 z-40 transition-all duration-300 ${
        isMinimized ? "w-80 h-16" : "w-96 h-[600px]"
      }`}
    >
      <Card className="h-full shadow-xl border-primary/20">
        <CardHeader className="pb-2 bg-gradient-to-r from-emerald-600 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              <CardTitle className="text-sm">Central de Comunicação</CardTitle>
              {unreadCount > 0 && (
                <Badge variant="secondary" className="text-xs bg-white/20 text-white">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-white/20 text-white">
                <Settings className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleMinimize}
                className="h-6 w-6 p-0 hover:bg-white/20 text-white"
              >
                {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose} className="h-6 w-6 p-0 hover:bg-white/20 text-white">
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-[calc(100%-4rem)]">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
              <TabsList className="grid w-full grid-cols-3 m-2">
                <TabsTrigger value="chats" className="text-xs">
                  Chats
                </TabsTrigger>
                <TabsTrigger value="ai" className="text-xs">
                  IA Assistant
                </TabsTrigger>
                <TabsTrigger value="suporte" className="text-xs">
                  Suporte
                </TabsTrigger>
              </TabsList>

              <TabsContent value="chats" className="flex-1 flex flex-col mt-0">
                {/* Quick Actions */}
                <div className="p-3 border-b bg-muted/30">
                  <div className="grid grid-cols-2 gap-2">
                    {quickActions.map((action, index) => (
                      <Button
                        key={index}
                        size="sm"
                        variant="outline"
                        className="text-xs h-8 bg-transparent justify-start"
                        onClick={() => handleQuickAction(action.action)}
                      >
                        <action.icon className="h-3 w-3 mr-1" />
                        {action.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Recent Chats */}
                <ScrollArea className="flex-1 p-3">
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-muted-foreground mb-3">Conversas Recentes</h4>
                    {recentChats.map((chat) => (
                      <div
                        key={chat.id}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer"
                      >
                        <div className="relative">
                          {chat.type === "support" || chat.type === "channel" || chat.type === "ai" ? (
                            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-sm">
                              {chat.avatar}
                            </div>
                          ) : (
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={chat.avatar || "/placeholder.svg"} />
                              <AvatarFallback className="text-xs">
                                {chat.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                          )}
                          {chat.isOnline && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border border-background" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium truncate">{chat.name}</p>
                            <div className="flex items-center gap-1">
                              {chat.unread > 0 && (
                                <Badge variant="destructive" className="text-xs px-1.5 py-0.5">
                                  {chat.unread}
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground">{chat.timestamp}</span>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{chat.lastMessage}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="ai" className="flex-1 flex flex-col mt-0">
                <div className="p-3 border-b">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium">Assistente IA</h4>
                      <p className="text-xs text-muted-foreground">Sempre disponível para ajudar</p>
                    </div>
                  </div>
                </div>

                <ScrollArea className="flex-1 p-3">
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        <Bot className="h-3 w-3 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="bg-muted p-2 rounded-lg text-sm">
                          Olá! Como posso ajudá-lo hoje? Posso responder perguntas sobre sistemas, políticas e
                          procedimentos.
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-medium text-muted-foreground">Perguntas Frequentes:</p>
                      {aiSuggestions.map((suggestion, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          className="w-full text-xs h-8 justify-start bg-transparent"
                          onClick={() => setMessageInput(suggestion)}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  </div>
                </ScrollArea>

                {/* AI Input */}
                <div className="p-3 border-t">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Digite sua pergunta..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <Button size="sm" onClick={handleSendMessage} disabled={!messageInput.trim()}>
                      Enviar
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="suporte" className="flex-1 flex flex-col mt-0">
                <div className="p-3 border-b">
                  <h4 className="text-sm font-medium">Central de Suporte</h4>
                  <p className="text-xs text-muted-foreground">Precisa de ajuda? Estamos aqui!</p>
                </div>

                <ScrollArea className="flex-1 p-3">
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full justify-start h-auto p-3 bg-transparent"
                      onClick={() => handleQuickAction("chamado")}
                    >
                      <div className="text-left">
                        <div className="font-medium text-sm">Abrir Chamado</div>
                        <div className="text-xs text-muted-foreground">Reportar problema ou solicitar suporte</div>
                      </div>
                    </Button>

                    <Button variant="outline" className="w-full justify-start h-auto p-3 bg-transparent">
                      <div className="text-left">
                        <div className="font-medium text-sm">Base de Conhecimento</div>
                        <div className="text-xs text-muted-foreground">Artigos e tutoriais</div>
                      </div>
                    </Button>

                    <Button variant="outline" className="w-full justify-start h-auto p-3 bg-transparent">
                      <div className="text-left">
                        <div className="font-medium text-sm">Status do Sistema</div>
                        <div className="text-xs text-muted-foreground">Verificar disponibilidade dos serviços</div>
                      </div>
                    </Button>
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </CardContent>
        )}
      </Card>
    </div>
  )
}

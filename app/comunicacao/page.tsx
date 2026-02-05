"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  MessageCircle,
  Send,
  Phone,
  Video,
  Paperclip,
  Smile,
  Search,
  Settings,
  Users,
  Hash,
  Plus,
  MoreVertical,
  Bell,
  Star,
  Edit,
  Reply,
  Forward,
  Download,
  Mic,
  Camera,
  PhoneOff,
  Bot,
  Zap,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

interface User {
  id: string
  name: string
  avatar: string
  status: "online" | "away" | "busy" | "offline"
  role: string
  department: string
}

interface Message {
  id: string
  senderId: string
  content: string
  timestamp: Date
  type: "text" | "file" | "image" | "system" | "ai-suggestion"
  reactions?: { emoji: string; users: string[] }[]
  replyTo?: string
  edited?: boolean
  attachments?: { name: string; size: string; type: string }[]
}

interface Channel {
  id: string
  name: string
  type: "public" | "private" | "direct"
  description?: string
  members: string[]
  unreadCount: number
  lastMessage?: Message
  pinned?: boolean
}

export default function ComunicacaoPage() {
  const [activeChannel, setActiveChannel] = useState("general")
  const [messageInput, setMessageInput] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [isCallActive, setIsCallActive] = useState(false)
  const [callType, setCallType] = useState<"audio" | "video">("audio")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const users: User[] = [
    {
      id: "1",
      name: "Ana Silva",
      avatar: "/placeholder.svg?height=32&width=32",
      status: "online",
      role: "Gerente",
      department: "Vendas",
    },
    {
      id: "2",
      name: "Carlos Santos",
      avatar: "/placeholder.svg?height=32&width=32",
      status: "away",
      role: "Analista",
      department: "TI",
    },
    {
      id: "3",
      name: "Maria Oliveira",
      avatar: "/placeholder.svg?height=32&width=32",
      status: "busy",
      role: "Coordenadora",
      department: "RH",
    },
    {
      id: "4",
      name: "João Costa",
      avatar: "/placeholder.svg?height=32&width=32",
      status: "online",
      role: "Diretor",
      department: "Executivo",
    },
  ]

  const channels: Channel[] = [
    {
      id: "general",
      name: "Geral",
      type: "public",
      description: "Canal principal da empresa",
      members: ["1", "2", "3", "4"],
      unreadCount: 3,
      pinned: true,
    },
    {
      id: "vendas",
      name: "Equipe Vendas",
      type: "private",
      description: "Discussões da equipe de vendas",
      members: ["1", "4"],
      unreadCount: 1,
    },
    {
      id: "ti",
      name: "TI & Suporte",
      type: "public",
      description: "Suporte técnico e TI",
      members: ["2", "4"],
      unreadCount: 0,
    },
    {
      id: "rh",
      name: "Recursos Humanos",
      type: "private",
      description: "Assuntos de RH",
      members: ["3", "4"],
      unreadCount: 2,
    },
  ]

  const messages: Message[] = [
    {
      id: "1",
      senderId: "1",
      content: "Bom dia pessoal! Como estão os números de vendas desta semana?",
      timestamp: new Date(Date.now() - 3600000),
      type: "text",
    },
    {
      id: "2",
      senderId: "4",
      content: "Ótima pergunta Ana! Vamos revisar na reunião das 14h.",
      timestamp: new Date(Date.now() - 3000000),
      type: "text",
      reactions: [{ emoji: "👍", users: ["1", "2"] }],
    },
    {
      id: "3",
      senderId: "ai",
      content:
        "💡 **Sugestão da IA**: Baseado nos dados, sugiro focar nos clientes que não compraram nos últimos 30 dias. Identifiquei 15 oportunidades com alta probabilidade de conversão.",
      timestamp: new Date(Date.now() - 1800000),
      type: "ai-suggestion",
    },
    {
      id: "4",
      senderId: "2",
      content: "Pessoal, atualizei o sistema. Algum problema reportem aqui!",
      timestamp: new Date(Date.now() - 900000),
      type: "text",
      attachments: [{ name: "release-notes.pdf", size: "2.3 MB", type: "pdf" }],
    },
    {
      id: "5",
      senderId: "3",
      content: "Lembrando que hoje temos treinamento de compliance às 16h 📚",
      timestamp: new Date(Date.now() - 300000),
      type: "text",
      reactions: [{ emoji: "📚", users: ["1", "4"] }],
    },
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!messageInput.trim()) return
    // Implementar envio de mensagem
    setMessageInput("")
  }

  const startCall = (type: "audio" | "video") => {
    setCallType(type)
    setIsCallActive(true)
  }

  const endCall = () => {
    setIsCallActive(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500"
      case "away":
        return "bg-yellow-500"
      case "busy":
        return "bg-red-500"
      default:
        return "bg-gray-400"
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  }

  const currentChannel = channels.find((c) => c.id === activeChannel)

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-8rem)] flex gap-4">
        {/* Sidebar */}
        <div className="w-80 flex flex-col gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar conversas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Channels */}
          <Card className="flex-1">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Canais</CardTitle>
                <Button size="sm" variant="ghost">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[300px]">
                <div className="space-y-1 p-3">
                  {channels.map((channel) => (
                    <div
                      key={channel.id}
                      className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                        activeChannel === channel.id ? "bg-primary/10 text-primary" : "hover:bg-muted/50"
                      }`}
                      onClick={() => setActiveChannel(channel.id)}
                    >
                      <div className="flex items-center gap-2 flex-1">
                        {channel.type === "direct" ? (
                          <MessageCircle className="h-4 w-4" />
                        ) : (
                          <Hash className="h-4 w-4" />
                        )}
                        <span className="font-medium">{channel.name}</span>
                        {channel.pinned && <Star className="h-3 w-3 fill-current" />}
                      </div>
                      {channel.unreadCount > 0 && (
                        <Badge variant="destructive" className="h-5 w-5 p-0 text-xs flex items-center justify-center">
                          {channel.unreadCount}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Online Users */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Online ({users.filter((u) => u.status === "online").length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[200px]">
                <div className="space-y-2 p-3">
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer"
                    >
                      <div className="relative">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div
                          className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-background ${getStatusColor(user.status)}`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{user.name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {user.role} • {user.department}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          <Card className="flex-1 flex flex-col">
            {/* Chat Header */}
            <CardHeader className="pb-3 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {currentChannel?.type === "direct" ? (
                      <MessageCircle className="h-5 w-5" />
                    ) : (
                      <Hash className="h-5 w-5" />
                    )}
                    <div>
                      <h2 className="font-semibold">{currentChannel?.name}</h2>
                      {currentChannel?.description && (
                        <p className="text-sm text-muted-foreground">{currentChannel.description}</p>
                      )}
                    </div>
                  </div>
                  <Badge variant="outline">{currentChannel?.members.length} membros</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => startCall("audio")}>
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => startCall("video")}>
                    <Video className="h-4 w-4" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="sm" variant="outline">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Bell className="h-4 w-4 mr-2" />
                        Notificações
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Users className="h-4 w-4 mr-2" />
                        Membros
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="h-4 w-4 mr-2" />
                        Configurações
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {messages.map((message) => {
                    const sender = users.find((u) => u.id === message.senderId)
                    const isAI = message.senderId === "ai"

                    return (
                      <div key={message.id} className="group">
                        <div
                          className={`flex gap-3 ${isAI ? "bg-primary/5 p-3 rounded-lg border border-primary/20" : ""}`}
                        >
                          <div className="flex-shrink-0">
                            {isAI ? (
                              <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <Bot className="h-4 w-4 text-primary" />
                              </div>
                            ) : (
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={sender?.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {sender?.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">{isAI ? "IA Assistant" : sender?.name}</span>
                              {isAI && <Zap className="h-3 w-3 text-primary" />}
                              <span className="text-xs text-muted-foreground">{formatTime(message.timestamp)}</span>
                              {message.edited && <span className="text-xs text-muted-foreground">(editado)</span>}
                            </div>
                            <div className="text-sm">
                              {message.type === "ai-suggestion" ? (
                                <div className="whitespace-pre-wrap">{message.content.replace(/<[^>]*>/g, "")}</div>
                              ) : (
                                message.content
                              )}
                            </div>
                            {message.attachments && (
                              <div className="mt-2 space-y-2">
                                {message.attachments.map((attachment, idx) => (
                                  <div key={idx} className="flex items-center gap-2 p-2 bg-muted rounded border">
                                    <Paperclip className="h-4 w-4" />
                                    <span className="text-sm font-medium">{attachment.name}</span>
                                    <span className="text-xs text-muted-foreground">({attachment.size})</span>
                                    <Button size="sm" variant="ghost" className="ml-auto">
                                      <Download className="h-3 w-3" />
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            )}
                            {message.reactions && (
                              <div className="flex gap-1 mt-2">
                                {message.reactions.map((reaction, idx) => (
                                  <Button
                                    key={idx}
                                    size="sm"
                                    variant="outline"
                                    className="h-6 px-2 text-xs bg-transparent"
                                  >
                                    {reaction.emoji} {reaction.users.length}
                                  </Button>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button size="sm" variant="ghost">
                                  <MoreVertical className="h-3 w-3" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Reply className="h-4 w-4 mr-2" />
                                  Responder
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Forward className="h-4 w-4 mr-2" />
                                  Encaminhar
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Smile className="h-4 w-4 mr-2" />
                                  Reagir
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="h-4 w-4 mr-2" />
                                  Editar
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div ref={messagesEndRef} />
              </ScrollArea>
            </CardContent>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Digite sua mensagem..."
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="pr-20"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
                    <Button size="sm" variant="ghost">
                      <Smile className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Mic className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <Button onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Call Interface */}
        {isCallActive && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <Card className="w-96">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {callType === "video" ? <Video className="h-5 w-5" /> : <Phone className="h-5 w-5" />}
                  Chamada {callType === "video" ? "de Vídeo" : "de Áudio"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-2">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback>AS</AvatarFallback>
                  </Avatar>
                  <p className="font-medium">Ana Silva</p>
                  <p className="text-sm text-muted-foreground">Conectando...</p>
                </div>
                <div className="flex justify-center gap-4">
                  <Button size="sm" variant="outline">
                    <Mic className="h-4 w-4" />
                  </Button>
                  {callType === "video" && (
                    <Button size="sm" variant="outline">
                      <Camera className="h-4 w-4" />
                    </Button>
                  )}
                  <Button size="sm" variant="destructive" onClick={endCall}>
                    <PhoneOff className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

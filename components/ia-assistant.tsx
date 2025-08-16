"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bot,
  Send,
  Mic,
  MicOff,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  FileText,
  BarChart3,
  Users,
  Calendar,
  X,
  Minimize2,
  Maximize2,
} from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  suggestions?: string[]
  insights?: {
    type: "warning" | "opportunity" | "insight"
    title: string
    description: string
  }[]
}

interface IAAssistantProps {
  isOpen: boolean
  onClose: () => void
  isMinimized: boolean
  onToggleMinimize: () => void
}

export function IAAssistant({ isOpen, onClose, isMinimized, onToggleMinimize }: IAAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Olá! Sou seu assistente IA integrado. Posso ajudar com análises, relatórios, automações e muito mais. Como posso ajudá-lo hoje?",
      timestamp: new Date(),
      suggestions: [
        "Analisar performance de vendas",
        "Gerar relatório financeiro",
        "Otimizar processos",
        "Identificar oportunidades",
      ],
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [activeTab, setActiveTab] = useState("chat")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    // Simular resposta da IA com insights
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "assistant",
      content: generateAIResponse(inputValue),
      timestamp: new Date(),
      insights: generateInsights(inputValue),
      suggestions: ["Detalhar mais esta análise", "Gerar relatório completo", "Criar automação", "Agendar revisão"],
    }

    setMessages((prev) => [...prev, userMessage, assistantMessage])
    setInputValue("")
  }

  const generateAIResponse = (input: string): string => {
    const responses = {
      vendas:
        "Analisando seus dados de vendas... Identifiquei um crescimento de 15% no último trimestre, com destaque para o setor de serviços técnicos. Recomendo focar em campanhas para este segmento.",
      financeiro:
        "Baseado nos dados financeiros, sua margem de lucro está 8% acima da média do setor. Identifiquei oportunidades de otimização no fluxo de caixa.",
      processos:
        "Detectei 3 gargalos principais nos seus processos: aprovações manuais (reduzem eficiência em 25%), comunicação entre departamentos e gestão de documentos.",
      default:
        "Entendi sua solicitação. Baseado nos dados disponíveis, posso fornecer insights detalhados e sugestões de melhoria. Gostaria que eu aprofunde algum aspecto específico?",
    }

    const lowerInput = input.toLowerCase()
    if (lowerInput.includes("venda")) return responses.vendas
    if (lowerInput.includes("financeiro") || lowerInput.includes("receita")) return responses.financeiro
    if (lowerInput.includes("processo") || lowerInput.includes("otimiz")) return responses.processos
    return responses.default
  }

  const generateInsights = (input: string) => {
    return [
      {
        type: "opportunity" as const,
        title: "Oportunidade Identificada",
        description: "Potencial de aumento de 20% na eficiência com automação",
      },
      {
        type: "warning" as const,
        title: "Atenção Necessária",
        description: "Prazo de entrega médio aumentou 12% este mês",
      },
    ]
  }

  const toggleVoice = () => {
    setIsListening(!isListening)
    // Implementar reconhecimento de voz aqui
  }

  if (!isOpen) return null

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ${
        isMinimized ? "w-80 h-16" : "w-96 h-[600px]"
      }`}
    >
      <Card className="h-full shadow-2xl border-primary/20">
        <CardHeader className="pb-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Bot className="h-5 w-5" />
                <Sparkles className="h-3 w-3 absolute -top-1 -right-1 text-accent animate-pulse" />
              </div>
              <CardTitle className="text-sm">IA Assistant Pro</CardTitle>
              <Badge variant="secondary" className="text-xs bg-accent/20">
                Online
              </Badge>
            </div>
            <div className="flex items-center gap-1">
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
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
              <TabsList className="grid w-full grid-cols-3 m-2">
                <TabsTrigger value="chat" className="text-xs">
                  Chat
                </TabsTrigger>
                <TabsTrigger value="insights" className="text-xs">
                  Insights
                </TabsTrigger>
                <TabsTrigger value="actions" className="text-xs">
                  Ações
                </TabsTrigger>
              </TabsList>

              <TabsContent value="chat" className="flex-1 flex flex-col m-0">
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-3 ${
                            message.type === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>

                          {message.insights && (
                            <div className="mt-3 space-y-2">
                              {message.insights.map((insight, idx) => (
                                <div key={idx} className="flex items-start gap-2 p-2 bg-background/10 rounded">
                                  {insight.type === "warning" && (
                                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                                  )}
                                  {insight.type === "opportunity" && (
                                    <TrendingUp className="h-4 w-4 text-green-500 mt-0.5" />
                                  )}
                                  {insight.type === "insight" && <Lightbulb className="h-4 w-4 text-blue-500 mt-0.5" />}
                                  <div>
                                    <p className="text-xs font-medium">{insight.title}</p>
                                    <p className="text-xs opacity-80">{insight.description}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {message.suggestions && (
                            <div className="mt-3 flex flex-wrap gap-1">
                              {message.suggestions.map((suggestion, idx) => (
                                <Button
                                  key={idx}
                                  variant="outline"
                                  size="sm"
                                  className="text-xs h-6 bg-transparent"
                                  onClick={() => setInputValue(suggestion)}
                                >
                                  {suggestion}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div ref={messagesEndRef} />
                </ScrollArea>

                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Digite sua pergunta..."
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={toggleVoice}
                      className={isListening ? "bg-red-100 text-red-600" : ""}
                    >
                      {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </Button>
                    <Button onClick={handleSendMessage} size="sm">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="insights" className="flex-1 p-4">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Card className="p-3">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <div>
                          <p className="text-xs font-medium">Vendas</p>
                          <p className="text-lg font-bold text-green-600">+15%</p>
                        </div>
                      </div>
                    </Card>
                    <Card className="p-3">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-4 w-4 text-blue-500" />
                        <div>
                          <p className="text-xs font-medium">Eficiência</p>
                          <p className="text-lg font-bold text-blue-600">87%</p>
                        </div>
                      </div>
                    </Card>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Insights Recentes</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <Lightbulb className="h-4 w-4 text-green-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-green-800">Oportunidade de Crescimento</p>
                            <p className="text-xs text-green-600">
                              Setor de manutenção com potencial de 30% de aumento
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-yellow-800">Atenção Necessária</p>
                            <p className="text-xs text-yellow-600">Tempo de resposta ao cliente aumentou 8%</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="actions" className="flex-1 p-4">
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Ações Rápidas</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <Button variant="outline" className="justify-start h-auto p-3 bg-transparent">
                      <FileText className="h-4 w-4 mr-2" />
                      <div className="text-left">
                        <p className="text-sm font-medium">Gerar Relatório</p>
                        <p className="text-xs text-muted-foreground">Relatório completo de performance</p>
                      </div>
                    </Button>
                    <Button variant="outline" className="justify-start h-auto p-3 bg-transparent">
                      <Users className="h-4 w-4 mr-2" />
                      <div className="text-left">
                        <p className="text-sm font-medium">Analisar Equipe</p>
                        <p className="text-xs text-muted-foreground">Performance e produtividade</p>
                      </div>
                    </Button>
                    <Button variant="outline" className="justify-start h-auto p-3 bg-transparent">
                      <Calendar className="h-4 w-4 mr-2" />
                      <div className="text-left">
                        <p className="text-sm font-medium">Otimizar Agenda</p>
                        <p className="text-xs text-muted-foreground">Sugestões de agendamento</p>
                      </div>
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        )}
      </Card>
    </div>
  )
}

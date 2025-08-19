"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  Brain,
  Send,
  Mic,
  MicOff,
  User,
  Bot,
  Clock,
  FileText,
  Calendar,
  DollarSign,
  Building2,
  Receipt,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export default function ChatIAPage() {
  const { user } = useAuth()
  const isContractor = user?.role === "contractor"

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      content: isContractor
        ? "Olá! Sou seu assistente IA especializado para prestadores de serviço. Posso ajudá-lo com controle de horas, faturamento, impostos, pagamentos e muito mais. Como posso ajudá-lo hoje?"
        : "Olá! Sou seu assistente IA pessoal. Como posso ajudá-lo hoje?",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: Date.now(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simular resposta da IA
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: "bot",
        content: generateAIResponse(inputMessage),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
      setIsTyping(false)
    }, 1500)
  }

  const generateAIResponse = (message) => {
    if (isContractor) {
      const contractorResponses = {
        horas:
          "Você registrou 118 horas este mês. Faltam 2 horas para atingir sua meta mensal. Deseja que eu gere o relatório de horas para aprovação?",
        faturamento:
          "Seu faturamento aprovado este mês é de R$ 17.700. O pagamento está programado para 15/02. Precisa de ajuda com a nota fiscal?",
        impostos:
          "Como PJ, você deve recolher: ISS (2-5%), INSS (11%), IRPF (conforme tabela). Posso calcular seus impostos baseado no faturamento atual?",
        pagamento:
          "Seu último pagamento foi processado em 05/02 no valor de R$ 20.700. O próximo pagamento está pendente de aprovação das horas de janeiro.",
        notafiscal:
          "Para emitir nota fiscal, você precisa: CNPJ ativo, certificado digital e sistema de NF-e. Posso te orientar sobre o processo?",
        cnpj: "Seu CNPJ está ativo e regular. Última consulta na Receita Federal: 01/02/2024. Precisa de alguma certidão específica?",
        default:
          "Posso ajudá-lo com controle de horas, faturamento, impostos PJ, pagamentos, notas fiscais, CNPJ e questões específicas de prestadores de serviço. O que gostaria de saber?",
      }

      const lowerMessage = message.toLowerCase()
      if (lowerMessage.includes("hora") || lowerMessage.includes("tempo")) return contractorResponses.horas
      if (lowerMessage.includes("faturamento") || lowerMessage.includes("faturar"))
        return contractorResponses.faturamento
      if (lowerMessage.includes("imposto") || lowerMessage.includes("iss") || lowerMessage.includes("inss"))
        return contractorResponses.impostos
      if (lowerMessage.includes("pagamento") || lowerMessage.includes("pagar")) return contractorResponses.pagamento
      if (lowerMessage.includes("nota fiscal") || lowerMessage.includes("nf")) return contractorResponses.notafiscal
      if (lowerMessage.includes("cnpj") || lowerMessage.includes("empresa")) return contractorResponses.cnpj
      return contractorResponses.default
    } else {
      const responses = {
        holerite:
          "Seu último holerite foi processado em 25/01/2024. Salário líquido: R$ 4.850,00. Deseja que eu envie por email?",
        ferias: "Você tem 22 dias de férias disponíveis. Posso ajudá-lo a solicitar suas férias. Qual período prefere?",
        ponto: "Hoje você registrou entrada às 08:00 e saída às 17:30. Total: 8h30min. Tudo certo!",
        beneficios:
          "Seus benefícios ativos: Vale Refeição (R$ 600/mês), Plano de Saúde (Unimed), Vale Transporte. Precisa de mais detalhes?",
        default:
          "Entendi sua pergunta. Posso ajudá-lo com informações sobre holerite, férias, ponto eletrônico, benefícios, solicitações e muito mais. O que gostaria de saber?",
      }

      const lowerMessage = message.toLowerCase()
      if (lowerMessage.includes("holerite") || lowerMessage.includes("salario")) return responses.holerite
      if (lowerMessage.includes("ferias")) return responses.ferias
      if (lowerMessage.includes("ponto")) return responses.ponto
      if (lowerMessage.includes("beneficio")) return responses.beneficios
      return responses.default
    }
  }

  const quickActions = isContractor
    ? [
        { icon: Clock, label: "Controle de Horas", action: () => setInputMessage("Como estão minhas horas este mês?") },
        { icon: DollarSign, label: "Faturamento", action: () => setInputMessage("Qual meu faturamento atual?") },
        { icon: Receipt, label: "Impostos PJ", action: () => setInputMessage("Como calcular meus impostos?") },
        { icon: Building2, label: "Status CNPJ", action: () => setInputMessage("Verificar situação do meu CNPJ") },
      ]
    : [
        { icon: DollarSign, label: "Ver Holerite", action: () => setInputMessage("Mostrar meu último holerite") },
        { icon: Calendar, label: "Solicitar Férias", action: () => setInputMessage("Quero solicitar férias") },
        { icon: Clock, label: "Consultar Ponto", action: () => setInputMessage("Como está meu ponto hoje?") },
        { icon: FileText, label: "Meus Benefícios", action: () => setInputMessage("Quais são meus benefícios?") },
      ]

  const suggestions = isContractor
    ? [
        "Como emitir nota fiscal?",
        "Calcular impostos PJ",
        "Status do pagamento",
        "Prazo para aprovação",
        "Documentos necessários",
      ]
    : [
        "Como solicitar férias?",
        "Qual meu saldo de VR?",
        "Preciso de declaração",
        "Horário de trabalho",
        "Benefícios disponíveis",
      ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {isContractor ? "Chat IA para Prestadores" : "Chat IA Pessoal"}
            </h1>
            <p className="text-muted-foreground">
              {isContractor
                ? "Seu assistente inteligente especializado em questões de PJ, faturamento e impostos"
                : "Seu assistente inteligente para dúvidas sobre RH, benefícios e muito mais"}
            </p>
          </div>
          <Badge className={`w-fit ${isContractor ? "bg-orange-100 text-orange-800" : "bg-blue-100 text-blue-800"}`}>
            <Brain className="h-4 w-4 mr-2" />
            {isContractor ? "IA PJ Ativa" : "IA Ativa"}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Bot className={`h-5 w-5 ${isContractor ? "text-orange-600" : "text-blue-600"}`} />
                  {isContractor ? "Assistente IA PJ" : "Assistente IA"}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`flex gap-3 max-w-[80%] ${message.type === "user" ? "flex-row-reverse" : ""}`}>
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              message.type === "user"
                                ? isContractor
                                  ? "bg-orange-100"
                                  : "bg-blue-100"
                                : "bg-green-100"
                            }`}
                          >
                            {message.type === "user" ? (
                              <User className={`h-4 w-4 ${isContractor ? "text-orange-600" : "text-blue-600"}`} />
                            ) : (
                              <Bot className="h-4 w-4 text-green-600" />
                            )}
                          </div>
                          <div
                            className={`rounded-lg p-3 ${
                              message.type === "user"
                                ? isContractor
                                  ? "bg-orange-600 text-white"
                                  : "bg-blue-600 text-white"
                                : "bg-gray-100 text-gray-900"
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p
                              className={`text-xs mt-1 ${
                                message.type === "user"
                                  ? isContractor
                                    ? "text-orange-100"
                                    : "text-blue-100"
                                  : "text-gray-500"
                              }`}
                            >
                              {message.timestamp.toLocaleTimeString("pt-BR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                          <Bot className="h-4 w-4 text-green-600" />
                        </div>
                        <div className="bg-gray-100 rounded-lg p-3">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                <div className="mt-4 space-y-3">
                  <div className="flex gap-2 flex-wrap">
                    {quickActions.map((action, idx) => {
                      const IconComponent = action.icon
                      return (
                        <Button
                          key={idx}
                          size="sm"
                          variant="outline"
                          onClick={action.action}
                          className="text-xs bg-transparent"
                        >
                          <IconComponent className="h-3 w-3 mr-1" />
                          {action.label}
                        </Button>
                      )
                    })}
                  </div>

                  <div className="flex gap-2">
                    <Input
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder={
                        isContractor ? "Pergunte sobre horas, faturamento, impostos..." : "Digite sua pergunta..."
                      }
                      onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setIsListening(!isListening)}
                      className={isListening ? "bg-red-100 text-red-600" : ""}
                    >
                      {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </Button>
                    <Button onClick={sendMessage} disabled={!inputMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sugestões</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {suggestions.map((suggestion, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-left h-auto p-2"
                    onClick={() => setInputMessage(suggestion)}
                  >
                    <span className="text-xs">{suggestion}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Estatísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Conversas hoje</span>
                  <Badge variant="secondary">{isContractor ? "8" : "12"}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Tempo médio</span>
                  <Badge variant="secondary">{isContractor ? "3.2min" : "2.5min"}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Satisfação</span>
                  <Badge className="bg-green-100 text-green-800">{isContractor ? "96%" : "98%"}</Badge>
                </div>
                {isContractor && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Consultas PJ</span>
                    <Badge className="bg-orange-100 text-orange-800">24</Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

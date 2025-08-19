"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  Mic,
  MicOff,
  Settings,
  Play,
  Square,
  CheckCircle,
  AlertCircle,
  Brain,
  Zap,
  FileText,
  Clock,
} from "lucide-react"

export default function ComandosVozPage() {
  const [isListening, setIsListening] = useState(false)
  const [isEnabled, setIsEnabled] = useState(false)
  const [currentCommand, setCurrentCommand] = useState("")
  const [confidence, setConfidence] = useState(0)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [language, setLanguage] = useState("pt-BR")
  const [sensitivity, setSensitivity] = useState(75)

  const [recognition, setRecognition] = useState(null)

  useEffect(() => {
    // Verificar suporte para Web Speech API
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognitionInstance = new SpeechRecognition()

      recognitionInstance.continuous = true
      recognitionInstance.interimResults = true
      recognitionInstance.lang = language

      recognitionInstance.onresult = (event) => {
        const last = event.results.length - 1
        const command = event.results[last][0].transcript
        const confidence = event.results[last][0].confidence

        setCurrentCommand(command)
        setConfidence(Math.round(confidence * 100))

        if (event.results[last].isFinal) {
          processCommand(command)
        }
      }

      recognitionInstance.onerror = (event) => {
        console.error("Erro no reconhecimento de voz:", event.error)
        setIsListening(false)
      }

      setRecognition(recognitionInstance)
    }
  }, [language])

  const startListening = () => {
    if (recognition && !isListening) {
      recognition.start()
      setIsListening(true)
      setCurrentCommand("")
    }
  }

  const stopListening = () => {
    if (recognition && isListening) {
      recognition.stop()
      setIsListening(false)
    }
  }

  const processCommand = (command) => {
    const lowerCommand = command.toLowerCase()

    // Simular processamento de comandos
    if (lowerCommand.includes("dashboard") || lowerCommand.includes("painel")) {
      window.location.href = "/dashboard"
    } else if (lowerCommand.includes("holerite") || lowerCommand.includes("salário")) {
      window.location.href = "/holerite"
    } else if (lowerCommand.includes("ponto")) {
      window.location.href = "/ponto"
    } else if (lowerCommand.includes("chamado")) {
      window.location.href = "/abrir-chamado"
    } else if (lowerCommand.includes("benefícios")) {
      window.location.href = "/beneficios"
    }
  }

  const comandosDisponiveis = [
    {
      categoria: "Navegação",
      comandos: [
        { comando: "Ir para dashboard", acao: "Navega para o painel principal", exemplo: "Ir para dashboard" },
        { comando: "Abrir holerite", acao: "Abre a página do holerite", exemplo: "Abrir holerite" },
        { comando: "Ver ponto", acao: "Mostra o controle de ponto", exemplo: "Ver meu ponto" },
        { comando: "Meus benefícios", acao: "Exibe os benefícios", exemplo: "Mostrar meus benefícios" },
      ],
    },
    {
      categoria: "Ações Rápidas",
      comandos: [
        { comando: "Abrir chamado", acao: "Cria um novo chamado", exemplo: "Quero abrir um chamado" },
        { comando: "Solicitar férias", acao: "Inicia solicitação de férias", exemplo: "Solicitar férias" },
        { comando: "Registrar ponto", acao: "Registra entrada/saída", exemplo: "Registrar ponto" },
        { comando: "Ver agenda", acao: "Mostra compromissos", exemplo: "Mostrar minha agenda" },
      ],
    },
    {
      categoria: "Consultas",
      comandos: [
        { comando: "Saldo férias", acao: "Consulta dias disponíveis", exemplo: "Qual meu saldo de férias?" },
        { comando: "Último holerite", acao: "Mostra último pagamento", exemplo: "Mostrar último holerite" },
        { comando: "Horas trabalhadas", acao: "Exibe horas do mês", exemplo: "Quantas horas trabalhei?" },
        { comando: "Próximos eventos", acao: "Lista próximos compromissos", exemplo: "Quais meus próximos eventos?" },
      ],
    },
  ]

  const estatisticas = [
    { label: "Comandos Reconhecidos", value: "1.247", icon: Mic, color: "text-blue-600" },
    { label: "Precisão Média", value: "94.2%", icon: CheckCircle, color: "text-green-600" },
    { label: "Tempo de Resposta", value: "0.8s", icon: Zap, color: "text-purple-600" },
    { label: "Uso Diário", value: "23 min", icon: Clock, color: "text-orange-600" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Comandos de Voz</h1>
            <p className="text-muted-foreground">Controle o sistema usando sua voz com reconhecimento inteligente</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={isEnabled ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
              <Brain className="h-4 w-4 mr-2" />
              {isEnabled ? "IA Ativa" : "IA Inativa"}
            </Badge>
            <Badge className={isListening ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"}>
              {isListening ? <Mic className="h-4 w-4 mr-2" /> : <MicOff className="h-4 w-4 mr-2" />}
              {isListening ? "Ouvindo" : "Parado"}
            </Badge>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {estatisticas.map((stat, idx) => {
            const IconComponent = stat.icon
            return (
              <Card key={idx}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <IconComponent className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Controle de Voz */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5" />
                Controle de Voz
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Status Atual */}
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div
                  className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
                    isListening ? "bg-red-500 animate-pulse" : "bg-blue-500"
                  }`}
                >
                  {isListening ? <Mic className="h-10 w-10 text-white" /> : <MicOff className="h-10 w-10 text-white" />}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  {isListening ? "Ouvindo..." : "Pronto para ouvir"}
                </h3>
                {currentCommand && (
                  <div className="mt-4 p-3 bg-white rounded-lg">
                    <p className="text-sm text-gray-600">Comando detectado:</p>
                    <p className="font-medium text-blue-800">"{currentCommand}"</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Progress value={confidence} className="flex-1 h-2" />
                      <span className="text-xs text-gray-500">{confidence}%</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Controles */}
              <div className="flex gap-4">
                <Button onClick={startListening} disabled={isListening || !isEnabled} className="flex-1">
                  <Play className="h-4 w-4 mr-2" />
                  Iniciar
                </Button>
                <Button
                  onClick={stopListening}
                  disabled={!isListening}
                  variant="outline"
                  className="flex-1 bg-transparent"
                >
                  <Square className="h-4 w-4 mr-2" />
                  Parar
                </Button>
              </div>

              {/* Configurações Rápidas */}
              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Ativar Comandos de Voz</h4>
                    <p className="text-sm text-muted-foreground">Habilitar reconhecimento</p>
                  </div>
                  <Switch checked={isEnabled} onCheckedChange={setIsEnabled} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Feedback por Voz</h4>
                    <p className="text-sm text-muted-foreground">Respostas faladas</p>
                  </div>
                  <Switch checked={voiceEnabled} onCheckedChange={setVoiceEnabled} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Configurações Avançadas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Configurações
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium">Idioma</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full mt-2 p-2 border rounded-md"
                >
                  <option value="pt-BR">Português (Brasil)</option>
                  <option value="en-US">English (US)</option>
                  <option value="es-ES">Español</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Sensibilidade ({sensitivity}%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sensitivity}
                  onChange={(e) => setSensitivity(e.target.value)}
                  className="w-full mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Baixa</span>
                  <span>Alta</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Atalhos de Teclado</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Iniciar/Parar</span>
                    <Badge variant="outline">Ctrl + M</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Configurações</span>
                    <Badge variant="outline">Ctrl + Shift + V</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Ajuda</span>
                    <Badge variant="outline">F1</Badge>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">Dica</span>
                </div>
                <p className="text-xs text-yellow-700">
                  Fale de forma clara e pausada para melhor reconhecimento. Use comandos naturais como "Mostrar meu
                  holerite" ou "Ir para dashboard".
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Lista de Comandos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Comandos Disponíveis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {comandosDisponiveis.map((categoria, idx) => (
                <div key={idx}>
                  <h3 className="font-semibold text-lg mb-3 text-blue-800">{categoria.categoria}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {categoria.comandos.map((cmd, cmdIdx) => (
                      <div key={cmdIdx} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-green-700">"{cmd.comando}"</h4>
                          <Badge variant="outline" className="text-xs">
                            {categoria.categoria}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{cmd.acao}</p>
                        <div className="text-xs text-blue-600">
                          <strong>Exemplo:</strong> "{cmd.exemplo}"
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

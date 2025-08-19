"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Eye,
  Mic,
  MicOff,
  Gamepad2,
  Brain,
  Headphones,
  Sparkles,
  Trophy,
  Target,
  Star,
  Palette,
  Settings,
  Play,
} from "lucide-react"

export default function UXRevolucionariaPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [arEnabled, setArEnabled] = useState(false)
  const [vrEnabled, setVrEnabled] = useState(false)
  const [gamificationEnabled, setGamificationEnabled] = useState(true)
  const [adaptiveUI, setAdaptiveUI] = useState(true)
  const [isListening, setIsListening] = useState(false)
  const [userLevel, setUserLevel] = useState(42)
  const [userXP, setUserXP] = useState(8750)
  const [nextLevelXP, setNextLevelXP] = useState(10000)

  const canvasRef = useRef<HTMLCanvasElement>(null)

  const uxMetrics = {
    adaptiveScore: 96.5,
    voiceAccuracy: 98.2,
    arInteractions: 1247,
    vrSessions: 89,
    gamificationEngagement: 94.8,
    gestureAccuracy: 92.1,
    userSatisfaction: 9.7,
    accessibilityScore: 99.1,
  }

  const achievements = [
    { id: 1, name: "Voice Master", description: "Usou comandos de voz por 100 horas", unlocked: true, rarity: "Epic" },
    { id: 2, name: "AR Explorer", description: "Visualizou 500 objetos em AR", unlocked: true, rarity: "Rare" },
    { id: 3, name: "VR Pioneer", description: "Completou 50 sessões VR", unlocked: false, rarity: "Legendary" },
    { id: 4, name: "Gesture Guru", description: "Executou 1000 gestos perfeitos", unlocked: true, rarity: "Common" },
  ]

  const adaptiveFeatures = [
    { name: "Interface Personalizada", status: "Ativo", efficiency: 98 },
    { name: "Predição de Ações", status: "Ativo", efficiency: 94 },
    { name: "Layout Dinâmico", status: "Ativo", efficiency: 96 },
    { name: "Cores Adaptativas", status: "Ativo", efficiency: 92 },
    { name: "Tipografia Inteligente", status: "Ativo", efficiency: 95 },
  ]

  const voiceCommands = [
    { command: "Abrir dashboard", usage: 245, accuracy: 99 },
    { command: "Gerar relatório", usage: 189, accuracy: 97 },
    { command: "Criar projeto", usage: 156, accuracy: 98 },
    { command: "Buscar cliente", usage: 134, accuracy: 96 },
    { command: "Agendar reunião", usage: 98, accuracy: 95 },
  ]

  const arObjects = [
    { name: "Gráfico 3D Vendas", interactions: 456, rating: 4.8 },
    { name: "Modelo Financeiro", interactions: 389, rating: 4.9 },
    { name: "Timeline Projeto", interactions: 234, rating: 4.7 },
    { name: "Organograma 3D", interactions: 198, rating: 4.6 },
  ]

  const vrEnvironments = [
    { name: "Sala de Reunião Virtual", sessions: 45, duration: "2h 15m" },
    { name: "Centro de Treinamento", sessions: 28, duration: "1h 45m" },
    { name: "Showroom Produtos", sessions: 16, duration: "45m" },
  ]

  const toggleVoice = () => {
    setVoiceEnabled(!voiceEnabled)
    setIsListening(!isListening)
    // Implementar reconhecimento de voz aqui
  }

  const startARSession = () => {
    setArEnabled(true)
    alert("Sessão AR iniciada! Aponte a câmera para visualizar objetos 3D.")
  }

  const startVRSession = () => {
    setVrEnabled(true)
    alert("Sessão VR iniciada! Coloque seu headset VR para começar.")
  }

  // Simulação de canvas AR
  useEffect(() => {
    if (arEnabled && canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.fillStyle = "rgba(0, 255, 0, 0.3)"
        ctx.fillRect(50, 50, 200, 100)
        ctx.fillStyle = "#000"
        ctx.font = "16px Arial"
        ctx.fillText("Objeto AR Detectado", 60, 105)
      }
    }
  }, [arEnabled])

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">UX Revolucionária com AR/VR</h1>
          <p className="text-muted-foreground">Interface adaptativa, comandos por voz e experiências imersivas</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={startARSession}>
            <Eye className="h-4 w-4 mr-2" />
            Iniciar AR
          </Button>
          <Button onClick={startVRSession}>
            <Headphones className="h-4 w-4 mr-2" />
            Iniciar VR
          </Button>
        </div>
      </div>

      {/* User Level & XP */}
      <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Trophy className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Nível {userLevel}</h3>
                <p className="text-purple-100">UX Master</p>
                <div className="flex items-center gap-2 mt-2">
                  <Progress value={(userXP / nextLevelXP) * 100} className="w-32 h-2" />
                  <span className="text-sm">
                    {userXP}/{nextLevelXP} XP
                  </span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{achievements.filter((a) => a.unlocked).length}</div>
              <div className="text-purple-100">Conquistas</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* UX Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{uxMetrics.adaptiveScore}%</p>
                <p className="text-xs text-muted-foreground">Interface Adaptativa</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Mic className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{uxMetrics.voiceAccuracy}%</p>
                <p className="text-xs text-muted-foreground">Precisão de Voz</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{uxMetrics.arInteractions}</p>
                <p className="text-xs text-muted-foreground">Interações AR</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Gamepad2 className="h-4 w-4 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{uxMetrics.gamificationEngagement}%</p>
                <p className="text-xs text-muted-foreground">Engajamento</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="adaptativa">Interface Adaptativa</TabsTrigger>
          <TabsTrigger value="voz">Comandos de Voz</TabsTrigger>
          <TabsTrigger value="ar-vr">AR/VR</TabsTrigger>
          <TabsTrigger value="gamificacao">Gamificação</TabsTrigger>
          <TabsTrigger value="configuracoes">Configurações</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Experiência UX em Tempo Real
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Satisfação do Usuário</span>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="font-bold">{uxMetrics.userSatisfaction}/10</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Score de Acessibilidade</span>
                    <span className="font-bold text-green-600">{uxMetrics.accessibilityScore}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Precisão de Gestos</span>
                    <span className="font-bold text-blue-600">{uxMetrics.gestureAccuracy}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Sessões VR Ativas</span>
                    <span className="font-bold text-purple-600">{uxMetrics.vrSessions}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Conquistas Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements
                    .filter((a) => a.unlocked)
                    .map((achievement) => (
                      <div
                        key={achievement.id}
                        className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
                      >
                        <Trophy className="h-6 w-6 text-yellow-600" />
                        <div>
                          <div className="font-medium text-sm">{achievement.name}</div>
                          <div className="text-xs text-muted-foreground">{achievement.description}</div>
                        </div>
                        <Badge variant="outline" className="ml-auto">
                          {achievement.rarity}
                        </Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="adaptativa" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Interface Adaptativa Inteligente
              </CardTitle>
              <CardDescription>
                IA que personaliza a interface baseada no comportamento e preferências do usuário
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium">Adaptação Automática</h3>
                  <p className="text-sm text-muted-foreground">Interface se adapta em tempo real</p>
                </div>
                <Switch checked={adaptiveUI} onCheckedChange={setAdaptiveUI} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {adaptiveFeatures.map((feature, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{feature.name}</h4>
                        <Badge className="bg-green-100 text-green-800">{feature.status}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Eficiência</span>
                          <span>{feature.efficiency}%</span>
                        </div>
                        <Progress value={feature.efficiency} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Alert className="mt-6">
                <Sparkles className="h-4 w-4" />
                <AlertDescription>
                  A IA detectou que você prefere layouts compactos e cores escuras. Interface adaptada automaticamente
                  para melhor produtividade.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="voz" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5" />
                Comandos de Voz Avançados
              </CardTitle>
              <CardDescription>Controle total do sistema através de comandos de voz naturais</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-medium">Reconhecimento de Voz</h3>
                  <p className="text-sm text-muted-foreground">{isListening ? "Ouvindo..." : "Clique para ativar"}</p>
                </div>
                <Button onClick={toggleVoice} variant={isListening ? "destructive" : "default"} className="gap-2">
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  {isListening ? "Parar" : "Ativar Voz"}
                </Button>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Comandos Mais Usados</h4>
                <div className="space-y-3">
                  {voiceCommands.map((cmd, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium text-sm">"{cmd.command}"</div>
                        <div className="text-xs text-muted-foreground">{cmd.usage} usos</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-sm">{cmd.accuracy}%</div>
                        <div className="text-xs text-muted-foreground">precisão</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {isListening && (
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="font-medium text-sm">Ouvindo comandos...</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Diga "Abrir dashboard", "Gerar relatório" ou qualquer comando natural
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ar-vr" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Realidade Aumentada
                </CardTitle>
                <CardDescription>Visualize dados e objetos 3D no mundo real</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Status AR</span>
                    <Badge variant={arEnabled ? "default" : "secondary"}>{arEnabled ? "Ativo" : "Inativo"}</Badge>
                  </div>

                  {arEnabled && (
                    <div className="border rounded-lg p-4 bg-gray-50">
                      <canvas ref={canvasRef} width={300} height={200} className="w-full border rounded" />
                      <p className="text-xs text-muted-foreground mt-2">
                        Simulação AR - Objetos 3D detectados na câmera
                      </p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Objetos AR Disponíveis</h4>
                    {arObjects.map((obj, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <div className="text-sm font-medium">{obj.name}</div>
                          <div className="text-xs text-muted-foreground">{obj.interactions} interações</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span className="text-xs">{obj.rating}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Headphones className="h-5 w-5" />
                  Realidade Virtual
                </CardTitle>
                <CardDescription>Ambientes imersivos para treinamento e colaboração</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Status VR</span>
                    <Badge variant={vrEnabled ? "default" : "secondary"}>{vrEnabled ? "Ativo" : "Inativo"}</Badge>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Ambientes VR</h4>
                    {vrEnvironments.map((env, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-sm">{env.name}</div>
                          <Button size="sm" variant="outline">
                            <Play className="h-3 w-3 mr-1" />
                            Entrar
                          </Button>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{env.sessions} sessões</span>
                          <span>Duração média: {env.duration}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {vrEnabled && (
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                        <span className="font-medium text-sm">Sessão VR Ativa</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Ambiente: Sala de Reunião Virtual • Tempo: 00:15:32
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="gamificacao" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gamepad2 className="h-5 w-5" />
                Gamificação Empresarial Avançada
              </CardTitle>
              <CardDescription>Sistema de pontos, conquistas e competições para engajamento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Progresso Atual</h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Nível Atual</span>
                        <span className="text-2xl font-bold">{userLevel}</span>
                      </div>
                      <Progress value={(userXP / nextLevelXP) * 100} className="h-3" />
                      <div className="text-xs text-muted-foreground mt-1">
                        {userXP} / {nextLevelXP} XP para próximo nível
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center p-3 bg-yellow-50 rounded-lg border">
                        <Trophy className="h-6 w-6 text-yellow-600 mx-auto mb-1" />
                        <div className="font-bold">23</div>
                        <div className="text-xs text-muted-foreground">Conquistas</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg border">
                        <Target className="h-6 w-6 text-green-600 mx-auto mb-1" />
                        <div className="font-bold">156</div>
                        <div className="text-xs text-muted-foreground">Metas</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Conquistas Disponíveis</h4>
                  <div className="space-y-3">
                    {achievements.map((achievement) => (
                      <div
                        key={achievement.id}
                        className={`p-3 rounded-lg border ${
                          achievement.unlocked
                            ? "bg-green-50 border-green-200"
                            : "bg-gray-50 border-gray-200 opacity-60"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="font-medium text-sm">{achievement.name}</div>
                          <Badge variant={achievement.unlocked ? "default" : "outline"} className="text-xs">
                            {achievement.rarity}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">{achievement.description}</div>
                        {achievement.unlocked && (
                          <div className="flex items-center gap-1 mt-2">
                            <Trophy className="h-3 w-3 text-yellow-500" />
                            <span className="text-xs text-green-600">Desbloqueada!</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="configuracoes" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configurações de UX
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="adaptive-ui">Interface Adaptativa</Label>
                  <Switch id="adaptive-ui" checked={adaptiveUI} onCheckedChange={setAdaptiveUI} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="voice-commands">Comandos de Voz</Label>
                  <Switch id="voice-commands" checked={voiceEnabled} onCheckedChange={setVoiceEnabled} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="ar-mode">Modo AR</Label>
                  <Switch id="ar-mode" checked={arEnabled} onCheckedChange={setArEnabled} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="vr-mode">Modo VR</Label>
                  <Switch id="vr-mode" checked={vrEnabled} onCheckedChange={setVrEnabled} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="gamification">Gamificação</Label>
                  <Switch id="gamification" checked={gamificationEnabled} onCheckedChange={setGamificationEnabled} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Personalização Visual
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Tema da Interface</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    <Button variant="outline" size="sm" className="h-12 bg-white border-2">
                      Claro
                    </Button>
                    <Button variant="outline" size="sm" className="h-12 bg-gray-900 text-white border-2">
                      Escuro
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-12 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-2"
                    >
                      Auto
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Densidade da Interface</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    <Button variant="outline" size="sm">
                      Compacta
                    </Button>
                    <Button variant="outline" size="sm">
                      Normal
                    </Button>
                    <Button variant="outline" size="sm">
                      Espaçosa
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Animações</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button variant="outline" size="sm">
                      Reduzidas
                    </Button>
                    <Button variant="outline" size="sm">
                      Completas
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

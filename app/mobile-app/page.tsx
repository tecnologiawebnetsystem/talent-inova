"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import {
  Smartphone,
  Download,
  Wifi,
  WifiOff,
  Bell,
  MapPin,
  FileSignature,
  Camera,
  Fingerprint,
  Shield,
  Zap,
  Globe,
  Settings,
  CheckCircle,
  Users,
  BarChart3,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useMobile } from "@/hooks/use-mobile"

export default function MobileAppPage() {
  const isMobile = useMobile()
  const [isOnline, setIsOnline] = useState(true)
  const [installPrompt, setInstallPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)
  const [locationEnabled, setLocationEnabled] = useState(false)
  const [offlineData, setOfflineData] = useState({
    pontos: 0,
    chamados: 0,
    assinaturas: 0,
    fotos: 0,
  })

  useEffect(() => {
    if (typeof window === "undefined") return

    // Verificar status online/offline
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    setIsOnline(navigator.onLine)
    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    // Verificar se já está instalado
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true)
    }

    // Capturar evento de instalação PWA
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault()
      setInstallPrompt(e)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)

    // Verificar permissões
    checkPermissions()

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    }
  }, [])

  const checkPermissions = async () => {
    if (typeof window === "undefined") return

    // Verificar notificações
    if ("Notification" in window) {
      const permission = await Notification.permission
      setNotificationsEnabled(permission === "granted")
    }

    // Verificar geolocalização
    if ("geolocation" in navigator) {
      try {
        const permission = await navigator.permissions.query({ name: "geolocation" })
        setLocationEnabled(permission.state === "granted")
      } catch (error) {
        console.log("Erro ao verificar permissão de localização:", error)
      }
    }
  }

  const installPWA = async () => {
    if (installPrompt) {
      installPrompt.prompt()
      const { outcome } = await installPrompt.userChoice

      if (outcome === "accepted") {
        setIsInstalled(true)
        setInstallPrompt(null)
      }
    }
  }

  const requestNotificationPermission = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) return

    const permission = await Notification.requestPermission()
    setNotificationsEnabled(permission === "granted")

    if (permission === "granted") {
      // Registrar para push notifications
      if ("serviceWorker" in navigator) {
        const registration = await navigator.serviceWorker.ready
        await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: "YOUR_VAPID_PUBLIC_KEY", // Substituir pela chave real
        })
      }
    }
  }

  const requestLocationPermission = async () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) return

    try {
      await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject)
      })
      setLocationEnabled(true)
    } catch (error) {
      console.error("Erro ao solicitar localização:", error)
    }
  }

  const mobileFeatures = [
    {
      icon: MapPin,
      title: "Ponto com GPS",
      description: "Registro de ponto com localização precisa",
      status: locationEnabled ? "ativo" : "inativo",
      color: locationEnabled ? "text-green-600" : "text-gray-600",
      bgColor: locationEnabled ? "bg-green-100" : "bg-gray-100",
    },
    {
      icon: FileSignature,
      title: "Assinatura Digital",
      description: "Assine documentos com o dedo na tela",
      status: "ativo",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      icon: Camera,
      title: "Captura de Fotos",
      description: "Anexe fotos aos chamados e relatórios",
      status: "ativo",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      icon: Bell,
      title: "Notificações Push",
      description: "Receba alertas em tempo real",
      status: notificationsEnabled ? "ativo" : "inativo",
      color: notificationsEnabled ? "text-orange-600" : "text-gray-600",
      bgColor: notificationsEnabled ? "bg-orange-100" : "bg-gray-100",
    },
    {
      icon: WifiOff,
      title: "Modo Offline",
      description: "Funciona sem conexão com internet",
      status: "ativo",
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      icon: Fingerprint,
      title: "Biometria",
      description: "Login seguro com impressão digital",
      status: "ativo",
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
  ]

  const appStats = [
    {
      title: "Usuários Mobile",
      value: "1.247",
      change: "+23.5%",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Instalações PWA",
      value: "856",
      change: "+45.2%",
      icon: Download,
      color: "text-green-600",
    },
    {
      title: "Uso Offline",
      value: "34.2%",
      change: "+12.1%",
      icon: WifiOff,
      color: "text-purple-600",
    },
    {
      title: "Engagement",
      value: "87.5%",
      change: "+8.7%",
      icon: BarChart3,
      color: "text-orange-600",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Mobile-First Experience</h1>
            <p className="text-muted-foreground">App nativo, PWA avançado, geolocalização e funcionalidades offline</p>
          </div>
          <div className="flex gap-2">
            <div className="flex items-center gap-2">
              {isOnline ? (
                <div className="flex items-center gap-2 text-green-600">
                  <Wifi className="h-4 w-4" />
                  <span className="text-sm">Online</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-600">
                  <WifiOff className="h-4 w-4" />
                  <span className="text-sm">Offline</span>
                </div>
              )}
            </div>
            {!isInstalled && installPrompt && (
              <Button onClick={installPWA}>
                <Download className="h-4 w-4 mr-2" />
                Instalar App
              </Button>
            )}
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {appStats.map((stat, idx) => {
            const IconComponent = stat.icon
            return (
              <Card key={idx}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className={`text-sm font-medium ${stat.color}`}>{stat.change}</p>
                    </div>
                    <IconComponent className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* PWA Installation Status */}
        {!isInstalled && (
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Smartphone className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-blue-900">Instale o App ServiçosPro</h3>
                  <p className="text-blue-700 mt-1">
                    Tenha acesso rápido, notificações push e funcione offline. Instale nosso PWA para uma experiência
                    nativa.
                  </p>
                  <div className="flex gap-2 mt-4">
                    {installPrompt && (
                      <Button onClick={installPWA} className="bg-blue-600 hover:bg-blue-700">
                        <Download className="h-4 w-4 mr-2" />
                        Instalar Agora
                      </Button>
                    )}
                    <Button variant="outline" className="border-blue-300 text-blue-700 bg-transparent">
                      <Globe className="h-4 w-4 mr-2" />
                      Usar no Navegador
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Mobile Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mobileFeatures.map((feature, idx) => {
            const IconComponent = feature.icon
            return (
              <Card key={idx}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${feature.bgColor}`}>
                      <IconComponent className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{feature.title}</h3>
                        <Badge
                          className={
                            feature.status === "ativo" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                          }
                        >
                          {feature.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>

                      {feature.title === "Notificações Push" && !notificationsEnabled && (
                        <Button size="sm" onClick={requestNotificationPermission}>
                          <Bell className="h-4 w-4 mr-2" />
                          Ativar
                        </Button>
                      )}

                      {feature.title === "Ponto com GPS" && !locationEnabled && (
                        <Button size="sm" onClick={requestLocationPermission}>
                          <MapPin className="h-4 w-4 mr-2" />
                          Permitir Localização
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Offline Data Status */}
        {!isOnline && (
          <Card className="border-yellow-200 bg-yellow-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-800">
                <WifiOff className="h-5 w-5" />
                Modo Offline Ativo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-yellow-700 mb-4">
                Você está trabalhando offline. Os dados serão sincronizados automaticamente quando a conexão for
                restaurada.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-800">{offlineData.pontos}</div>
                  <p className="text-sm text-yellow-600">Pontos Pendentes</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-800">{offlineData.chamados}</div>
                  <p className="text-sm text-yellow-600">Chamados Pendentes</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-800">{offlineData.assinaturas}</div>
                  <p className="text-sm text-yellow-600">Assinaturas Pendentes</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-800">{offlineData.fotos}</div>
                  <p className="text-sm text-yellow-600">Fotos Pendentes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Mobile Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Performance Mobile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Tempo de Carregamento</span>
                  <div className="flex items-center gap-2">
                    <Progress value={92} className="w-20" />
                    <span className="text-sm">1.2s</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span>First Contentful Paint</span>
                  <div className="flex items-center gap-2">
                    <Progress value={95} className="w-20" />
                    <span className="text-sm">0.8s</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span>Largest Contentful Paint</span>
                  <div className="flex items-center gap-2">
                    <Progress value={88} className="w-20" />
                    <span className="text-sm">1.5s</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span>Cumulative Layout Shift</span>
                  <div className="flex items-center gap-2">
                    <Progress value={96} className="w-20" />
                    <span className="text-sm">0.02</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Segurança Mobile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>HTTPS Ativo</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Seguro</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Service Worker</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>CSP Headers</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Configurado</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Biometria</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Disponível</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mobile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Configurações Mobile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Notificações Push</h4>
                    <p className="text-sm text-muted-foreground">Receber alertas em tempo real</p>
                  </div>
                  <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Geolocalização</h4>
                    <p className="text-sm text-muted-foreground">Permitir acesso à localização</p>
                  </div>
                  <Switch checked={locationEnabled} onCheckedChange={setLocationEnabled} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Modo Offline</h4>
                    <p className="text-sm text-muted-foreground">Funcionar sem internet</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Sincronização Automática</h4>
                    <p className="text-sm text-muted-foreground">Sync quando voltar online</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Compressão de Imagens</h4>
                    <p className="text-sm text-muted-foreground">Reduzir tamanho das fotos</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Tema Escuro Automático</h4>
                    <p className="text-sm text-muted-foreground">Seguir configuração do sistema</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

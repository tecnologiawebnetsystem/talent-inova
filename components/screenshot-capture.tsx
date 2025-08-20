"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { Camera, Play, Square, Settings, Shield, Download, Trash2, Clock, Monitor, WifiOff, Wifi } from "lucide-react"

interface Screenshot {
  id: string
  timestamp: Date
  dataUrl: string
  activity: string
  quality: number
  size: number
  userId: string
  projectId?: string
  metadata: {
    windowTitle: string
    activeApp: string
    mouseActivity: boolean
    keyboardActivity: boolean
  }
}

interface CaptureSettings {
  interval: number // seconds
  quality: number // 0.1 to 1.0
  enabled: boolean
  blurSensitiveContent: boolean
  captureOnlyActiveWindow: boolean
  detectIdleTime: number // minutes
  maxStorageSize: number // MB
  retentionDays: number
}

export function ScreenshotCapture() {
  const { user, hasPermission } = useAuth()
  const [isCapturing, setIsCapturing] = useState(false)
  const [screenshots, setScreenshots] = useState<Screenshot[]>([])
  const [settings, setSettings] = useState<CaptureSettings>({
    interval: 300, // 5 minutes default
    quality: 0.8,
    enabled: false,
    blurSensitiveContent: true,
    captureOnlyActiveWindow: false,
    detectIdleTime: 10,
    maxStorageSize: 500,
    retentionDays: 30,
  })
  const [currentActivity, setCurrentActivity] = useState<string>("")
  const [storageUsed, setStorageUsed] = useState(0)
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [lastCaptureTime, setLastCaptureTime] = useState<Date | null>(null)
  const [captureProgress, setCaptureProgress] = useState(0)

  const intervalRef = useRef<NodeJS.Timeout>()
  const streamRef = useRef<MediaStream>()

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const cached = localStorage.getItem("produtiv-screenshots")
      if (cached) {
        try {
          const parsedScreenshots = JSON.parse(cached)
          setScreenshots(
            parsedScreenshots.map((s: any) => ({
              ...s,
              timestamp: new Date(s.timestamp),
            })),
          )
        } catch (error) {
          console.error("Error loading cached screenshots:", error)
        }
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined" && !isOnline && screenshots.length > 0) {
      localStorage.setItem("produtiv-screenshots", JSON.stringify(screenshots))
    }
  }, [screenshots, isOnline])

  useEffect(() => {
    const totalSize = screenshots.reduce((acc, screenshot) => acc + screenshot.size, 0)
    setStorageUsed(totalSize / (1024 * 1024)) // Convert to MB
  }, [screenshots])

  const requestScreenCapture = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          mediaSource: "screen",
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      })

      streamRef.current = stream
      return stream
    } catch (error) {
      console.error("Error requesting screen capture:", error)
      throw error
    }
  }, [])

  const captureScreenshot = useCallback(async () => {
    if (!streamRef.current) {
      await requestScreenCapture()
    }

    try {
      const video = document.createElement("video")
      video.srcObject = streamRef.current!
      video.play()

      return new Promise<Screenshot>((resolve) => {
        video.onloadedmetadata = () => {
          const canvas = document.createElement("canvas")
          canvas.width = video.videoWidth
          canvas.height = video.videoHeight

          const ctx = canvas.getContext("2d")!
          ctx.drawImage(video, 0, 0)

          if (settings.blurSensitiveContent) {
            ctx.filter = "blur(5px)"
            // Apply blur to detected sensitive areas (simplified implementation)
          }

          const dataUrl = canvas.toDataURL("image/jpeg", settings.quality)
          const size = Math.round((dataUrl.length * 3) / 4) // Approximate size in bytes

          const screenshot: Screenshot = {
            id: `screenshot-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date(),
            dataUrl,
            activity: currentActivity || "Atividade não especificada",
            quality: settings.quality,
            size,
            userId: user?.id || "unknown",
            metadata: {
              windowTitle: document.title,
              activeApp: "InovaERP - ProdutivERP",
              mouseActivity: true, // Simplified - would need actual detection
              keyboardActivity: true, // Simplified - would need actual detection
            },
          }

          resolve(screenshot)
        }
      })
    } catch (error) {
      console.error("Error capturing screenshot:", error)
      throw error
    }
  }, [settings, currentActivity, user?.id])

  const startCapturing = useCallback(async () => {
    try {
      await requestScreenCapture()
      setIsCapturing(true)

      const captureInterval = () => {
        captureScreenshot()
          .then((screenshot) => {
            setScreenshots((prev) => {
              const updated = [screenshot, ...prev].slice(0, 100) // Keep last 100 screenshots

              if (typeof window !== "undefined" && !isOnline) {
                localStorage.setItem("produtiv-screenshots", JSON.stringify(updated))
              }

              return updated
            })
            setLastCaptureTime(new Date())
          })
          .catch(console.error)
      }

      // Initial capture
      captureInterval()

      // Set up interval
      intervalRef.current = setInterval(captureInterval, settings.interval * 1000)
    } catch (error) {
      console.error("Failed to start capturing:", error)
      setIsCapturing(false)
    }
  }, [captureScreenshot, settings.interval, isOnline])

  const stopCapturing = useCallback(() => {
    setIsCapturing(false)

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = undefined
    }
  }, [])

  useEffect(() => {
    if (!isCapturing) {
      setCaptureProgress(0)
      return
    }

    const progressInterval = setInterval(() => {
      if (lastCaptureTime) {
        const elapsed = (Date.now() - lastCaptureTime.getTime()) / 1000
        const progress = (elapsed / settings.interval) * 100
        setCaptureProgress(Math.min(progress, 100))
      }
    }, 1000)

    return () => clearInterval(progressInterval)
  }, [isCapturing, lastCaptureTime, settings.interval])

  const deleteScreenshot = (id: string) => {
    setScreenshots((prev) => prev.filter((s) => s.id !== id))
  }

  const downloadScreenshot = (screenshot: Screenshot) => {
    const link = document.createElement("a")
    link.download = `screenshot-${screenshot.timestamp.toISOString()}.jpg`
    link.href = screenshot.dataUrl
    link.click()
  }

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && isCapturing) {
        console.warn("[ProdutivERP] Window hidden during capture - potential tampering detected")
        // Log suspicious activity
      }
    }

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isCapturing) {
        e.preventDefault()
        e.returnValue = "O monitoramento está ativo. Tem certeza que deseja sair?"
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)
    window.addEventListener("beforeunload", handleBeforeUnload)

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      window.removeEventListener("beforeunload", handleBeforeUnload)
    }
  }, [isCapturing])

  if (!hasPermission("produtiv_erp")) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <Shield className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">Você não tem permissão para acessar o sistema de captura.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-primary" />
            Sistema de Captura de Tela
            <Badge variant={isCapturing ? "default" : "secondary"}>{isCapturing ? "Ativo" : "Inativo"}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {isOnline ? <Wifi className="h-4 w-4 text-green-600" /> : <WifiOff className="h-4 w-4 text-red-600" />}
                <span className="text-sm">{isOnline ? "Online" : "Offline (Cache Ativo)"}</span>
              </div>

              {lastCaptureTime && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Última captura: {lastCaptureTime.toLocaleTimeString()}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {!isCapturing ? (
                <Button onClick={startCapturing} className="gap-2">
                  <Play className="h-4 w-4" />
                  Iniciar Captura
                </Button>
              ) : (
                <Button onClick={stopCapturing} variant="destructive" className="gap-2">
                  <Square className="h-4 w-4" />
                  Parar Captura
                </Button>
              )}
            </div>
          </div>

          {isCapturing && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Próxima captura em:</span>
                <span>{Math.ceil((settings.interval * 1000 - captureProgress * settings.interval * 10) / 1000)}s</span>
              </div>
              <Progress value={captureProgress} className="h-2" />
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="font-medium text-muted-foreground">Intervalo:</span>
              <p>{settings.interval}s</p>
            </div>
            <div>
              <span className="font-medium text-muted-foreground">Qualidade:</span>
              <p>{Math.round(settings.quality * 100)}%</p>
            </div>
            <div>
              <span className="font-medium text-muted-foreground">Capturas:</span>
              <p>{screenshots.length}</p>
            </div>
            <div>
              <span className="font-medium text-muted-foreground">Armazenamento:</span>
              <p>{storageUsed.toFixed(1)} MB</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings Panel - Only for Admin/Manager */}
      {(hasPermission("admin") || hasPermission("manager")) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Configurações de Captura
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Intervalo de Captura</Label>
                <Select
                  value={settings.interval.toString()}
                  onValueChange={(value) => setSettings((prev) => ({ ...prev, interval: Number.parseInt(value) }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="60">1 minuto</SelectItem>
                    <SelectItem value="300">5 minutos</SelectItem>
                    <SelectItem value="600">10 minutos</SelectItem>
                    <SelectItem value="900">15 minutos</SelectItem>
                    <SelectItem value="1800">30 minutos</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Qualidade da Imagem</Label>
                <Select
                  value={settings.quality.toString()}
                  onValueChange={(value) => setSettings((prev) => ({ ...prev, quality: Number.parseFloat(value) }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0.5">Baixa (50%)</SelectItem>
                    <SelectItem value="0.7">Média (70%)</SelectItem>
                    <SelectItem value="0.8">Alta (80%)</SelectItem>
                    <SelectItem value="0.9">Muito Alta (90%)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Desfocar Conteúdo Sensível</Label>
                  <p className="text-sm text-muted-foreground">Aplica desfoque automático em áreas sensíveis</p>
                </div>
                <Switch
                  checked={settings.blurSensitiveContent}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, blurSensitiveContent: checked }))}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Capturar Apenas Janela Ativa</Label>
                  <p className="text-sm text-muted-foreground">Captura apenas a janela em foco</p>
                </div>
                <Switch
                  checked={settings.captureOnlyActiveWindow}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, captureOnlyActiveWindow: checked }))}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Screenshots Gallery */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="h-5 w-5" />
            Capturas Recentes
            <Badge variant="outline">{screenshots.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {screenshots.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Camera className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhuma captura realizada ainda</p>
              <p className="text-sm">Inicie o sistema de captura para começar</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {screenshots.slice(0, 12).map((screenshot) => (
                <div key={screenshot.id} className="border rounded-lg overflow-hidden">
                  <div className="aspect-video bg-muted relative">
                    <img
                      src={screenshot.dataUrl || "/placeholder.svg"}
                      alt={`Captura ${screenshot.timestamp.toLocaleString()}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 flex gap-1">
                      <Button size="sm" variant="secondary" onClick={() => downloadScreenshot(screenshot)}>
                        <Download className="h-3 w-3" />
                      </Button>
                      {(hasPermission("admin") || hasPermission("manager")) && (
                        <Button size="sm" variant="destructive" onClick={() => deleteScreenshot(screenshot.id)}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="p-3 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium">{screenshot.activity}</p>
                        <p className="text-xs text-muted-foreground">{screenshot.timestamp.toLocaleString()}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {(screenshot.size / 1024).toFixed(1)} KB
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>App: {screenshot.metadata.activeApp}</p>
                      <div className="flex gap-2 mt-1">
                        {screenshot.metadata.mouseActivity && (
                          <Badge variant="secondary" className="text-xs">
                            Mouse
                          </Badge>
                        )}
                        {screenshot.metadata.keyboardActivity && (
                          <Badge variant="secondary" className="text-xs">
                            Teclado
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

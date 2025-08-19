"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  WifiOff,
  Wifi,
  Clock,
  CheckCircle,
  AlertTriangle,
  Database,
  Smartphone,
  FolderSyncIcon as Sync,
} from "lucide-react"

export default function OfflinePage() {
  const [isOnline, setIsOnline] = useState(true)
  const [syncProgress, setSyncProgress] = useState(0)
  const [isSyncing, setIsSyncing] = useState(false)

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

  const offlineData = [
    {
      tipo: "Pontos",
      quantidade: 3,
      ultimaModificacao: "2024-01-15 14:30",
      status: "pendente",
      tamanho: "2.1 KB",
    },
    {
      tipo: "Chamados",
      quantidade: 1,
      ultimaModificacao: "2024-01-15 13:45",
      status: "pendente",
      tamanho: "5.7 KB",
    },
    {
      tipo: "Assinaturas",
      quantidade: 2,
      ultimaModificacao: "2024-01-15 12:15",
      status: "pendente",
      tamanho: "45.2 KB",
    },
    {
      tipo: "Fotos",
      quantidade: 8,
      ultimaModificacao: "2024-01-15 11:30",
      status: "pendente",
      tamanho: "2.3 MB",
    },
  ]

  const syncData = async () => {
    setIsSyncing(true)
    setSyncProgress(0)

    // Simular sincronização
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      setSyncProgress(i)
    }

    setIsSyncing(false)
    alert("Dados sincronizados com sucesso!")
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <WifiOff className="h-12 w-12 text-gray-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Modo Offline</h1>
          <p className="text-gray-600 mt-2">
            Você está trabalhando offline. Seus dados serão sincronizados quando a conexão for restaurada.
          </p>
        </div>

        {/* Status da Conexão */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-center gap-4">
              {isOnline ? (
                <div className="flex items-center gap-2 text-green-600">
                  <Wifi className="h-6 w-6" />
                  <span className="font-medium">Conectado</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-600">
                  <WifiOff className="h-6 w-6" />
                  <span className="font-medium">Desconectado</span>
                </div>
              )}

              {isOnline && (
                <Button onClick={syncData} disabled={isSyncing}>
                  <Sync className="h-4 w-4 mr-2" />
                  {isSyncing ? "Sincronizando..." : "Sincronizar Agora"}
                </Button>
              )}
            </div>

            {isSyncing && (
              <div className="mt-4">
                <Progress value={syncProgress} className="w-full" />
                <p className="text-sm text-center text-gray-600 mt-2">Sincronizando dados... {syncProgress}%</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dados Offline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Dados Armazenados Offline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {offlineData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Database className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{item.tipo}</h4>
                      <p className="text-sm text-gray-600">
                        {item.quantidade} item(s) • {item.tamanho}
                      </p>
                      <p className="text-xs text-gray-500">Última modificação: {item.ultimaModificacao}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-yellow-100 text-yellow-800">{item.status}</Badge>
                    <Clock className="h-4 w-4 text-yellow-600" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Funcionalidades Disponíveis Offline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5" />
              Funcionalidades Disponíveis Offline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <h4 className="font-medium text-green-900">Registro de Ponto</h4>
                  <p className="text-sm text-green-700">Com geolocalização</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <h4 className="font-medium text-green-900">Abertura de Chamados</h4>
                  <p className="text-sm text-green-700">Com anexos de fotos</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <h4 className="font-medium text-green-900">Assinatura Digital</h4>
                  <p className="text-sm text-green-700">Documentos locais</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <h4 className="font-medium text-green-900">Captura de Fotos</h4>
                  <p className="text-sm text-green-700">Armazenamento local</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div>
                  <h4 className="font-medium text-yellow-900">Relatórios</h4>
                  <p className="text-sm text-yellow-700">Somente leitura</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div>
                  <h4 className="font-medium text-yellow-900">Analytics</h4>
                  <p className="text-sm text-yellow-700">Dados em cache</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Instruções */}
        <Card>
          <CardHeader>
            <CardTitle>Como Funciona o Modo Offline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-blue-600">1</span>
                </div>
                <div>
                  <h4 className="font-medium">Trabalhe Normalmente</h4>
                  <p className="text-sm text-gray-600">
                    Continue usando as funcionalidades disponíveis mesmo sem internet.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-blue-600">2</span>
                </div>
                <div>
                  <h4 className="font-medium">Dados Armazenados Localmente</h4>
                  <p className="text-sm text-gray-600">
                    Todas as informações ficam salvas no seu dispositivo com segurança.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-blue-600">3</span>
                </div>
                <div>
                  <h4 className="font-medium">Sincronização Automática</h4>
                  <p className="text-sm text-gray-600">
                    Quando a conexão voltar, todos os dados serão enviados automaticamente.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

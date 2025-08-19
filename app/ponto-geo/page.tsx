"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboard-layout"
import { MapPin, Clock, CheckCircle, AlertCircle, Navigation, Smartphone, Shield, Zap } from "lucide-react"

export default function PontoGeoPage() {
  const [location, setLocation] = useState(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [pontoStatus, setPontoStatus] = useState("entrada") // entrada, saida
  const [registros, setRegistros] = useState([
    {
      id: 1,
      tipo: "entrada",
      horario: "08:00:00",
      data: "2024-01-29",
      localizacao: { lat: -23.5505, lng: -46.6333, endereco: "Av. Paulista, 1000 - São Paulo, SP" },
      precisao: 5,
      status: "aprovado",
    },
    {
      id: 2,
      tipo: "saida",
      horario: "17:30:00",
      data: "2024-01-28",
      localizacao: { lat: -23.5505, lng: -46.6333, endereco: "Av. Paulista, 1000 - São Paulo, SP" },
      precisao: 3,
      status: "aprovado",
    },
  ])

  const captureLocation = () => {
    setIsCapturing(true)

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toISOString(),
          }
          setLocation(newLocation)
          setIsCapturing(false)
        },
        (error) => {
          console.error("Erro ao capturar localização:", error)
          setIsCapturing(false)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        },
      )
    }
  }

  const registrarPonto = () => {
    if (!location) {
      alert("Capture sua localização primeiro")
      return
    }

    const novoRegistro = {
      id: Date.now(),
      tipo: pontoStatus,
      horario: new Date().toLocaleTimeString("pt-BR"),
      data: new Date().toISOString().split("T")[0],
      localizacao: {
        lat: location.latitude,
        lng: location.longitude,
        endereco: "Av. Paulista, 1000 - São Paulo, SP", // Seria obtido via reverse geocoding
      },
      precisao: Math.round(location.accuracy),
      status: "pendente",
    }

    setRegistros((prev) => [novoRegistro, ...prev])
    setPontoStatus(pontoStatus === "entrada" ? "saida" : "entrada")
    setLocation(null)
    alert(`Ponto de ${novoRegistro.tipo} registrado com sucesso!`)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "aprovado":
        return "bg-green-100 text-green-800"
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "rejeitado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "aprovado":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pendente":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "rejeitado":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Ponto Geolocalizado</h1>
            <p className="text-muted-foreground">
              Registre seu ponto com localização GPS para maior segurança e precisão
            </p>
          </div>
          <Badge className="bg-green-100 text-green-800 w-fit">
            <Navigation className="h-4 w-4 mr-2" />
            GPS Ativo
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Registro de Ponto */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" />
                Registrar Ponto
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Status Atual */}
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <Clock className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-blue-900">
                  {new Date().toLocaleTimeString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </h3>
                <p className="text-blue-700">
                  {new Date().toLocaleDateString("pt-BR", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <Badge className="mt-2 bg-blue-100 text-blue-800">
                  Próximo: {pontoStatus === "entrada" ? "Entrada" : "Saída"}
                </Badge>
              </div>

              {/* Captura de Localização */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Localização GPS</span>
                  <Button onClick={captureLocation} disabled={isCapturing} variant="outline" size="sm">
                    <MapPin className="h-4 w-4 mr-2" />
                    {isCapturing ? "Capturando..." : "Capturar"}
                  </Button>
                </div>

                {location && (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-800">Localização Capturada</span>
                    </div>
                    <div className="text-xs text-green-700 space-y-1">
                      <p>Latitude: {location.latitude.toFixed(6)}</p>
                      <p>Longitude: {location.longitude.toFixed(6)}</p>
                      <p>Precisão: {Math.round(location.accuracy)}m</p>
                      <p>Endereço: Av. Paulista, 1000 - São Paulo, SP</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Botão de Registro */}
              <Button onClick={registrarPonto} disabled={!location} className="w-full h-12 text-lg">
                <Zap className="h-5 w-5 mr-2" />
                Registrar {pontoStatus === "entrada" ? "Entrada" : "Saída"}
              </Button>

              {/* Informações de Segurança */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-4 w-4 text-gray-600" />
                  <span className="text-sm font-medium">Segurança e Privacidade</span>
                </div>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Localização criptografada e segura</li>
                  <li>• Dados usados apenas para controle de ponto</li>
                  <li>• Precisão mínima de 10 metros</li>
                  <li>• Conformidade com LGPD</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Histórico de Registros */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Últimos Registros
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {registros.map((registro) => (
                  <div key={registro.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Badge variant={registro.tipo === "entrada" ? "default" : "secondary"}>{registro.tipo}</Badge>
                        <span className="font-medium">{registro.horario}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(registro.status)}
                        <Badge className={getStatusColor(registro.status)}>{registro.status}</Badge>
                      </div>
                    </div>

                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>📅 {new Date(registro.data).toLocaleDateString("pt-BR")}</p>
                      <p>📍 {registro.localizacao.endereco}</p>
                      <p>🎯 Precisão: {registro.precisao}m</p>
                      <p>
                        📱 Coordenadas: {registro.localizacao.lat.toFixed(4)}, {registro.localizacao.lng.toFixed(4)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">98.5%</div>
              <p className="text-sm text-muted-foreground">Precisão GPS</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">156</div>
              <p className="text-sm text-muted-foreground">Registros este mês</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">2.3s</div>
              <p className="text-sm text-muted-foreground">Tempo médio</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">100%</div>
              <p className="text-sm text-muted-foreground">Aprovação</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

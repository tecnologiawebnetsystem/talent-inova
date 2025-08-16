"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { Clock, MapPin, Wifi, CheckCircle } from "lucide-react"

type PontoTipo = "entrada" | "saida" | "pausa" | "retorno"

interface RegistroPonto {
  id: string
  tipo: PontoTipo
  horario: Date
  localizacao?: string
  ip?: string
}

export function PontoRegistro() {
  const { user } = useAuth()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [ultimoRegistro, setUltimoRegistro] = useState<RegistroPonto | null>(null)
  const [isRegistering, setIsRegistering] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const registrarPonto = async (tipo: PontoTipo) => {
    setIsRegistering(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const novoRegistro: RegistroPonto = {
      id: Date.now().toString(),
      tipo,
      horario: new Date(),
      localizacao: "Escritório Central",
      ip: "192.168.1.100",
    }

    setUltimoRegistro(novoRegistro)
    setIsRegistering(false)
  }

  const getProximoTipo = (): PontoTipo => {
    if (!ultimoRegistro) return "entrada"

    switch (ultimoRegistro.tipo) {
      case "entrada":
        return "pausa"
      case "pausa":
        return "retorno"
      case "retorno":
        return "saida"
      case "saida":
        return "entrada"
      default:
        return "entrada"
    }
  }

  const getTipoLabel = (tipo: PontoTipo) => {
    const labels = {
      entrada: "Entrada",
      saida: "Saída",
      pausa: "Pausa",
      retorno: "Retorno",
    }
    return labels[tipo]
  }

  const getTipoColor = (tipo: PontoTipo) => {
    const colors = {
      entrada: "bg-green-500",
      saida: "bg-red-500",
      pausa: "bg-orange-500",
      retorno: "bg-blue-500",
    }
    return colors[tipo]
  }

  const proximoTipo = getProximoTipo()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Registro de Ponto
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Time Display */}
        <div className="text-center">
          <div className="text-3xl font-bold text-foreground">{currentTime.toLocaleTimeString("pt-BR")}</div>
          <div className="text-sm text-muted-foreground">
            {currentTime.toLocaleDateString("pt-BR", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>

        {/* User Info */}
        <div className="text-center p-3 bg-muted rounded-lg">
          <div className="font-medium">{user?.name}</div>
          <div className="text-sm text-muted-foreground">{user?.email}</div>
        </div>

        {/* Register Button */}
        <Button
          onClick={() => registrarPonto(proximoTipo)}
          disabled={isRegistering}
          className={`w-full h-16 text-lg ${getTipoColor(proximoTipo)} hover:opacity-90`}
        >
          {isRegistering ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Registrando...
            </div>
          ) : (
            <>
              <Clock className="mr-2 h-5 w-5" />
              Registrar {getTipoLabel(proximoTipo)}
            </>
          )}
        </Button>

        {/* Last Register */}
        {ultimoRegistro && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">Último registro</span>
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Tipo:</span>
                <Badge className={getTipoColor(ultimoRegistro.tipo)}>{getTipoLabel(ultimoRegistro.tipo)}</Badge>
              </div>
              <div className="flex justify-between">
                <span>Horário:</span>
                <span className="font-medium">{ultimoRegistro.horario.toLocaleTimeString("pt-BR")}</span>
              </div>
              <div className="flex justify-between">
                <span>Local:</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {ultimoRegistro.localizacao}
                </span>
              </div>
              <div className="flex justify-between">
                <span>IP:</span>
                <span className="flex items-center gap-1">
                  <Wifi className="h-3 w-3" />
                  {ultimoRegistro.ip}
                </span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

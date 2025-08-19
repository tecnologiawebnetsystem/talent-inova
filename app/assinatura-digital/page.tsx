"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  FileSignature,
  Download,
  Upload,
  Trash2,
  Eye,
  Check,
  X,
  MapPin,
  Clock,
  User,
  Shield,
  Smartphone,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function AssinaturaDigitalPage() {
  const canvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [signatureData, setSignatureData] = useState("")
  const [documentos, setDocumentos] = useState([])
  const [selectedDocument, setSelectedDocument] = useState("")
  const [signerName, setSignerName] = useState("")
  const [signerCPF, setSignerCPF] = useState("")
  const [location, setLocation] = useState(null)
  const [isCapturingLocation, setIsCapturingLocation] = useState(false)

  const documentosDisponiveis = [
    {
      id: "1",
      nome: "Contrato de Prestação de Serviços #2024-001",
      tipo: "Contrato",
      status: "pendente",
      cliente: "Empresa ABC Ltda",
      valor: "R$ 15.000,00",
      dataVencimento: "2024-02-15",
    },
    {
      id: "2",
      nome: "Termo de Aceite - Projeto Sistema ERP",
      tipo: "Termo",
      status: "pendente",
      cliente: "Tech Solutions Inc",
      valor: "R$ 45.000,00",
      dataVencimento: "2024-02-20",
    },
    {
      id: "3",
      nome: "Aditivo Contratual #2024-003",
      tipo: "Aditivo",
      status: "assinado",
      cliente: "Inovação Digital SA",
      valor: "R$ 8.500,00",
      dataVencimento: "2024-01-30",
      dataAssinatura: "2024-01-28 14:30",
      assinante: "João Silva Santos",
    },
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext("2d")
      ctx.strokeStyle = "#000000"
      ctx.lineWidth = 2
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
    }
  }, [])

  const startDrawing = (e) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext("2d")

    const x = (e.clientX || e.touches[0].clientX) - rect.left
    const y = (e.clientY || e.touches[0].clientY) - rect.top

    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext("2d")

    const x = (e.clientX || e.touches[0].clientX) - rect.left
    const y = (e.clientY || e.touches[0].clientY) - rect.top

    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false)
      const canvas = canvasRef.current
      setSignatureData(canvas.toDataURL())
    }
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setSignatureData("")
  }

  const captureLocation = () => {
    setIsCapturingLocation(true)

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toISOString(),
          })
          setIsCapturingLocation(false)
        },
        (error) => {
          console.error("Erro ao capturar localização:", error)
          setIsCapturingLocation(false)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        },
      )
    }
  }

  const assinarDocumento = async () => {
    if (!signatureData || !signerName || !signerCPF || !selectedDocument) {
      alert("Preencha todos os campos obrigatórios")
      return
    }

    const assinaturaCompleta = {
      documento: selectedDocument,
      assinante: {
        nome: signerName,
        cpf: signerCPF,
      },
      assinatura: signatureData,
      localizacao: location,
      timestamp: new Date().toISOString(),
      dispositivo: {
        userAgent: navigator.userAgent,
        plataforma: navigator.platform,
        idioma: navigator.language,
      },
      ip: "192.168.1.100", // Seria capturado pelo backend
    }

    try {
      // Simular envio para API
      console.log("Enviando assinatura:", assinaturaCompleta)

      // Atualizar status do documento
      setDocumentos((prev) =>
        prev.map((doc) =>
          doc.id === selectedDocument
            ? { ...doc, status: "assinado", dataAssinatura: new Date().toISOString(), assinante: signerName }
            : doc,
        ),
      )

      // Limpar formulário
      clearSignature()
      setSignerName("")
      setSignerCPF("")
      setSelectedDocument("")
      setLocation(null)

      alert("Documento assinado com sucesso!")
    } catch (error) {
      console.error("Erro ao assinar documento:", error)
      alert("Erro ao assinar documento. Tente novamente.")
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "assinado":
        return "bg-green-100 text-green-800"
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "vencido":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "assinado":
        return <Check className="h-4 w-4 text-green-600" />
      case "pendente":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "vencido":
        return <X className="h-4 w-4 text-red-600" />
      default:
        return <FileSignature className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Assinatura Digital Mobile</h1>
            <p className="text-muted-foreground">
              Assine documentos digitalmente com o dedo na tela, geolocalização e certificação completa
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Enviar Documento
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Relatório
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Painel de Assinatura */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" />
                Painel de Assinatura
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Seleção de Documento */}
              <div>
                <label className="text-sm font-medium">Documento para Assinatura</label>
                <Select value={selectedDocument} onValueChange={setSelectedDocument}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Selecione um documento" />
                  </SelectTrigger>
                  <SelectContent>
                    {documentosDisponiveis
                      .filter((doc) => doc.status === "pendente")
                      .map((doc) => (
                        <SelectItem key={doc.id} value={doc.id}>
                          {doc.nome}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Dados do Assinante */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Nome Completo</label>
                  <Input
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                    placeholder="Digite seu nome completo"
                    className="mt-2"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">CPF</label>
                  <Input
                    value={signerCPF}
                    onChange={(e) => setSignerCPF(e.target.value)}
                    placeholder="000.000.000-00"
                    className="mt-2"
                  />
                </div>
              </div>

              {/* Canvas de Assinatura */}
              <div>
                <label className="text-sm font-medium">Assinatura Digital</label>
                <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-4">
                  <canvas
                    ref={canvasRef}
                    width={400}
                    height={200}
                    className="w-full h-48 border border-gray-200 rounded cursor-crosshair touch-none"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                  />
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    Assine com o dedo ou mouse na área acima
                  </p>
                </div>
                <div className="flex gap-2 mt-2">
                  <Button size="sm" variant="outline" onClick={clearSignature}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Limpar
                  </Button>
                </div>
              </div>

              {/* Geolocalização */}
              <div>
                <label className="text-sm font-medium">Localização (Opcional)</label>
                <div className="flex gap-2 mt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={captureLocation}
                    disabled={isCapturingLocation}
                    className="bg-transparent"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    {isCapturingLocation ? "Capturando..." : "Capturar Localização"}
                  </Button>
                  {location && <Badge className="bg-green-100 text-green-800">Localização capturada</Badge>}
                </div>
                {location && (
                  <div className="text-xs text-muted-foreground mt-2">
                    Lat: {location.latitude.toFixed(6)}, Lng: {location.longitude.toFixed(6)}
                    <br />
                    Precisão: {location.accuracy}m
                  </div>
                )}
              </div>

              {/* Botão de Assinatura */}
              <Button
                onClick={assinarDocumento}
                className="w-full"
                disabled={!signatureData || !signerName || !signerCPF || !selectedDocument}
              >
                <FileSignature className="h-4 w-4 mr-2" />
                Assinar Documento Digitalmente
              </Button>
            </CardContent>
          </Card>

          {/* Lista de Documentos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileSignature className="h-5 w-5" />
                Documentos para Assinatura
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documentosDisponiveis.map((doc) => (
                  <div key={doc.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{doc.nome}</h4>
                        <p className="text-sm text-muted-foreground">{doc.cliente}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(doc.status)}
                        <Badge className={getStatusColor(doc.status)}>{doc.status}</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-muted-foreground">Tipo:</span>
                        <p className="font-medium">{doc.tipo}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Valor:</span>
                        <p className="font-medium">{doc.valor}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Vencimento:</span>
                        <p className="font-medium">{new Date(doc.dataVencimento).toLocaleDateString("pt-BR")}</p>
                      </div>
                      {doc.dataAssinatura && (
                        <div>
                          <span className="text-muted-foreground">Assinado em:</span>
                          <p className="font-medium">{new Date(doc.dataAssinatura).toLocaleDateString("pt-BR")}</p>
                        </div>
                      )}
                    </div>

                    {doc.assinante && (
                      <div className="flex items-center gap-2 text-sm text-green-600 mb-3">
                        <User className="h-4 w-4" />
                        <span>Assinado por: {doc.assinante}</span>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        Visualizar
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      {doc.status === "pendente" && (
                        <Button
                          size="sm"
                          onClick={() => setSelectedDocument(doc.id)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <FileSignature className="h-4 w-4 mr-2" />
                          Assinar
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certificação e Segurança */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Certificação e Segurança
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Certificação ICP-Brasil</h3>
                <p className="text-sm text-muted-foreground">
                  Assinaturas com validade jurídica conforme MP 2.200-2/2001
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Geolocalização</h3>
                <p className="text-sm text-muted-foreground">
                  Registro preciso do local da assinatura para maior segurança
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Timestamp Seguro</h3>
                <p className="text-sm text-muted-foreground">
                  Carimbo de tempo criptográfico para comprovar data e hora
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

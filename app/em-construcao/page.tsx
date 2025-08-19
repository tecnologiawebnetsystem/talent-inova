"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Construction, Home, ArrowLeft, Clock, Zap, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function EmConstrucaoPage() {
  const router = useRouter()

  const proximasFuncionalidades = [
    {
      nome: "Portal do Fornecedor",
      status: "Em Desenvolvimento",
      previsao: "Março 2024",
      progresso: 75,
    },
    {
      nome: "App Mobile Nativo",
      status: "Planejamento",
      previsao: "Abril 2024",
      progresso: 25,
    },
    {
      nome: "IA Conversacional",
      status: "Em Desenvolvimento",
      previsao: "Março 2024",
      progresso: 60,
    },
    {
      nome: "Relatórios Avançados",
      status: "Em Desenvolvimento",
      previsao: "Fevereiro 2024",
      progresso: 90,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Em Desenvolvimento":
        return "bg-blue-100 text-blue-800"
      case "Planejamento":
        return "bg-yellow-100 text-yellow-800"
      case "Concluído":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
            <Construction className="h-10 w-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Página em Construção</h1>
            <p className="text-slate-600 mt-2">
              Esta funcionalidade está sendo desenvolvida com todo cuidado para oferecer a melhor experiência.
            </p>
          </div>
        </div>

        {/* Status Card */}
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-600" />
                Status do Desenvolvimento
              </CardTitle>
              <CardDescription>Acompanhe o progresso das próximas funcionalidades do InovaERP</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {proximasFuncionalidades.map((funcionalidade, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-slate-800">{funcionalidade.nome}</h3>
                        <Badge className={getStatusColor(funcionalidade.status)}>{funcionalidade.status}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>Previsão: {funcionalidade.previsao}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-4 w-4" />
                          <span>{funcionalidade.progresso}% concluído</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="max-w-md mx-auto">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-blue-800">
                    <strong>Quer ser notificado?</strong>
                    <br />
                    Entre em contato através do sistema de chamados para receber atualizações sobre esta funcionalidade.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button onClick={() => router.back()} variant="outline" className="flex-1">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Voltar
                  </Button>
                  <Button onClick={() => router.push("/dashboard")} className="flex-1 bg-blue-600 hover:bg-blue-700">
                    <Home className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

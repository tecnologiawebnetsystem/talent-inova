import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Smartphone,
  CreditCard,
  Mail,
  Users,
  BarChart3,
  Zap,
  CheckCircle,
  AlertTriangle,
  Settings,
  ExternalLink,
  TrendingUp,
} from "lucide-react"

const integracoesAtivas = [
  { nome: "WhatsApp Business", status: "online", icon: Smartphone, cor: "text-emerald-600" },
  { nome: "Stripe Payments", status: "online", icon: CreditCard, cor: "text-blue-600" },
  { nome: "Google Workspace", status: "sincronizando", icon: Mail, cor: "text-amber-600" },
  { nome: "Salesforce CRM", status: "erro", icon: Users, cor: "text-red-600" },
]

const estatisticas = [
  { label: "Integrações Ativas", valor: "23", icon: CheckCircle },
  { label: "Sincronizações Hoje", valor: "1.2k", icon: TrendingUp },
  { label: "Problemas", valor: "1", icon: AlertTriangle },
]

export function IntegrationsWidget() {
  return (
    <Card className="border-0 shadow-sm bg-white/80 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Zap className="h-5 w-5 text-emerald-600" />
            Integrações
          </CardTitle>
          <Button size="sm" variant="outline" className="gap-2 bg-transparent">
            <Settings className="h-4 w-4" />
            Gerenciar
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Estatísticas Rápidas */}
        <div className="grid grid-cols-3 gap-4">
          {estatisticas.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-2">
                <stat.icon className="h-4 w-4 text-slate-600" />
              </div>
              <p className="text-lg font-bold text-slate-900">{stat.valor}</p>
              <p className="text-xs text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Integrações Ativas */}
        <div className="space-y-3">
          <h4 className="font-medium text-slate-900">Status das Integrações</h4>
          <div className="space-y-2">
            {integracoesAtivas.map((integracao, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-md bg-white ${integracao.cor}`}>
                    <integracao.icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">{integracao.nome}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    className={`text-xs ${
                      integracao.status === "online"
                        ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                        : integracao.status === "sincronizando"
                          ? "bg-amber-100 text-amber-800 border-amber-200"
                          : "bg-red-100 text-red-800 border-red-200"
                    }`}
                  >
                    {integracao.status === "online"
                      ? "Online"
                      : integracao.status === "sincronizando"
                        ? "Sync"
                        : "Erro"}
                  </Badge>
                  {integracao.status === "online" && (
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ações Rápidas */}
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <ExternalLink className="h-4 w-4" />
            Marketplace
          </Button>
          <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent">
            <BarChart3 className="h-4 w-4" />
            Logs
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

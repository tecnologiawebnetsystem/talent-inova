"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Smartphone, CreditCard, Mail, Users, Zap, Settings } from "lucide-react"
import { useRouter } from "next/navigation"

const integracoesAtivas = [
  { nome: "WhatsApp Business", status: "online", icon: Smartphone, cor: "text-emerald-600" },
  { nome: "Stripe Payments", status: "online", icon: CreditCard, cor: "text-blue-600" },
  { nome: "Google Workspace", status: "sincronizando", icon: Mail, cor: "text-amber-600" },
  { nome: "Salesforce CRM", status: "erro", icon: Users, cor: "text-red-600" },
]

export function IntegrationsWidget() {
  const router = useRouter()

  const handleGerenciar = () => {
    router.push("/integracoes")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Integrações
          </span>
          <Button size="sm" variant="outline" onClick={handleGerenciar}>
            <Settings className="h-4 w-4 mr-2" />
            Gerenciar
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {integracoesAtivas.map((integracao, index) => {
            const IconComponent = integracao.icon
            return (
              <div key={index} className="flex items-center gap-4">
                <IconComponent className={`h-9 w-9 ${integracao.cor}`} />
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">{integracao.nome}</p>
                  <p className="text-xs text-muted-foreground">
                    {integracao.status === "online"
                      ? "Conectado e funcionando"
                      : integracao.status === "sincronizando"
                        ? "Sincronizando dados"
                        : "Erro de conexão"}
                  </p>
                </div>
                <Badge
                  variant={
                    integracao.status === "online"
                      ? "default"
                      : integracao.status === "sincronizando"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {integracao.status === "online" ? "Online" : integracao.status === "sincronizando" ? "Sync" : "Erro"}
                </Badge>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

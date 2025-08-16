import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, FileText, Users, Clock, DollarSign } from "lucide-react"

const actions = [
  {
    title: "Novo Cliente",
    description: "Cadastrar novo cliente",
    icon: Users,
    color: "bg-blue-500",
  },
  {
    title: "Novo Contrato",
    description: "Criar contrato de serviço",
    icon: FileText,
    color: "bg-green-500",
  },
  {
    title: "Registrar Ponto",
    description: "Bater ponto eletrônico",
    icon: Clock,
    color: "bg-orange-500",
  },
  {
    title: "Nova Cobrança",
    description: "Gerar cobrança",
    icon: DollarSign,
    color: "bg-purple-500",
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Ações Rápidas
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => (
          <Button key={action.title} variant="outline" className="w-full justify-start h-auto p-4 bg-transparent">
            <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center mr-3`}>
              <action.icon className="h-5 w-5 text-white" />
            </div>
            <div className="text-left">
              <div className="font-medium">{action.title}</div>
              <div className="text-xs text-muted-foreground">{action.description}</div>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}

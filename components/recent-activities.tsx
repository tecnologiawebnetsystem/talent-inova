import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const activities = [
  {
    id: 1,
    user: "Maria Silva",
    action: "registrou ponto de entrada",
    time: "08:00",
    avatar: "MS",
    type: "ponto",
  },
  {
    id: 2,
    user: "João Santos",
    action: "criou novo contrato",
    time: "09:15",
    avatar: "JS",
    type: "contrato",
  },
  {
    id: 3,
    user: "Ana Costa",
    action: "atualizou dados do cliente",
    time: "10:30",
    avatar: "AC",
    type: "cliente",
  },
  {
    id: 4,
    user: "Pedro Lima",
    action: "gerou relatório financeiro",
    time: "11:45",
    avatar: "PL",
    type: "relatorio",
  },
  {
    id: 5,
    user: "Carla Mendes",
    action: "registrou ponto de saída",
    time: "18:00",
    avatar: "CM",
    type: "ponto",
  },
]

const getTypeBadge = (type: string) => {
  const badges = {
    ponto: { label: "Ponto", variant: "secondary" as const },
    contrato: { label: "Contrato", variant: "default" as const },
    cliente: { label: "Cliente", variant: "outline" as const },
    relatorio: { label: "Relatório", variant: "secondary" as const },
  }
  return badges[type as keyof typeof badges] || badges.ponto
}

export function RecentActivities() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividades Recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-center gap-4">
              <Avatar className="h-9 w-9">
                <AvatarImage src={`/generic-placeholder-icon.png?height=36&width=36`} alt={activity.user} />
                <AvatarFallback>{activity.avatar}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {activity.user} {activity.action}
                </p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
              <Badge variant={getTypeBadge(activity.type).variant}>{getTypeBadge(activity.type).label}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

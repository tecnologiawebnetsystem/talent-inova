import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Users, DollarSign, FileText, Clock } from "lucide-react"

const stats = [
  {
    title: "Receita Mensal",
    value: "R$ 245.680",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Clientes Ativos",
    value: "1.247",
    change: "+8.2%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Contratos",
    value: "89",
    change: "-2.1%",
    trend: "down",
    icon: FileText,
  },
  {
    title: "Funcionários",
    value: "156",
    change: "+5.4%",
    trend: "up",
    icon: Clock,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {stat.trend === "up" ? (
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              )}
              <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>{stat.change}</span>
              <span className="ml-1">vs mês anterior</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

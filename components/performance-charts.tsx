"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

const revenueData = [
  { month: "Jan", revenue: 45000, contracts: 12 },
  { month: "Fev", revenue: 52000, contracts: 15 },
  { month: "Mar", revenue: 48000, contracts: 13 },
  { month: "Abr", revenue: 61000, contracts: 18 },
  { month: "Mai", revenue: 55000, contracts: 16 },
  { month: "Jun", revenue: 67000, contracts: 20 },
]

const employeeData = [
  { month: "Jan", present: 142, absent: 8 },
  { month: "Fev", present: 145, absent: 5 },
  { month: "Mar", present: 148, absent: 7 },
  { month: "Abr", present: 151, absent: 4 },
  { month: "Mai", present: 153, absent: 6 },
  { month: "Jun", present: 156, absent: 3 },
]

export function PerformanceCharts() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Receita e Contratos</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Presença de Funcionários</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={employeeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="present" stroke="hsl(var(--primary))" strokeWidth={2} />
              <Line type="monotone" dataKey="absent" stroke="hsl(var(--destructive))" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}

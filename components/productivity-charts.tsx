"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"

interface ProductivityChartsProps {
  title: string
  data: any[]
  type: "weekly" | "activity" | "trend"
}

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#f97316", "#1e3a5f"]

export function ProductivityCharts({ title, data, type }: ProductivityChartsProps) {
  const renderWeeklyChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip formatter={(value, name) => [`${value}h`, name === "productive" ? "Produtivo" : "Total"]} />
        <Bar dataKey="total" fill="#e5e7eb" name="total" />
        <Bar dataKey="productive" fill="#3b82f6" name="productive" />
      </BarChart>
    </ResponsiveContainer>
  )

  const renderActivityChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ activity, percentage }) => `${activity}: ${percentage}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="hours"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [`${value}h`, "Horas"]} />
      </PieChart>
    </ResponsiveContainer>
  )

  const renderTrendChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="productivity" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6" }} />
      </LineChart>
    </ResponsiveContainer>
  )

  const renderChart = () => {
    switch (type) {
      case "weekly":
        return renderWeeklyChart()
      case "activity":
        return renderActivityChart()
      case "trend":
        return renderTrendChart()
      default:
        return renderWeeklyChart()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>{renderChart()}</CardContent>
    </Card>
  )
}

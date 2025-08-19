"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"

interface TimeSlot {
  time: string
  available: boolean
  price?: number
}

interface TimeSlotPickerProps {
  date: Date
  slots: TimeSlot[]
  selectedSlot?: string
  onSlotSelect: (slot: string) => void
  duration?: string
}

export function TimeSlotPicker({ date, slots, selectedSlot, onSlotSelect, duration = "1h" }: TimeSlotPickerProps) {
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null)

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Horários Disponíveis
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {formatDate(date)} • Duração: {duration}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
          {slots.map((slot) => (
            <Button
              key={slot.time}
              variant={selectedSlot === slot.time ? "default" : "outline"}
              size="sm"
              disabled={!slot.available}
              onClick={() => slot.available && onSlotSelect(slot.time)}
              onMouseEnter={() => setHoveredSlot(slot.time)}
              onMouseLeave={() => setHoveredSlot(null)}
              className={`relative h-12 flex flex-col justify-center ${
                !slot.available ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <span className="text-sm font-medium">{slot.time}</span>
              {slot.price && <span className="text-xs text-muted-foreground">R$ {slot.price}</span>}
              {!slot.available && (
                <Badge variant="secondary" className="absolute -top-1 -right-1 text-xs px-1 py-0">
                  Ocupado
                </Badge>
              )}
            </Button>
          ))}
        </div>

        {slots.filter((s) => s.available).length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Nenhum horário disponível para esta data</p>
            <p className="text-sm text-muted-foreground mt-1">Tente selecionar outra data</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Video, User } from "lucide-react"

interface BookingEvent {
  id: string
  title: string
  date: Date
  time: string
  duration: string
  type: "online" | "presencial"
  status: "confirmado" | "pendente" | "cancelado"
  professional: string
}

interface BookingCalendarProps {
  events?: BookingEvent[]
  onDateSelect?: (date: Date | undefined) => void
  onEventClick?: (event: BookingEvent) => void
}

export function BookingCalendar({ events = [], onDateSelect, onEventClick }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date)
    onDateSelect?.(date)
  }

  const getEventsForDate = (date: Date) => {
    return events.filter((event) => event.date.toDateString() === date.toDateString())
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmado":
        return "bg-green-100 text-green-800"
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "cancelado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : []

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calendar */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Calendário</CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            className="rounded-md border w-full"
            modifiers={{
              hasEvents: (date) => getEventsForDate(date).length > 0,
            }}
            modifiersStyles={{
              hasEvents: {
                backgroundColor: "rgb(59 130 246 / 0.1)",
                color: "rgb(59 130 246)",
                fontWeight: "bold",
              },
            }}
          />
        </CardContent>
      </Card>

      {/* Day Events */}
      <Card>
        <CardHeader>
          <CardTitle>
            Eventos do Dia
            {selectedDate && (
              <span className="text-sm font-normal text-muted-foreground block">
                {selectedDate.toLocaleDateString("pt-BR")}
              </span>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {selectedDateEvents.length > 0 ? (
              selectedDateEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => onEventClick?.(event)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{event.time}</span>
                    <Badge className={getStatusColor(event.status)} size="sm">
                      {event.status}
                    </Badge>
                  </div>
                  <h4 className="font-medium text-sm">{event.title}</h4>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <User className="h-3 w-3" />
                    <span>{event.professional}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    {event.type === "online" ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                    <span>{event.type === "online" ? "Online" : "Presencial"}</span>
                    <span>• {event.duration}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">Nenhum evento para este dia</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

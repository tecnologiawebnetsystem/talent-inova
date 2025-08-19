"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, ThumbsUp, Reply, MoreHorizontal } from "lucide-react"

interface Review {
  id: string
  customer: string
  customerRole?: string
  rating: number
  title: string
  comment: string
  date: string
  helpful: number
  verified?: boolean
  response?: {
    author: string
    message: string
    date: string
  }
}

interface ReviewWidgetProps {
  reviews: Review[]
  showTitle?: boolean
  maxReviews?: number
  compact?: boolean
}

export function ReviewWidget({ reviews, showTitle = true, maxReviews = 3, compact = false }: ReviewWidgetProps) {
  const [expandedReviews, setExpandedReviews] = useState<Set<string>>(new Set())

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
          />
        ))}
      </div>
    )
  }

  const toggleExpanded = (reviewId: string) => {
    const newExpanded = new Set(expandedReviews)
    if (newExpanded.has(reviewId)) {
      newExpanded.delete(reviewId)
    } else {
      newExpanded.add(reviewId)
    }
    setExpandedReviews(newExpanded)
  }

  const displayReviews = reviews.slice(0, maxReviews)

  if (compact) {
    return (
      <div className="space-y-3">
        {displayReviews.map((review) => (
          <div key={review.id} className="flex items-start gap-3 p-3 border rounded-lg">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="text-xs">
                {review.customer
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-medium text-sm truncate">{review.customer}</p>
                {renderStars(review.rating)}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">{review.comment}</p>
              <p className="text-xs text-muted-foreground mt-1">{new Date(review.date).toLocaleDateString("pt-BR")}</p>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <Card>
      {showTitle && (
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Avaliações dos Clientes</span>
            <Badge variant="outline">{reviews.length} avaliações</Badge>
          </CardTitle>
        </CardHeader>
      )}
      <CardContent className="space-y-4">
        {displayReviews.map((review) => {
          const isExpanded = expandedReviews.has(review.id)
          const shouldTruncate = review.comment.length > 150

          return (
            <div key={review.id} className="border-b pb-4 last:border-b-0">
              {/* Review Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {review.customer
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{review.customer}</p>
                      {review.verified && (
                        <Badge variant="outline" className="text-xs">
                          Verificado
                        </Badge>
                      )}
                    </div>
                    {review.customerRole && <p className="text-sm text-muted-foreground">{review.customerRole}</p>}
                    <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString("pt-BR")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {renderStars(review.rating)}
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-transparent">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Review Content */}
              <div className="mb-3">
                <h4 className="font-medium mb-2">{review.title}</h4>
                <p className="text-muted-foreground">
                  {shouldTruncate && !isExpanded ? `${review.comment.substring(0, 150)}...` : review.comment}
                  {shouldTruncate && (
                    <button
                      onClick={() => toggleExpanded(review.id)}
                      className="text-blue-600 hover:text-blue-800 ml-2 text-sm font-medium"
                    >
                      {isExpanded ? "Ver menos" : "Ver mais"}
                    </button>
                  )}
                </p>
              </div>

              {/* Professional Response */}
              {review.response && (
                <div className="bg-muted/50 rounded-lg p-3 mb-3 border-l-4 border-l-blue-500">
                  <div className="flex items-center gap-2 mb-2">
                    <Reply className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-sm">{review.response.author}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(review.response.date).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                  <p className="text-sm">{review.response.message}</p>
                </div>
              )}

              {/* Review Actions */}
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="gap-2 bg-transparent">
                  <ThumbsUp className="h-4 w-4" />
                  Útil ({review.helpful})
                </Button>
                {!review.response && (
                  <Button variant="ghost" size="sm" className="gap-2 bg-transparent">
                    <Reply className="h-4 w-4" />
                    Responder
                  </Button>
                )}
              </div>
            </div>
          )
        })}

        {reviews.length > maxReviews && (
          <div className="text-center pt-4">
            <Button variant="outline" className="bg-transparent">
              Ver todas as {reviews.length} avaliações
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

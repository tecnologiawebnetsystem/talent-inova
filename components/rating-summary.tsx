"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Star } from "lucide-react"

interface RatingSummaryProps {
  averageRating: number
  totalReviews: number
  ratingDistribution: {
    stars: number
    count: number
    percentage: number
  }[]
  compact?: boolean
}

export function RatingSummary({
  averageRating,
  totalReviews,
  ratingDistribution,
  compact = false,
}: RatingSummaryProps) {
  const renderStars = (rating: number, size = "h-4 w-4") => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${size} ${star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
          />
        ))}
      </div>
    )
  }

  if (compact) {
    return (
      <div className="flex items-center gap-4 p-4 border rounded-lg">
        <div className="text-center">
          <div className="text-2xl font-bold">{averageRating}</div>
          {renderStars(Math.round(averageRating))}
          <div className="text-sm text-muted-foreground mt-1">{totalReviews} avaliações</div>
        </div>
        <div className="flex-1 space-y-2">
          {ratingDistribution.slice(0, 3).map((rating) => (
            <div key={rating.stars} className="flex items-center gap-2">
              <span className="text-sm w-8">{rating.stars}★</span>
              <Progress value={rating.percentage} className="flex-1 h-2" />
              <span className="text-sm text-muted-foreground w-12">{rating.count}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumo das Avaliações</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-start gap-6">
          {/* Overall Rating */}
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{averageRating}</div>
            {renderStars(Math.round(averageRating), "h-5 w-5")}
            <div className="text-sm text-muted-foreground mt-2">Baseado em {totalReviews} avaliações</div>
          </div>

          {/* Rating Distribution */}
          <div className="flex-1 space-y-3">
            {ratingDistribution.map((rating) => (
              <div key={rating.stars} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm font-medium">{rating.stars}</span>
                  <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                </div>
                <div className="flex-1">
                  <Progress value={rating.percentage} className="h-2" />
                </div>
                <div className="text-sm text-muted-foreground w-16 text-right">{rating.count}</div>
                <div className="text-sm text-muted-foreground w-12 text-right">{rating.percentage}%</div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

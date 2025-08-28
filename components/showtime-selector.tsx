"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { theaters, showtimes } from "@/lib/mock-data"

interface ShowtimeSelectorProps {
  movieId: number
}

export function ShowtimeSelector({ movieId }: ShowtimeSelectorProps) {
  const [selectedDate, setSelectedDate] = useState(0)

  // Generate next 7 days
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)
    return date
  })

  const selectedDateString = dates[selectedDate].toISOString().split("T")[0]
  const movieShowtimes = showtimes.filter(
    (showtime) => showtime.movieId === movieId && showtime.date === selectedDateString,
  )

  console.log("[v0] Movie ID:", movieId)
  console.log("[v0] Selected date:", selectedDateString)
  console.log("[v0] Movie showtimes found:", movieShowtimes.length)

  const formatDate = (date: Date) => {
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) return "Hôm nay"
    if (date.toDateString() === tomorrow.toDateString()) return "Ngày mai"
    return date.toLocaleDateString("vi-VN", { weekday: "short", day: "numeric", month: "numeric" })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="h-6 w-6 text-primary" />
        <h2 className="text-xl sm:text-2xl font-bold text-foreground">LỊCH CHIẾU</h2>
      </div>

      {/* Date Selector */}
      <div className="w-full">
        <ScrollArea className="w-full">
          <div className="flex gap-2 pb-2 min-w-max px-1">
            {dates.map((date, index) => (
              <Button
                key={index}
                variant={selectedDate === index ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedDate(index)}
                className="whitespace-nowrap flex-shrink-0 min-w-[80px] bg-transparent"
              >
                <span className="text-xs sm:text-sm">{formatDate(date)}</span>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Theater Showtimes */}
      <div className="space-y-4">
        {theaters.map((theater) => {
          const theaterShowtimes = movieShowtimes.filter((showtime) => showtime.theaterId === theater.id)

          if (theaterShowtimes.length === 0) return null

          return (
            <Card key={theater.id}>
              <CardHeader className="pb-4">
                <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                    <Image
                      src={theater.logo || "/placeholder.svg"}
                      alt={theater.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <CardTitle className="text-base sm:text-lg leading-tight">{theater.name}</CardTitle>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-tight">{theater.location}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Regular Seats */}
                  <div>
                    <h4 className="font-medium text-sm mb-2">
                      Ghế thường - {theaterShowtimes[0]?.price.regular.toLocaleString("vi-VN")}đ
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {theaterShowtimes.map((showtime) => (
                        <Badge
                          key={`regular-${showtime.id}`}
                          variant="outline"
                          className="hover:bg-primary hover:text-primary-foreground cursor-pointer px-3 py-2 text-sm min-h-[44px] flex items-center justify-center bg-transparent"
                          asChild
                        >
                          <Link href={`/booking/${showtime.id}`}>{showtime.time}</Link>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* VIP Seats */}
                  <div>
                    <h4 className="font-medium text-sm mb-2">
                      Ghế VIP - {theaterShowtimes[0]?.price.vip.toLocaleString("vi-VN")}đ
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {theaterShowtimes.map((showtime) => (
                        <Badge
                          key={`vip-${showtime.id}`}
                          variant="secondary"
                          className="hover:bg-primary hover:text-primary-foreground cursor-pointer px-3 py-2 text-sm min-h-[44px] flex items-center justify-center"
                          asChild
                        >
                          <Link href={`/booking/${showtime.id}`}>{showtime.time}</Link>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}

        {movieShowtimes.length === 0 && (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">Không có suất chiếu nào cho ngày đã chọn</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

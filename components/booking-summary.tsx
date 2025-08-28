"use client"

import Link from "next/link"
import { ShoppingCart, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useBookingStore, useAuthStore } from "@/lib/store"
import { seatLayout } from "@/lib/mock-data"

interface BookingSummaryProps {
  regularPrice: number
  vipPrice: number
  movieTitle: string
  theaterName: string
  showtime: string
  showDate: string
}

export function BookingSummary({
  regularPrice,
  vipPrice,
  movieTitle,
  theaterName,
  showtime,
  showDate,
}: BookingSummaryProps) {
  const { selectedSeats, totalAmount } = useBookingStore()
  const { isAuthenticated } = useAuthStore()

  const getSeatDetails = () => {
    return selectedSeats.map((seatId) => {
      const rowIndex = seatId.charCodeAt(0) - 65 // A=0, B=1, etc.
      const isVip = seatLayout.vipRows.includes(rowIndex)
      return {
        seatId,
        isVip,
        price: isVip ? vipPrice : regularPrice,
      }
    })
  }

  const seatDetails = getSeatDetails()
  const regularSeats = seatDetails.filter((seat) => !seat.isVip)
  const vipSeats = seatDetails.filter((seat) => seat.isVip)

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <ShoppingCart className="h-5 w-5" />
          Thông tin đặt vé
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Movie Info */}
        <div className="space-y-2">
          <h4 className="font-medium text-foreground line-clamp-2">{movieTitle}</h4>
          <p className="text-sm text-muted-foreground">{theaterName}</p>
          <p className="text-sm text-muted-foreground">
            {showDate} - {showtime}
          </p>
        </div>

        <Separator />

        {/* Selected Seats */}
        {selectedSeats.length > 0 ? (
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Ghế đã chọn</h4>

            {/* Regular Seats */}
            {regularSeats.length > 0 && (
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Ghế thường ({regularSeats.length} ghế)</span>
                  <span className="font-medium">{(regularSeats.length * regularPrice).toLocaleString("vi-VN")}đ</span>
                </div>
                <p className="text-xs text-muted-foreground">{regularSeats.map((seat) => seat.seatId).join(", ")}</p>
              </div>
            )}

            {/* VIP Seats */}
            {vipSeats.length > 0 && (
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Ghế VIP ({vipSeats.length} ghế)</span>
                  <span className="font-medium">{(vipSeats.length * vipPrice).toLocaleString("vi-VN")}đ</span>
                </div>
                <p className="text-xs text-muted-foreground">{vipSeats.map((seat) => seat.seatId).join(", ")}</p>
              </div>
            )}

            <Separator />

            {/* Total */}
            <div className="flex justify-between items-center">
              <span className="font-semibold text-foreground">Tổng cộng</span>
              <span className="font-bold text-lg text-primary">{totalAmount.toLocaleString("vi-VN")}đ</span>
            </div>

            {/* Continue Button */}
            {isAuthenticated ? (
              <Button size="lg" className="w-full" asChild>
                <Link href="/payment" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Tiếp tục thanh toán
                </Link>
              </Button>
            ) : (
              <Button size="lg" className="w-full" asChild>
                <Link href="/login" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Đăng nhập để thanh toán
                </Link>
              </Button>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground text-sm">Vui lòng chọn ghế để tiếp tục</p>
          </div>
        )}

        {/* Seat Limit Warning */}
        {selectedSeats.length >= 8 && (
          <div className="text-center p-3 bg-secondary/20 rounded-lg">
            <p className="text-xs text-muted-foreground">Tối đa 8 ghế mỗi lần đặt</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

import Link from "next/link"
import { ArrowLeft, MapPin, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"
import { PaymentForm } from "@/components/payment-form"
import { AuthGuard } from "@/components/auth-guard"

export const metadata = {
  title: "Thanh toán - CyberLearn Movies",
  description: "Hoàn tất thanh toán đặt vé xem phim",
}

export default function PaymentPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navigation />

        <div className="container py-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div className="space-y-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Quay lại
                </Link>
              </Button>
              <h1 className="text-2xl font-bold text-foreground">Thanh toán</h1>
            </div>
            <Badge variant="secondary">Bước 2/3: Thanh toán</Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <div className="lg:col-span-2">
              <PaymentForm />
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <PaymentSummary />
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}

function PaymentSummary() {
  // This would normally get data from the booking store
  // For demo purposes, using mock data
  const mockBooking = {
    movie: "Avengers: Endgame",
    theater: "CGV Vincom Center",
    date: "Thứ 2, 15/01/2024",
    time: "20:15",
    seats: ["F5", "F6"],
    regularSeats: 2,
    vipSeats: 0,
    regularPrice: 75000,
    vipPrice: 120000,
    total: 150000,
  }

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="text-primary">Chi tiết đơn hàng</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Movie Info */}
        <div className="space-y-2">
          <h4 className="font-medium text-foreground line-clamp-2">{mockBooking.movie}</h4>
          <div className="space-y-1 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>{mockBooking.theater}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{mockBooking.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{mockBooking.time}</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Seat Details */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Ghế đã chọn</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Ghế thường ({mockBooking.regularSeats} ghế)</span>
              <span className="font-medium">
                {(mockBooking.regularSeats * mockBooking.regularPrice).toLocaleString("vi-VN")}đ
              </span>
            </div>
            <p className="text-xs text-muted-foreground">{mockBooking.seats.join(", ")}</p>
          </div>
        </div>

        <Separator />

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="font-semibold text-foreground">Tổng cộng</span>
          <span className="font-bold text-lg text-primary">{mockBooking.total.toLocaleString("vi-VN")}đ</span>
        </div>

        {/* Security Notice */}
        <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg">
          <p className="font-medium mb-1">Bảo mật thanh toán</p>
          <p>Thông tin thanh toán của bạn được mã hóa và bảo mật tuyệt đối.</p>
        </div>
      </CardContent>
    </Card>
  )
}

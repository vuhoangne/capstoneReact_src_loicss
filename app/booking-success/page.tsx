import Link from "next/link"
import { CheckCircle, Download, Share2, Calendar, MapPin, Clock, Ticket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"
import { AuthGuard } from "@/components/auth-guard"

export const metadata = {
  title: "Đặt vé thành công - CyberLearn Movies",
  description: "Đặt vé xem phim thành công",
}

export default function BookingSuccessPage() {
  // Mock booking data - in real app this would come from the booking store or API
  const booking = {
    id: "CM240115001",
    movie: "Avengers: Endgame",
    theater: "CGV Vincom Center",
    date: "Thứ 2, 15/01/2024",
    time: "20:15",
    seats: ["F5", "F6"],
    total: 150000,
    paymentMethod: "Thẻ tín dụng",
    bookingTime: new Date().toLocaleString("vi-VN"),
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navigation />

        <div className="container py-12">
          <div className="max-w-2xl mx-auto">
            {/* Success Header */}
            <div className="text-center mb-8">
              <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-foreground mb-2">Đặt vé thành công!</h1>
              <p className="text-muted-foreground">
                Cảm ơn bạn đã sử dụng dịch vụ của CyberLearn Movies. Vé của bạn đã được đặt thành công.
              </p>
            </div>

            {/* Booking Details */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ticket className="h-5 w-5 text-primary" />
                  Thông tin vé
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Booking ID */}
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Mã đặt vé</span>
                  <Badge variant="outline" className="font-mono">
                    {booking.id}
                  </Badge>
                </div>

                <Separator />

                {/* Movie Details */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">{booking.movie}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{booking.theater}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{booking.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ticket className="h-4 w-4 text-primary" />
                      <span>Ghế: {booking.seats.join(", ")}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Payment Info */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tổng tiền</span>
                    <span className="font-semibold">{booking.total.toLocaleString("vi-VN")}đ</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phương thức thanh toán</span>
                    <span>{booking.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Thời gian đặt</span>
                    <span>{booking.bookingTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Tải vé PDF
              </Button>
              <Button size="lg" variant="outline" className="flex-1 bg-transparent">
                <Share2 className="h-4 w-4 mr-2" />
                Chia sẻ
              </Button>
            </div>

            {/* Important Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Lưu ý quan trọng</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex gap-2">
                  <span className="font-medium text-foreground">•</span>
                  <span>Vui lòng có mặt tại rạp trước giờ chiếu ít nhất 15 phút để làm thủ tục vào rạp.</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-medium text-foreground">•</span>
                  <span>Mang theo CMND/CCCD hoặc giấy tờ tùy thân có ảnh để đối chiếu thông tin.</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-medium text-foreground">•</span>
                  <span>Vé đã mua không thể đổi, trả hoặc hoàn tiền trong mọi trường hợp.</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-medium text-foreground">•</span>
                  <span>Liên hệ hotline 1900 6017 nếu cần hỗ trợ.</span>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="text-center mt-8">
              <Button asChild>
                <Link href="/">Về trang chủ</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}

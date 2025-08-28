"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Film, Ticket, Users, DollarSign, TrendingUp, Calendar, Clock, Star } from "lucide-react"
import { movies, showtimes, theaters } from "@/lib/mock-data"
import { useBookingStore } from "@/lib/store"
import Link from "next/link"
import Image from "next/image"

export default function AdminDashboard() {
  const { bookings } = useBookingStore()

  // Calculate stats
  const totalMovies = movies.length
  const totalBookings = bookings.length
  const totalRevenue = bookings.reduce((sum, booking) => sum + booking.totalAmount, 0)
  const totalShowtimes = showtimes.length

  // Get today's bookings
  const today = new Date().toISOString().split("T")[0]
  const todayBookings = bookings.filter((booking) => booking.createdAt.startsWith(today))

  // Get popular movies (by booking count)
  const movieBookingCounts = movies
    .map((movie) => ({
      ...movie,
      bookingCount: bookings.filter((booking) =>
        showtimes.find((showtime) => showtime.id === booking.showtimeId && showtime.movieId === movie.id),
      ).length,
    }))
    .sort((a, b) => b.bookingCount - a.bookingCount)

  // Recent bookings
  const recentBookings = bookings
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Tổng quan hệ thống quản lý rạp chiếu phim</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng số phim</CardTitle>
            <Film className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMovies}</div>
            <p className="text-xs text-muted-foreground">Đang chiếu tại rạp</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng đặt vé</CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBookings}</div>
            <p className="text-xs text-muted-foreground">+{todayBookings.length} hôm nay</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Doanh thu</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRevenue.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              Tổng doanh thu
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suất chiếu</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalShowtimes}</div>
            <p className="text-xs text-muted-foreground">Trên {theaters.length} rạp</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Popular Movies */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Phim phổ biến
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {movieBookingCounts.slice(0, 5).map((movie, index) => (
                <div key={movie.id} className="flex items-center gap-4">
                  <div className="relative w-12 h-16 flex-shrink-0">
                    <Image
                      src={movie.poster || "/placeholder.svg"}
                      alt={movie.title}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{movie.title}</p>
                    <p className="text-xs text-muted-foreground">{movie.bookingCount} lượt đặt vé</p>
                  </div>
                  <Badge variant={index === 0 ? "default" : "secondary"}>#{index + 1}</Badge>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="/admin/movies">Xem tất cả phim</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Đặt vé gần đây
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBookings.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">Chưa có đặt vé nào</p>
              ) : (
                recentBookings.map((booking) => {
                  const showtime = showtimes.find((s) => s.id === booking.showtimeId)
                  const movie = showtime ? movies.find((m) => m.id === showtime.movieId) : null
                  const theater = showtime ? theaters.find((t) => t.id === showtime.theaterId) : null

                  return (
                    <div key={booking.id} className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{movie?.title || "Phim không xác định"}</p>
                        <p className="text-xs text-muted-foreground">
                          {theater?.name} • {showtime?.date} {showtime?.time}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {booking.seats.length} ghế • {booking.totalAmount.toLocaleString("vi-VN")}đ
                        </p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {booking.status}
                      </Badge>
                    </div>
                  )
                })
              )}
            </div>
            <div className="mt-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="/admin/bookings">Xem tất cả đặt vé</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Thao tác nhanh</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button asChild>
              <Link href="/admin/movies">
                <Film className="h-4 w-4 mr-2" />
                Quản lý phim
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/bookings">
                <Ticket className="h-4 w-4 mr-2" />
                Xem đặt vé
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/admin/users">
                <Users className="h-4 w-4 mr-2" />
                Quản lý người dùng
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

import { NextResponse } from "next/server"
import { movies, showtimes, theaters } from "@/lib/mock-data"

export async function GET() {
  try {
    // Calculate mock statistics
    const stats = {
      totalMovies: movies.length,
      totalShowtimes: showtimes.length,
      totalTheaters: theaters.length,
      totalBookings: 0, // Would be calculated from database
      totalRevenue: 0, // Would be calculated from database
      todayBookings: 0, // Would be calculated from database
      popularMovies: movies.slice(0, 5).map((movie) => ({
        ...movie,
        bookingCount: Math.floor(Math.random() * 100), // Mock data
      })),
      recentBookings: [], // Would be fetched from database
      monthlyRevenue: Array.from({ length: 12 }, (_, i) => ({
        month: i + 1,
        revenue: Math.floor(Math.random() * 10000000), // Mock data
      })),
    }

    return NextResponse.json({
      success: true,
      data: stats,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch admin statistics",
      },
      { status: 500 },
    )
  }
}

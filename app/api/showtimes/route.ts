import { type NextRequest, NextResponse } from "next/server"
import { showtimes } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const movieId = searchParams.get("movieId")
    const theaterId = searchParams.get("theaterId")
    const date = searchParams.get("date")

    let filteredShowtimes = showtimes

    // Filter by movieId
    if (movieId) {
      filteredShowtimes = filteredShowtimes.filter((showtime) => showtime.movieId === Number.parseInt(movieId))
    }

    // Filter by theaterId
    if (theaterId) {
      filteredShowtimes = filteredShowtimes.filter((showtime) => showtime.theaterId === Number.parseInt(theaterId))
    }

    // Filter by date
    if (date) {
      filteredShowtimes = filteredShowtimes.filter((showtime) => showtime.date === date)
    }

    return NextResponse.json({
      success: true,
      data: filteredShowtimes,
      total: filteredShowtimes.length,
      filters: { movieId, theaterId, date },
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch showtimes",
      },
      { status: 500 },
    )
  }
}

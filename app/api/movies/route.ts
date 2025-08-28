import { type NextRequest, NextResponse } from "next/server"
import { movies } from "@/lib/mock-data"

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: movies,
      total: movies.length,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch movies",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const requiredFields = [
      "title",
      "titleEn",
      "genre",
      "duration",
      "rating",
      "director",
      "cast",
      "synopsis",
      "releaseDate",
    ]
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          {
            success: false,
            error: `Missing required field: ${field}`,
          },
          { status: 400 },
        )
      }
    }

    // Create new movie (in real app, this would save to database)
    const newMovie = {
      id: Math.max(...movies.map((m) => m.id)) + 1,
      ...body,
    }

    console.log("[API] Creating new movie:", newMovie)

    return NextResponse.json({
      success: true,
      data: newMovie,
      message: "Movie created successfully",
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create movie",
      },
      { status: 500 },
    )
  }
}

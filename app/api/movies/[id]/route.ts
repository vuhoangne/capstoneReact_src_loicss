import { type NextRequest, NextResponse } from "next/server"
import { movies } from "@/lib/mock-data"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const movieId = Number.parseInt(params.id)
    const movie = movies.find((m) => m.id === movieId)

    if (!movie) {
      return NextResponse.json(
        {
          success: false,
          error: "Movie not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      success: true,
      data: movie,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch movie",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const movieId = Number.parseInt(params.id)
    const body = await request.json()

    const movieIndex = movies.findIndex((m) => m.id === movieId)
    if (movieIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: "Movie not found",
        },
        { status: 404 },
      )
    }

    // Update movie (in real app, this would update in database)
    const updatedMovie = { ...movies[movieIndex], ...body }
    console.log("[API] Updating movie:", updatedMovie)

    return NextResponse.json({
      success: true,
      data: updatedMovie,
      message: "Movie updated successfully",
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update movie",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const movieId = Number.parseInt(params.id)
    const movieIndex = movies.findIndex((m) => m.id === movieId)

    if (movieIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: "Movie not found",
        },
        { status: 404 },
      )
    }

    // Delete movie (in real app, this would delete from database)
    console.log("[API] Deleting movie with ID:", movieId)

    return NextResponse.json({
      success: true,
      message: "Movie deleted successfully",
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete movie",
      },
      { status: 500 },
    )
  }
}

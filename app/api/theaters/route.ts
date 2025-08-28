import { NextResponse } from "next/server"
import { theaters } from "@/lib/mock-data"

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: theaters,
      total: theaters.length,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch theaters",
      },
      { status: 500 },
    )
  }
}

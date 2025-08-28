import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { username, password } = body

    // Validate required fields
    if (!username || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Username and password are required",
        },
        { status: 400 },
      )
    }

    // Mock authentication (in real app, this would verify against database)
    const mockUser = {
      id: 1,
      username: username,
      email: `${username}@example.com`,
      fullName: `User ${username}`,
      phone: "0123456789",
    }

    console.log("[API] User login:", mockUser)

    return NextResponse.json({
      success: true,
      data: mockUser,
      message: "Login successful",
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Login failed",
      },
      { status: 500 },
    )
  }
}

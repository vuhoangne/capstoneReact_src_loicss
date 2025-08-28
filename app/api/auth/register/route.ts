import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { username, password, email, fullName, phone } = body

    // Validate required fields
    const requiredFields = ["username", "password", "email", "fullName", "phone"]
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

    // Mock user creation (in real app, this would save to database)
    const newUser = {
      id: Date.now(),
      username,
      email,
      fullName,
      phone,
    }

    console.log("[API] User registration:", newUser)

    return NextResponse.json({
      success: true,
      data: newUser,
      message: "Registration successful",
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Registration failed",
      },
      { status: 500 },
    )
  }
}

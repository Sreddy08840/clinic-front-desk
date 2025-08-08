import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Demo authentication - in real app, validate against database
    if (email === 'frontdesk@clinic.com' && password === 'password123') {
      const user = {
        id: '1',
        email: 'frontdesk@clinic.com',
        name: 'Front Desk Staff',
        role: 'front_desk'
      }

      const token = 'demo-jwt-token-' + Date.now()

      return NextResponse.json({
        success: true,
        user,
        token
      })
    }

    return NextResponse.json(
      { success: false, message: 'Invalid credentials' },
      { status: 401 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    )
  }
}

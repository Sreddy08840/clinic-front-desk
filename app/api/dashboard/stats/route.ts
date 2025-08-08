import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // In a real app, these would come from database queries
    const stats = {
      totalAppointments: 156,
      todayAppointments: 12,
      queueLength: 8,
      totalDoctors: 15,
      urgentPatients: 3
    }

    return NextResponse.json(stats)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    )
  }
}

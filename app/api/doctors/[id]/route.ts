import { NextRequest, NextResponse } from 'next/server'

// Mock data - same as in route.ts
let doctorsData = [
  {
    id: '1',
    name: 'Emily Wilson',
    specialization: 'Cardiology',
    gender: 'female',
    location: 'Building A, Floor 2',
    availability: ['Monday Morning', 'Tuesday Morning', 'Wednesday Afternoon'],
    phone: '+1 (555) 123-4567',
    email: 'e.wilson@clinic.com',
    experience: 8
  },
  {
    id: '2',
    name: 'Michael Davis',
    specialization: 'General Medicine',
    gender: 'male',
    location: 'Building B, Floor 1',
    availability: ['Monday Afternoon', 'Thursday Morning', 'Friday Morning'],
    phone: '+1 (555) 234-5678',
    email: 'm.davis@clinic.com',
    experience: 12
  },
  {
    id: '3',
    name: 'Sarah Chen',
    specialization: 'Pediatrics',
    gender: 'female',
    location: 'Building A, Floor 3',
    availability: ['Tuesday Afternoon', 'Wednesday Morning', 'Thursday Afternoon'],
    phone: '+1 (555) 345-6789',
    email: 's.chen@clinic.com',
    experience: 6
  }
]

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const doctorData = await request.json()
    const doctorIndex = doctorsData.findIndex(d => d.id === params.id)
    
    if (doctorIndex === -1) {
      return NextResponse.json(
        { error: 'Doctor not found' },
        { status: 404 }
      )
    }

    doctorsData[doctorIndex] = {
      ...doctorsData[doctorIndex],
      ...doctorData
    }

    return NextResponse.json(doctorsData[doctorIndex])
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update doctor' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const doctorIndex = doctorsData.findIndex(d => d.id === params.id)
    
    if (doctorIndex === -1) {
      return NextResponse.json(
        { error: 'Doctor not found' },
        { status: 404 }
      )
    }

    doctorsData.splice(doctorIndex, 1)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete doctor' },
      { status: 500 }
    )
  }
}

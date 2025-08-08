import { NextRequest, NextResponse } from 'next/server'

// Mock data - in real app, this would be stored in database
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

export async function GET() {
  return NextResponse.json(doctorsData)
}

export async function POST(request: NextRequest) {
  try {
    const doctorData = await request.json()
    
    const newDoctor = {
      id: Date.now().toString(),
      ...doctorData
    }

    doctorsData.push(newDoctor)
    
    return NextResponse.json(newDoctor)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add doctor' },
      { status: 500 }
    )
  }
}

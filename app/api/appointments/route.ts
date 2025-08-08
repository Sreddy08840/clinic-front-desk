import { NextRequest, NextResponse } from 'next/server'

// Mock data - in real app, this would be stored in database
let appointmentsData = [
  {
    id: '1',
    patientName: 'Alice Cooper',
    doctorId: '1',
    doctorName: 'Emily Wilson',
    date: '2024-01-15',
    time: '10:00',
    status: 'scheduled',
    notes: 'Regular checkup'
  },
  {
    id: '2',
    patientName: 'Bob Johnson',
    doctorId: '2',
    doctorName: 'Michael Davis',
    date: '2024-01-15',
    time: '14:30',
    status: 'completed',
    notes: 'Follow-up appointment'
  },
  {
    id: '3',
    patientName: 'Carol White',
    doctorId: '3',
    doctorName: 'Sarah Chen',
    date: '2024-01-16',
    time: '09:00',
    status: 'scheduled',
    notes: 'Vaccination'
  }
]

export async function GET() {
  // Return today's appointments
  const today = new Date().toISOString().split('T')[0]
  const todayAppointments = appointmentsData.filter(apt => apt.date === today)
  return NextResponse.json(todayAppointments)
}

export async function POST(request: NextRequest) {
  try {
    const appointmentData = await request.json()
    
    // Find doctor name
    const doctorsData = [
      { id: '1', name: 'Emily Wilson' },
      { id: '2', name: 'Michael Davis' },
      { id: '3', name: 'Sarah Chen' }
    ]
    
    const doctor = doctorsData.find(d => d.id === appointmentData.doctorId)
    
    const newAppointment = {
      id: Date.now().toString(),
      ...appointmentData,
      doctorName: doctor?.name || 'Unknown Doctor',
      status: 'scheduled'
    }

    appointmentsData.push(newAppointment)
    
    return NextResponse.json(newAppointment)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to book appointment' },
      { status: 500 }
    )
  }
}

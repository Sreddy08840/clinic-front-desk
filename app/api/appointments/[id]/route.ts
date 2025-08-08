import { NextRequest, NextResponse } from 'next/server'

// Mock data - same as in route.ts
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

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { status } = await request.json()
    const appointmentIndex = appointmentsData.findIndex(a => a.id === params.id)
    
    if (appointmentIndex === -1) {
      return NextResponse.json(
        { error: 'Appointment not found' },
        { status: 404 }
      )
    }

    appointmentsData[appointmentIndex] = {
      ...appointmentsData[appointmentIndex],
      status
    }

    return NextResponse.json(appointmentsData[appointmentIndex])
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update appointment' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const appointmentIndex = appointmentsData.findIndex(a => a.id === params.id)
    
    if (appointmentIndex === -1) {
      return NextResponse.json(
        { error: 'Appointment not found' },
        { status: 404 }
      )
    }

    appointmentsData.splice(appointmentIndex, 1)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete appointment' },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'

// Mock data - same as in route.ts
let queueData = [
  {
    id: '1',
    queueNumber: 1,
    patientName: 'John Smith',
    status: 'waiting',
    priority: 'normal',
    arrivalTime: '09:30 AM',
  },
  {
    id: '2',
    queueNumber: 2,
    patientName: 'Sarah Johnson',
    status: 'with-doctor',
    priority: 'urgent',
    arrivalTime: '09:45 AM',
    doctorId: '1',
    doctorName: 'Dr. Wilson'
  },
  {
    id: '3',
    queueNumber: 3,
    patientName: 'Mike Brown',
    status: 'completed',
    priority: 'normal',
    arrivalTime: '10:00 AM',
    doctorId: '2',
    doctorName: 'Dr. Davis'
  }
]

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { status, doctorId } = await request.json()
    const patientIndex = queueData.findIndex(p => p.id === params.id)
    
    if (patientIndex === -1) {
      return NextResponse.json(
        { error: 'Patient not found' },
        { status: 404 }
      )
    }

    queueData[patientIndex] = {
      ...queueData[patientIndex],
      status,
      ...(doctorId && { 
        doctorId, 
        doctorName: `Dr. ${doctorId === '1' ? 'Wilson' : 'Davis'}` 
      })
    }

    return NextResponse.json(queueData[patientIndex])
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update patient status' },
      { status: 500 }
    )
  }
}

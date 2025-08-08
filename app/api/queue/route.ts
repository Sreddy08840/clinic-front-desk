import { NextRequest, NextResponse } from 'next/server'

// Mock data - in real app, this would be stored in database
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

export async function GET() {
  return NextResponse.json(queueData)
}

export async function POST(request: NextRequest) {
  try {
    const { patientName, priority } = await request.json()
    
    const newPatient = {
      id: Date.now().toString(),
      queueNumber: queueData.length + 1,
      patientName,
      status: 'waiting' as const,
      priority: priority || 'normal',
      arrivalTime: new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }

    queueData.push(newPatient)
    
    return NextResponse.json(newPatient)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add patient to queue' },
      { status: 500 }
    )
  }
}

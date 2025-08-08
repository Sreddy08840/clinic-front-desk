import { NextResponse } from 'next/server'

// Mock data - in real app, this would be stored in database
const appointmentsData = [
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
  },
  {
    id: '4',
    patientName: 'David Brown',
    doctorId: '1',
    doctorName: 'Emily Wilson',
    date: '2024-01-16',
    time: '11:30',
    status: 'cancelled',
    notes: 'Patient cancelled'
  },
  {
    id: '5',
    patientName: 'Emma Davis',
    doctorId: '2',
    doctorName: 'Michael Davis',
    date: '2024-01-17',
    time: '09:30',
    status: 'scheduled',
    notes: 'Annual physical'
  }
]

export async function GET() {
  return NextResponse.json(appointmentsData)
}

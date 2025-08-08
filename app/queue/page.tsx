"use client"

import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useEffect, useState } from 'react'
import { useToast } from '@/hooks/use-toast'
import { Clock, UserPlus, AlertTriangle } from 'lucide-react'

interface QueuePatient {
  id: string
  queueNumber: number
  patientName: string
  status: 'waiting' | 'with-doctor' | 'completed'
  priority: 'normal' | 'urgent'
  arrivalTime: string
  doctorId?: string
  doctorName?: string
}

export default function QueuePage() {
  const [queue, setQueue] = useState<QueuePatient[]>([])
  const [doctors, setDoctors] = useState<any[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newPatient, setNewPatient] = useState({
    patientName: '',
    priority: 'normal' as 'normal' | 'urgent'
  })
  const { toast } = useToast()

  useEffect(() => {
    fetchQueue()
    fetchDoctors()
  }, [])

  const fetchQueue = async () => {
    try {
      const response = await fetch('/api/queue')
      if (response.ok) {
        const data = await response.json()
        setQueue(data)
      }
    } catch (error) {
      console.error('Error fetching queue:', error)
    }
  }

  const fetchDoctors = async () => {
    try {
      const response = await fetch('/api/doctors')
      if (response.ok) {
        const data = await response.json()
        setDoctors(data)
      }
    } catch (error) {
      console.error('Error fetching doctors:', error)
    }
  }

  const addPatientToQueue = async () => {
    if (!newPatient.patientName.trim()) {
      toast({
        title: "Error",
        description: "Patient name is required",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch('/api/queue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPatient),
      })

      if (response.ok) {
        const data = await response.json()
        setQueue(prev => [...prev, data])
        setNewPatient({ patientName: '', priority: 'normal' })
        setIsAddDialogOpen(false)
        toast({
          title: "Success",
          description: `Patient added to queue with number ${data.queueNumber}`,
        })
      }
    } catch (error) {
      console.error('Error adding patient to queue:', error)
      toast({
        title: "Error",
        description: "Failed to add patient to queue",
        variant: "destructive",
      })
    }
  }

  const updatePatientStatus = async (patientId: string, status: string, doctorId?: string) => {
    try {
      const response = await fetch(`/api/queue/${patientId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, doctorId }),
      })

      if (response.ok) {
        const updatedPatient = await response.json()
        setQueue(prev => prev.map(p => p.id === patientId ? updatedPatient : p))
        toast({
          title: "Success",
          description: "Patient status updated",
        })
      }
    } catch (error) {
      console.error('Error updating patient status:', error)
      toast({
        title: "Error",
        description: "Failed to update patient status",
        variant: "destructive",
      })
    }
  }

  const getStatusBadge = (status: string, priority: string) => {
    const statusConfig = {
      waiting: { label: 'Waiting', variant: 'secondary' as const },
      'with-doctor': { label: 'With Doctor', variant: 'default' as const },
      completed: { label: 'Completed', variant: 'outline' as const }
    }

    return (
      <div className="flex gap-2">
        <Badge variant={statusConfig[status as keyof typeof statusConfig]?.variant || 'secondary'}>
          {statusConfig[status as keyof typeof statusConfig]?.label || status}
        </Badge>
        {priority === 'urgent' && (
          <Badge variant="destructive" className="flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            Urgent
          </Badge>
        )}
      </div>
    )
  }

  const waitingPatients = queue.filter(p => p.status === 'waiting')
  const withDoctorPatients = queue.filter(p => p.status === 'with-doctor')
  const completedPatients = queue.filter(p => p.status === 'completed')

  return (
    <MainLayout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Queue Management</h1>
            <p className="text-gray-600">Manage walk-in patients and their status</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="h-4 w-4 mr-2" />
                Add Patient to Queue
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Patient to Queue</DialogTitle>
                <DialogDescription>
                  Add a new walk-in patient to the waiting queue
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="patientName">Patient Name</Label>
                  <Input
                    id="patientName"
                    value={newPatient.patientName}
                    onChange={(e) => setNewPatient(prev => ({ ...prev, patientName: e.target.value }))}
                    placeholder="Enter patient name"
                  />
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    value={newPatient.priority}
                    onValueChange={(value: 'normal' | 'urgent') => 
                      setNewPatient(prev => ({ ...prev, priority: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={addPatientToQueue}>
                  Add to Queue
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Waiting Patients */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-orange-600" />
                Waiting ({waitingPatients.length})
              </CardTitle>
              <CardDescription>Patients waiting to be seen</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {waitingPatients.map((patient) => (
                <div key={patient.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">#{patient.queueNumber}</div>
                      <div className="text-sm text-gray-600">{patient.patientName}</div>
                      <div className="text-xs text-gray-500">{patient.arrivalTime}</div>
                    </div>
                    {getStatusBadge(patient.status, patient.priority)}
                  </div>
                  <div className="space-y-2">
                    <Select onValueChange={(doctorId) => updatePatientStatus(patient.id, 'with-doctor', doctorId)}>
                      <SelectTrigger className="h-8">
                        <SelectValue placeholder="Assign to doctor" />
                      </SelectTrigger>
                      <SelectContent>
                        {doctors.map((doctor) => (
                          <SelectItem key={doctor.id} value={doctor.id}>
                            Dr. {doctor.name} - {doctor.specialization}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
              {waitingPatients.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                  No patients waiting
                </div>
              )}
            </CardContent>
          </Card>

          {/* With Doctor */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-blue-600" />
                With Doctor ({withDoctorPatients.length})
              </CardTitle>
              <CardDescription>Patients currently being seen</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {withDoctorPatients.map((patient) => (
                <div key={patient.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">#{patient.queueNumber}</div>
                      <div className="text-sm text-gray-600">{patient.patientName}</div>
                      <div className="text-xs text-gray-500">
                        With Dr. {patient.doctorName}
                      </div>
                    </div>
                    {getStatusBadge(patient.status, patient.priority)}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() => updatePatientStatus(patient.id, 'completed')}
                  >
                    Mark as Completed
                  </Button>
                </div>
              ))}
              {withDoctorPatients.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                  No patients with doctors
                </div>
              )}
            </CardContent>
          </Card>

          {/* Completed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-green-600" />
                Completed ({completedPatients.length})
              </CardTitle>
              <CardDescription>Patients who have been seen</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {completedPatients.slice(0, 5).map((patient) => (
                <div key={patient.id} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">#{patient.queueNumber}</div>
                      <div className="text-sm text-gray-600">{patient.patientName}</div>
                      <div className="text-xs text-gray-500">
                        Seen by Dr. {patient.doctorName}
                      </div>
                    </div>
                    {getStatusBadge(patient.status, patient.priority)}
                  </div>
                </div>
              ))}
              {completedPatients.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                  No completed patients
                </div>
              )}
              {completedPatients.length > 5 && (
                <div className="text-center text-sm text-gray-500">
                  +{completedPatients.length - 5} more completed
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}

"use client"

import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { useEffect, useState } from 'react'
import { useToast } from '@/hooks/use-toast'
import { UserPlus, Edit, Trash2, MapPin, Clock } from 'lucide-react'

interface Doctor {
  id: string
  name: string
  specialization: string
  gender: 'male' | 'female'
  location: string
  availability: string[]
  phone: string
  email: string
  experience: number
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null)
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialization: '',
    gender: 'male' as 'male' | 'female',
    location: '',
    availability: [] as string[],
    phone: '',
    email: '',
    experience: 0
  })
  const { toast } = useToast()

  useEffect(() => {
    fetchDoctors()
  }, [])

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

  const addDoctor = async () => {
    if (!newDoctor.name || !newDoctor.specialization || !newDoctor.location) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch('/api/doctors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDoctor),
      })

      if (response.ok) {
        const data = await response.json()
        setDoctors(prev => [...prev, data])
        resetForm()
        setIsAddDialogOpen(false)
        toast({
          title: "Success",
          description: "Doctor added successfully",
        })
      }
    } catch (error) {
      console.error('Error adding doctor:', error)
      toast({
        title: "Error",
        description: "Failed to add doctor",
        variant: "destructive",
      })
    }
  }

  const updateDoctor = async () => {
    if (!editingDoctor) return

    try {
      const response = await fetch(`/api/doctors/${editingDoctor.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDoctor),
      })

      if (response.ok) {
        const data = await response.json()
        setDoctors(prev => prev.map(d => d.id === editingDoctor.id ? data : d))
        resetForm()
        setEditingDoctor(null)
        toast({
          title: "Success",
          description: "Doctor updated successfully",
        })
      }
    } catch (error) {
      console.error('Error updating doctor:', error)
      toast({
        title: "Error",
        description: "Failed to update doctor",
        variant: "destructive",
      })
    }
  }

  const deleteDoctor = async (doctorId: string) => {
    try {
      const response = await fetch(`/api/doctors/${doctorId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setDoctors(prev => prev.filter(d => d.id !== doctorId))
        toast({
          title: "Success",
          description: "Doctor deleted successfully",
        })
      }
    } catch (error) {
      console.error('Error deleting doctor:', error)
      toast({
        title: "Error",
        description: "Failed to delete doctor",
        variant: "destructive",
      })
    }
  }

  const resetForm = () => {
    setNewDoctor({
      name: '',
      specialization: '',
      gender: 'male',
      location: '',
      availability: [],
      phone: '',
      email: '',
      experience: 0
    })
  }

  const startEdit = (doctor: Doctor) => {
    setNewDoctor({
      name: doctor.name,
      specialization: doctor.specialization,
      gender: doctor.gender,
      location: doctor.location,
      availability: doctor.availability,
      phone: doctor.phone,
      email: doctor.email,
      experience: doctor.experience
    })
    setEditingDoctor(doctor)
    setIsAddDialogOpen(true)
  }

  const specializations = [
    'General Medicine', 'Cardiology', 'Dermatology', 'Neurology',
    'Orthopedics', 'Pediatrics', 'Psychiatry', 'Radiology',
    'Surgery', 'Gynecology', 'ENT', 'Ophthalmology'
  ]

  const availabilityOptions = [
    'Monday Morning', 'Monday Afternoon', 'Tuesday Morning', 'Tuesday Afternoon',
    'Wednesday Morning', 'Wednesday Afternoon', 'Thursday Morning', 'Thursday Afternoon',
    'Friday Morning', 'Friday Afternoon', 'Saturday Morning', 'Saturday Afternoon'
  ]

  return (
    <MainLayout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Doctor Management</h1>
            <p className="text-gray-600">Add, edit, and manage doctor profiles</p>
          </div>
          <Dialog 
            open={isAddDialogOpen} 
            onOpenChange={(open) => {
              setIsAddDialogOpen(open)
              if (!open) {
                setEditingDoctor(null)
                resetForm()
              }
            }}
          >
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="h-4 w-4 mr-2" />
                Add Doctor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}
                </DialogTitle>
                <DialogDescription>
                  {editingDoctor ? 'Update doctor information' : 'Add a new doctor to the system'}
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={newDoctor.name}
                    onChange={(e) => setNewDoctor(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Dr. John Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="specialization">Specialization *</Label>
                  <Select
                    value={newDoctor.specialization}
                    onValueChange={(value) => setNewDoctor(prev => ({ ...prev, specialization: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select specialization" />
                    </SelectTrigger>
                    <SelectContent>
                      {specializations.map((spec) => (
                        <SelectItem key={spec} value={spec}>
                          {spec}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    value={newDoctor.gender}
                    onValueChange={(value: 'male' | 'female') => setNewDoctor(prev => ({ ...prev, gender: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="experience">Experience (Years)</Label>
                  <Input
                    id="experience"
                    type="number"
                    value={newDoctor.experience}
                    onChange={(e) => setNewDoctor(prev => ({ ...prev, experience: parseInt(e.target.value) || 0 }))}
                    placeholder="5"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newDoctor.phone}
                    onChange={(e) => setNewDoctor(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newDoctor.email}
                    onChange={(e) => setNewDoctor(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="doctor@clinic.com"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="location">Location/Department *</Label>
                  <Input
                    id="location"
                    value={newDoctor.location}
                    onChange={(e) => setNewDoctor(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Building A, Floor 2"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label>Availability</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {availabilityOptions.map((option) => (
                      <label key={option} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={newDoctor.availability.includes(option)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewDoctor(prev => ({
                                ...prev,
                                availability: [...prev.availability, option]
                              }))
                            } else {
                              setNewDoctor(prev => ({
                                ...prev,
                                availability: prev.availability.filter(a => a !== option)
                              }))
                            }
                          }}
                          className="rounded"
                        />
                        <span className="text-sm">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={editingDoctor ? updateDoctor : addDoctor}>
                  {editingDoctor ? 'Update Doctor' : 'Add Doctor'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <Card key={doctor.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Dr. {doctor.name}</CardTitle>
                    <CardDescription>{doctor.specialization}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => startEdit(doctor)}
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteDoctor(doctor.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  {doctor.location}
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{doctor.gender}</Badge>
                  <Badge variant="outline">{doctor.experience} years</Badge>
                </div>
                {doctor.phone && (
                  <div className="text-sm text-gray-600">
                    Phone: {doctor.phone}
                  </div>
                )}
                {doctor.email && (
                  <div className="text-sm text-gray-600">
                    Email: {doctor.email}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Clock className="h-4 w-4" />
                    Availability
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {doctor.availability.slice(0, 3).map((slot) => (
                      <Badge key={slot} variant="outline" className="text-xs">
                        {slot}
                      </Badge>
                    ))}
                    {doctor.availability.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{doctor.availability.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {doctors.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-12">
              No doctors registered yet. Add your first doctor to get started.
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}

"use client"

import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useEffect, useState } from 'react'
import { Search, MapPin, Clock, User } from 'lucide-react'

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

export default function SearchPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [specializationFilter, setSpecializationFilter] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  const [genderFilter, setGenderFilter] = useState('')

  useEffect(() => {
    fetchDoctors()
  }, [])

  useEffect(() => {
    filterDoctors()
  }, [doctors, searchTerm, specializationFilter, locationFilter, genderFilter])

  const fetchDoctors = async () => {
    try {
      const response = await fetch('/api/doctors')
      if (response.ok) {
        const data = await response.json()
        setDoctors(data)
        setFilteredDoctors(data)
      }
    } catch (error) {
      console.error('Error fetching doctors:', error)
    }
  }

  const filterDoctors = () => {
    let filtered = doctors

    if (searchTerm) {
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (specializationFilter) {
      filtered = filtered.filter(doctor => doctor.specialization === specializationFilter)
    }

    if (locationFilter) {
      filtered = filtered.filter(doctor => 
        doctor.location.toLowerCase().includes(locationFilter.toLowerCase())
      )
    }

    if (genderFilter) {
      filtered = filtered.filter(doctor => doctor.gender === genderFilter)
    }

    setFilteredDoctors(filtered)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSpecializationFilter('')
    setLocationFilter('')
    setGenderFilter('')
  }

  const specializations = [...new Set(doctors.map(d => d.specialization))]
  const locations = [...new Set(doctors.map(d => d.location))]

  return (
    <MainLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Search Doctors</h1>
          <p className="text-gray-600">Find doctors by specialization, location, and availability</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search & Filter
            </CardTitle>
            <CardDescription>
              Use the filters below to find the right doctor
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Doctor name or specialization"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="specialization">Specialization</Label>
                <Select value={specializationFilter} onValueChange={(v) => setSpecializationFilter(v === '__all' ? '' : v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="All specializations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__all">All specializations</SelectItem>
                    {specializations.map((spec) => (
                      <SelectItem key={spec} value={spec}>
                        {spec}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Select value={locationFilter} onValueChange={(v) => setLocationFilter(v === '__all' ? '' : v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="All locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__all">All locations</SelectItem>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select value={genderFilter} onValueChange={(v) => setGenderFilter(v === '__all' ? '' : v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__all">Any gender</SelectItem>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  Clear all filters
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            Found {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <Card key={doctor.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Dr. {doctor.name}</CardTitle>
                <CardDescription>{doctor.specialization}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  {doctor.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User className="h-4 w-4" />
                  {doctor.gender} • {doctor.experience} years experience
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
                    Available
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {doctor.availability.slice(0, 4).map((slot) => (
                      <Badge key={slot} variant="outline" className="text-xs">
                        {slot}
                      </Badge>
                    ))}
                    {doctor.availability.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{doctor.availability.length - 4} more
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredDoctors.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-12">
              <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium mb-2">No doctors found</p>
              <p>Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}

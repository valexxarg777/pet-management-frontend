export interface Pet {
  id: string
  name: string
  species: 'dog' | 'cat' | 'bird' | 'rabbit' | 'other'
  breed: string
  age: number
  ageUnit: 'months' | 'years'
  photo: string
  status: 'healthy' | 'needs-attention' | 'sick'
  weight: number
  weightUnit: 'kg' | 'lbs'
  microchipId?: string
  ownerId: string
}

export interface Vaccination {
  id: string
  petId: string
  name: string
  dateApplied: string
  nextDoseDate?: string
  status: 'valid' | 'expired' | 'upcoming'
  veterinarianName: string
  veterinarianId: string
  clinicName: string
  batchNumber?: string
  notes?: string
}

export interface Appointment {
  id: string
  petId: string
  petName: string
  petPhoto: string
  ownerName: string
  veterinarianId: string
  veterinarianName: string
  clinicName: string
  date: string
  time: string
  type: 'checkup' | 'vaccination' | 'surgery' | 'emergency' | 'grooming' | 'dental'
  status: 'scheduled' | 'completed' | 'cancelled' | 'in-progress'
  notes?: string
}

export interface User {
  id: string
  name: string
  email: string
  role: 'owner' | 'veterinarian'
  avatar?: string
  clinicName?: string
  licenseNumber?: string
}

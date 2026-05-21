import type { Pet, Vaccination, Appointment, User } from './types'

export const mockUser: User = {
  id: 'user-1',
  name: 'María García',
  email: 'maria@ejemplo.com',
  role: 'owner',
  avatar: '/avatars/maria.jpg'
}

export const mockVeterinarian: User = {
  id: 'vet-1',
  name: 'Dr. Carlos Rodríguez',
  email: 'dr.rodriguez@clinicavet.com',
  role: 'veterinarian',
  avatar: '/avatars/dr-rodriguez.jpg',
  clinicName: 'Clínica Veterinaria PetCare',
  licenseNumber: 'VET-2024-0892'
}

export const mockPets: Pet[] = [
  {
    id: 'pet-1',
    name: 'Max',
    species: 'dog',
    breed: 'Golden Retriever',
    age: 3,
    ageUnit: 'years',
    photo: '/pets/max.jpg',
    status: 'healthy',
    weight: 32,
    weightUnit: 'kg',
    microchipId: '985141234567890',
    ownerId: 'user-1'
  },
  {
    id: 'pet-2',
    name: 'Luna',
    species: 'cat',
    breed: 'Británico de Pelo Corto',
    age: 2,
    ageUnit: 'years',
    photo: '/pets/luna.jpg',
    status: 'needs-attention',
    weight: 4.5,
    weightUnit: 'kg',
    microchipId: '985147654321098',
    ownerId: 'user-1'
  },
  {
    id: 'pet-3',
    name: 'Rocky',
    species: 'dog',
    breed: 'Labrador',
    age: 5,
    ageUnit: 'years',
    photo: '/pets/rocky.jpg',
    status: 'healthy',
    weight: 28,
    weightUnit: 'kg',
    microchipId: '985149876543210',
    ownerId: 'user-1'
  }
]

export const mockVaccinations: Vaccination[] = [
  {
    id: 'vax-1',
    petId: 'pet-1',
    name: 'Vacuna Antirrábica',
    dateApplied: '2024-03-15',
    nextDoseDate: '2027-03-15',
    status: 'valid',
    veterinarianName: 'Dr. Carlos Rodríguez',
    veterinarianId: 'vet-1',
    clinicName: 'Clínica Veterinaria PetCare',
    batchNumber: 'RAB-2024-001',
    notes: 'Sin reacciones adversas observadas'
  },
  {
    id: 'vax-2',
    petId: 'pet-1',
    name: 'Polivalente (Moquillo)',
    dateApplied: '2024-02-20',
    nextDoseDate: '2025-02-20',
    status: 'valid',
    veterinarianName: 'Dr. Carlos Rodríguez',
    veterinarianId: 'vet-1',
    clinicName: 'Clínica Veterinaria PetCare',
    batchNumber: 'DHPP-2024-045'
  },
  {
    id: 'vax-3',
    petId: 'pet-1',
    name: 'Bordetella',
    dateApplied: '2023-08-10',
    nextDoseDate: '2024-02-10',
    status: 'expired',
    veterinarianName: 'Dra. Ana Martínez',
    veterinarianId: 'vet-2',
    clinicName: 'Hospital Animal Centro',
    batchNumber: 'BOR-2023-112'
  },
  {
    id: 'vax-4',
    petId: 'pet-1',
    name: 'Leptospirosis',
    dateApplied: '2024-01-05',
    nextDoseDate: '2025-01-05',
    status: 'upcoming',
    veterinarianName: 'Dr. Carlos Rodríguez',
    veterinarianId: 'vet-1',
    clinicName: 'Clínica Veterinaria PetCare',
    batchNumber: 'LEP-2024-023'
  },
  {
    id: 'vax-5',
    petId: 'pet-2',
    name: 'Triple Felina',
    dateApplied: '2024-01-20',
    nextDoseDate: '2025-01-20',
    status: 'valid',
    veterinarianName: 'Dr. Carlos Rodríguez',
    veterinarianId: 'vet-1',
    clinicName: 'Clínica Veterinaria PetCare',
    batchNumber: 'FVRCP-2024-089'
  },
  {
    id: 'vax-6',
    petId: 'pet-2',
    name: 'Vacuna Antirrábica',
    dateApplied: '2024-01-20',
    nextDoseDate: '2027-01-20',
    status: 'valid',
    veterinarianName: 'Dr. Carlos Rodríguez',
    veterinarianId: 'vet-1',
    clinicName: 'Clínica Veterinaria PetCare',
    batchNumber: 'RAB-2024-002'
  }
]

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-1',
    petId: 'pet-1',
    petName: 'Max',
    petPhoto: '/pets/max.jpg',
    ownerName: 'María García',
    veterinarianId: 'vet-1',
    veterinarianName: 'Dr. Carlos Rodríguez',
    clinicName: 'Clínica Veterinaria PetCare',
    date: '2026-04-05',
    time: '10:00',
    type: 'vaccination',
    status: 'scheduled',
    notes: 'Refuerzos anuales'
  },
  {
    id: 'apt-2',
    petId: 'pet-2',
    petName: 'Luna',
    petPhoto: '/pets/luna.jpg',
    ownerName: 'María García',
    veterinarianId: 'vet-1',
    veterinarianName: 'Dr. Carlos Rodríguez',
    clinicName: 'Clínica Veterinaria PetCare',
    date: '2026-04-08',
    time: '14:30',
    type: 'checkup',
    status: 'scheduled',
    notes: 'Seguimiento de condición de piel'
  },
  {
    id: 'apt-3',
    petId: 'pet-3',
    petName: 'Rocky',
    petPhoto: '/pets/rocky.jpg',
    ownerName: 'María García',
    veterinarianId: 'vet-1',
    veterinarianName: 'Dr. Carlos Rodríguez',
    clinicName: 'Clínica Veterinaria PetCare',
    date: '2026-04-12',
    time: '09:00',
    type: 'dental',
    status: 'scheduled',
    notes: 'Limpieza dental'
  },
  {
    id: 'apt-4',
    petId: 'pet-1',
    petName: 'Max',
    petPhoto: '/pets/max.jpg',
    ownerName: 'María García',
    veterinarianId: 'vet-1',
    veterinarianName: 'Dr. Carlos Rodríguez',
    clinicName: 'Clínica Veterinaria PetCare',
    date: '2026-04-01',
    time: '11:00',
    type: 'checkup',
    status: 'in-progress',
    notes: 'Examen de bienestar rutinario'
  }
]

export const todayAppointments: Appointment[] = [
  {
    id: 'apt-today-1',
    petId: 'pet-1',
    petName: 'Max',
    petPhoto: '/pets/max.jpg',
    ownerName: 'María García',
    veterinarianId: 'vet-1',
    veterinarianName: 'Dr. Carlos Rodríguez',
    clinicName: 'Clínica Veterinaria PetCare',
    date: '2026-04-01',
    time: '09:00',
    type: 'vaccination',
    status: 'completed',
    notes: 'Refuerzo antirrábico'
  },
  {
    id: 'apt-today-2',
    petId: 'pet-5',
    petName: 'Toby',
    petPhoto: '/pets/toby.jpg',
    ownerName: 'Juan Pérez',
    veterinarianId: 'vet-1',
    veterinarianName: 'Dr. Carlos Rodríguez',
    clinicName: 'Clínica Veterinaria PetCare',
    date: '2026-04-01',
    time: '10:30',
    type: 'checkup',
    status: 'in-progress',
    notes: 'Chequeo anual'
  },
  {
    id: 'apt-today-3',
    petId: 'pet-6',
    petName: 'Michi',
    petPhoto: '/pets/michi.jpg',
    ownerName: 'Elena Sánchez',
    veterinarianId: 'vet-1',
    veterinarianName: 'Dr. Carlos Rodríguez',
    clinicName: 'Clínica Veterinaria PetCare',
    date: '2026-04-01',
    time: '14:00',
    type: 'surgery',
    status: 'scheduled',
    notes: 'Procedimiento de esterilización'
  },
  {
    id: 'apt-today-4',
    petId: 'pet-7',
    petName: 'Bella',
    petPhoto: '/pets/bella.jpg',
    ownerName: 'Roberto López',
    veterinarianId: 'vet-1',
    veterinarianName: 'Dr. Carlos Rodríguez',
    clinicName: 'Clínica Veterinaria PetCare',
    date: '2026-04-01',
    time: '15:30',
    type: 'dental',
    status: 'scheduled',
    notes: 'Limpieza dental'
  },
  {
    id: 'apt-today-5',
    petId: 'pet-8',
    petName: 'Coco',
    petPhoto: '/pets/coco.jpg',
    ownerName: 'Laura Hernández',
    veterinarianId: 'vet-1',
    veterinarianName: 'Dr. Carlos Rodríguez',
    clinicName: 'Clínica Veterinaria PetCare',
    date: '2026-04-01',
    time: '16:30',
    type: 'vaccination',
    status: 'scheduled',
    notes: 'Vacuna polivalente'
  }
]

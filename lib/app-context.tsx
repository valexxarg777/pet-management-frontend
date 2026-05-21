'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User, Pet, Vaccination, Appointment } from './types'
import { mockUser, mockVeterinarian, mockPets, mockVaccinations, mockAppointments, todayAppointments } from './mock-data'

type Screen = 
  | 'login' 
  | 'register' 
  | 'dashboard' 
  | 'pet-profile' 
  | 'vaccination-history' 
  | 'appointments' 
  | 'vet-panel'
  | 'add-pet'
  | 'new-appointment'
  | 'register-vaccine'
  | 'qr-scanner'

interface AppState {
  currentScreen: Screen
  user: User | null
  isVetMode: boolean
  selectedPetId: string | null
  pets: Pet[]
  vaccinations: Vaccination[]
  appointments: Appointment[]
  todayAppointments: Appointment[]
}

interface AppContextType extends AppState {
  setScreen: (screen: Screen) => void
  login: (email: string, password: string, isVet?: boolean) => void
  logout: () => void
  selectPet: (petId: string) => void
  getSelectedPet: () => Pet | undefined
  getPetVaccinations: (petId: string) => Vaccination[]
  getPetAppointments: (petId: string) => Appointment[]
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    currentScreen: 'login',
    user: null,
    isVetMode: false,
    selectedPetId: null,
    pets: mockPets,
    vaccinations: mockVaccinations,
    appointments: mockAppointments,
    todayAppointments: todayAppointments
  })

  const setScreen = (screen: Screen) => {
    setState(prev => ({ ...prev, currentScreen: screen }))
  }

  const login = (email: string, password: string, isVet = false) => {
    setState(prev => ({
      ...prev,
      user: isVet ? mockVeterinarian : mockUser,
      isVetMode: isVet,
      currentScreen: isVet ? 'vet-panel' : 'dashboard'
    }))
  }

  const logout = () => {
    setState(prev => ({
      ...prev,
      user: null,
      isVetMode: false,
      selectedPetId: null,
      currentScreen: 'login'
    }))
  }

  const selectPet = (petId: string) => {
    setState(prev => ({
      ...prev,
      selectedPetId: petId,
      currentScreen: 'pet-profile'
    }))
  }

  const getSelectedPet = () => {
    return state.pets.find(p => p.id === state.selectedPetId)
  }

  const getPetVaccinations = (petId: string) => {
    return state.vaccinations.filter(v => v.petId === petId)
  }

  const getPetAppointments = (petId: string) => {
    return state.appointments.filter(a => a.petId === petId)
  }

  return (
    <AppContext.Provider value={{
      ...state,
      setScreen,
      login,
      logout,
      selectPet,
      getSelectedPet,
      getPetVaccinations,
      getPetAppointments
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

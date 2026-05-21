'use client'

import { useApp } from '@/lib/app-context'
import { LoginScreen } from '@/components/screens/login-screen'
import { RegisterScreen } from '@/components/screens/register-screen'
import { DashboardScreen } from '@/components/screens/dashboard-screen'
import { PetProfileScreen } from '@/components/screens/pet-profile-screen'
import { VaccinationHistoryScreen } from '@/components/screens/vaccination-history-screen'
import { AppointmentsScreen } from '@/components/screens/appointments-screen'
import { VetPanelScreen } from '@/components/screens/vet-panel-screen'
import { AddPetScreen } from '@/components/screens/add-pet-screen'
import { NewAppointmentScreen } from '@/components/screens/new-appointment-screen'
import { RegisterVaccineScreen } from '@/components/screens/register-vaccine-screen'
import { QRScannerScreen } from '@/components/screens/qr-scanner-screen'

export function PetVaultApp() {
  const { currentScreen } = useApp()

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen />
      case 'register':
        return <RegisterScreen />
      case 'dashboard':
        return <DashboardScreen />
      case 'pet-profile':
        return <PetProfileScreen />
      case 'vaccination-history':
        return <VaccinationHistoryScreen />
      case 'appointments':
        return <AppointmentsScreen />
      case 'vet-panel':
        return <VetPanelScreen />
      case 'add-pet':
        return <AddPetScreen />
      case 'new-appointment':
        return <NewAppointmentScreen />
      case 'register-vaccine':
        return <RegisterVaccineScreen />
      case 'qr-scanner':
        return <QRScannerScreen />
      default:
        return <LoginScreen />
    }
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background">
      {renderScreen()}
    </div>
  )
}

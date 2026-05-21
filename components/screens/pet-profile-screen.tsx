'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useApp } from '@/lib/app-context'
import { 
  ArrowLeft, 
  QrCode, 
  Syringe, 
  Calendar,
  ChevronRight,
  Dog,
  Cat,
  Bird,
  Rabbit,
  PawPrint,
  Weight,
  Cake,
  Cpu,
  Shield,
  Clock
} from 'lucide-react'

const speciesIcons = {
  dog: Dog,
  cat: Cat,
  bird: Bird,
  rabbit: Rabbit,
  other: PawPrint
}

const statusColors = {
  healthy: 'bg-success text-success-foreground',
  'needs-attention': 'bg-warning text-warning-foreground',
  sick: 'bg-destructive text-destructive-foreground'
}

const statusLabels = {
  healthy: 'Saludable',
  'needs-attention': 'Requiere Atención',
  sick: 'Enfermo'
}

const vaccineStatusColors = {
  valid: 'bg-success text-success-foreground',
  expired: 'bg-destructive text-destructive-foreground',
  upcoming: 'bg-warning text-warning-foreground'
}

const vaccineStatusLabels = {
  valid: 'Vigente',
  expired: 'Vencida',
  upcoming: 'Próxima'
}

export function PetProfileScreen() {
  const { getSelectedPet, getPetVaccinations, getPetAppointments, setScreen } = useApp()
  
  const pet = getSelectedPet()
  const vaccinations = pet ? getPetVaccinations(pet.id) : []
  const appointments = pet ? getPetAppointments(pet.id).filter(a => a.status === 'scheduled') : []
  
  const Icon = pet ? speciesIcons[pet.species] : PawPrint

  if (!pet) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Mascota no encontrada</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 pt-12 pb-20 relative">
        <button 
          onClick={() => setScreen('dashboard')}
          className="flex items-center text-primary-foreground/80 hover:text-primary-foreground mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Volver
        </button>
        <div className="text-center">
          <h1 className="text-2xl font-bold">{pet.name}</h1>
          <p className="text-primary-foreground/80">{pet.breed}</p>
        </div>
      </header>

      {/* Profile Card (overlapping header) */}
      <div className="px-4 -mt-12">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            {/* Pet Avatar & Status */}
            <div className="flex flex-col items-center -mt-14 mb-4">
              <div className="w-20 h-20 rounded-full bg-muted border-4 border-card flex items-center justify-center mb-3">
                <Icon className="w-10 h-10 text-muted-foreground" />
              </div>
              <Badge className={statusColors[pet.status]}>
                {statusLabels[pet.status]}
              </Badge>
            </div>

            {/* Pet Details Grid */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="space-y-1">
                <div className="w-10 h-10 mx-auto rounded-lg bg-muted flex items-center justify-center">
                  <Cake className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">{pet.age} {pet.ageUnit === 'years' ? 'años' : 'meses'}</p>
                <p className="text-xs text-muted-foreground">Edad</p>
              </div>
              <div className="space-y-1">
                <div className="w-10 h-10 mx-auto rounded-lg bg-muted flex items-center justify-center">
                  <Weight className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">{pet.weight} {pet.weightUnit}</p>
                <p className="text-xs text-muted-foreground">Peso</p>
              </div>
              <div className="space-y-1">
                <div className="w-10 h-10 mx-auto rounded-lg bg-muted flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground truncate text-xs">
                  {pet.microchipId ? '••••' + pet.microchipId.slice(-4) : 'N/D'}
                </p>
                <p className="text-xs text-muted-foreground">Microchip</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content */}
      <main className="p-4 space-y-4">
        {/* QR Code Card */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <QrCode className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">ID Digital</h3>
                  <p className="text-sm text-muted-foreground">Muestra el QR para verificar identidad</p>
                </div>
              </div>
              <Button size="sm" variant="secondary">
                Ver QR
              </Button>
            </div>
            {/* QR Code Preview */}
            <div className="mt-4 p-4 bg-card border border-border rounded-xl">
              <div className="w-32 h-32 mx-auto bg-foreground rounded-lg p-2">
                <div className="w-full h-full bg-background rounded grid grid-cols-5 gap-0.5 p-2">
                  {/* Simplified QR pattern */}
                  {[...Array(25)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`${
                        [0, 1, 2, 4, 5, 6, 10, 14, 18, 19, 20, 22, 23, 24].includes(i) 
                          ? 'bg-foreground' 
                          : 'bg-background'
                      } rounded-sm`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-center text-xs text-muted-foreground mt-2">
                ID: {pet.microchipId || pet.id}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Vaccination History */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Syringe className="w-5 h-5 text-primary" />
                Historial de Vacunas
              </CardTitle>
              <button 
                onClick={() => setScreen('vaccination-history')}
                className="text-sm text-primary font-medium"
              >
                Ver Todo
              </button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {vaccinations.slice(0, 3).map((vax) => (
                <div 
                  key={vax.id} 
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                      <Shield className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{vax.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(vax.dateApplied).toLocaleDateString('es-ES', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className={vaccineStatusColors[vax.status]}>
                    {vaccineStatusLabels[vax.status]}
                  </Badge>
                </div>
              ))}
              {vaccinations.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No hay vacunas registradas aún
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Appointments */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Próximas Citas
              </CardTitle>
              <button 
                onClick={() => setScreen('appointments')}
                className="text-sm text-primary font-medium"
              >
                Ver Todas
              </button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {appointments.slice(0, 2).map((apt) => (
                <div 
                  key={apt.id}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground capitalize">
                        {apt.type === 'checkup' ? 'Revisión' : apt.type === 'vaccination' ? 'Vacunación' : apt.type === 'dental' ? 'Dental' : apt.type === 'grooming' ? 'Estética' : apt.type === 'surgery' ? 'Cirugía' : apt.type}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(apt.date).toLocaleDateString('es-ES', { 
                          weekday: 'short',
                          month: 'short', 
                          day: 'numeric' 
                        })} a las {apt.time}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              ))}
              {appointments.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No hay citas próximas
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

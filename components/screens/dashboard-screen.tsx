'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useApp } from '@/lib/app-context'
import { BottomNav } from '@/components/navigation/bottom-nav'
import { 
  Plus, 
  Bell, 
  Calendar,
  Dog,
  Cat,
  Bird,
  Rabbit,
  PawPrint,
  ChevronRight,
  AlertCircle
} from 'lucide-react'
import type { Pet } from '@/lib/types'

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

function PetCard({ pet, onClick }: { pet: Pet; onClick: () => void }) {
  const Icon = speciesIcons[pet.species]
  
  return (
    <Card 
      className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer active:scale-[0.98]"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          {/* Pet Photo */}
          <div className="relative w-16 h-16 rounded-xl bg-muted overflow-hidden flex-shrink-0">
            <div className="w-full h-full flex items-center justify-center">
              <Icon className="w-8 h-8 text-muted-foreground" />
            </div>
            {pet.status === 'needs-attention' && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-warning rounded-full flex items-center justify-center">
                <AlertCircle className="w-3 h-3 text-warning-foreground" />
              </div>
            )}
          </div>

          {/* Pet Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-semibold text-foreground truncate">{pet.name}</h3>
              <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            </div>
            <p className="text-sm text-muted-foreground mb-2 truncate">
              {pet.breed} • {pet.age} {pet.ageUnit === 'years' ? 'años' : 'meses'}
            </p>
            <Badge 
              variant="secondary"
              className={statusColors[pet.status]}
            >
              {statusLabels[pet.status]}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function DashboardScreen() {
  const { user, pets, appointments, selectPet, setScreen } = useApp()

  const upcomingAppointments = appointments.filter(a => a.status === 'scheduled').slice(0, 2)

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-muted-foreground">Buenos días</p>
            <h1 className="text-xl font-bold text-foreground">{user?.name}</h1>
          </div>
          <button className="relative w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-primary rounded-full border-2 border-card" />
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-primary/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-primary">{pets.length}</p>
            <p className="text-xs text-muted-foreground">Mis Mascotas</p>
          </div>
          <div className="bg-success/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-success">
              {pets.filter(p => p.status === 'healthy').length}
            </p>
            <p className="text-xs text-muted-foreground">Saludables</p>
          </div>
          <div className="bg-warning/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-warning">{upcomingAppointments.length}</p>
            <p className="text-xs text-muted-foreground">Próximas</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="p-4 space-y-6">
        {/* Upcoming Appointments */}
        {upcomingAppointments.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-foreground">Próximas Citas</h2>
              <button 
                onClick={() => setScreen('appointments')}
                className="text-sm text-primary font-medium"
              >
                Ver Todas
              </button>
            </div>
            <div className="space-y-2">
              {upcomingAppointments.map((apt) => (
                <Card key={apt.id} className="border-0 shadow-sm">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-sm">{apt.petName} - {apt.type === 'checkup' ? 'Revisión' : apt.type === 'vaccination' ? 'Vacunación' : apt.type === 'dental' ? 'Dental' : apt.type === 'grooming' ? 'Estética' : apt.type === 'surgery' ? 'Cirugía' : apt.type}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(apt.date).toLocaleDateString('es-ES', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          })} a las {apt.time}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* My Pets */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">Mis Mascotas</h2>
            <Button 
              size="sm" 
              onClick={() => setScreen('add-pet')}
              className="h-8"
            >
              <Plus className="w-4 h-4 mr-1" />
              Agregar
            </Button>
          </div>
          <div className="space-y-3">
            {pets.map((pet) => (
              <PetCard 
                key={pet.id} 
                pet={pet} 
                onClick={() => selectPet(pet.id)}
              />
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}

'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useApp } from '@/lib/app-context'
import { 
  ArrowLeft, 
  Shield,
  Calendar,
  User,
  CheckCircle2,
  AlertCircle,
  Clock,
  Building
} from 'lucide-react'
import type { Vaccination } from '@/lib/types'

const statusConfig = {
  valid: {
    color: 'bg-success text-success-foreground',
    icon: CheckCircle2,
    label: 'Vigente'
  },
  expired: {
    color: 'bg-destructive text-destructive-foreground',
    icon: AlertCircle,
    label: 'Vencida'
  },
  upcoming: {
    color: 'bg-warning text-warning-foreground',
    icon: Clock,
    label: 'Próxima'
  }
}

function VaccinationCard({ vaccination }: { vaccination: Vaccination }) {
  const config = statusConfig[vaccination.status]
  const StatusIcon = config.icon

  return (
    <Card className="border-0 shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{vaccination.name}</h3>
              <p className="text-xs text-muted-foreground">{vaccination.batchNumber}</p>
            </div>
          </div>
          <Badge variant="secondary" className={config.color}>
            <StatusIcon className="w-3 h-3 mr-1" />
            {config.label}
          </Badge>
        </div>

        <div className="space-y-2 pl-13">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Aplicada:</span>
            <span className="text-foreground">
              {new Date(vaccination.dateApplied).toLocaleDateString('es-ES', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
              })}
            </span>
          </div>

          {vaccination.nextDoseDate && (
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Próxima dosis:</span>
              <span className={`${vaccination.status === 'expired' ? 'text-destructive' : 'text-foreground'}`}>
                {new Date(vaccination.nextDoseDate).toLocaleDateString('es-ES', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </span>
            </div>
          )}
        </div>

        {/* Veterinarian Validation */}
        <div className="mt-4 pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
            Administrada por
          </p>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
              <User className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-foreground">
                  {vaccination.veterinarianName}
                </p>
                <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                  <CheckCircle2 className="w-2.5 h-2.5 mr-0.5 text-success" />
                  Verificado
                </Badge>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Building className="w-3 h-3" />
                {vaccination.clinicName}
              </div>
            </div>
          </div>
        </div>

        {vaccination.notes && (
          <div className="mt-3 p-2 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">{vaccination.notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function VaccinationHistoryScreen() {
  const { getSelectedPet, getPetVaccinations, setScreen } = useApp()
  
  const pet = getSelectedPet()
  const vaccinations = pet ? getPetVaccinations(pet.id) : []
  
  const validVaccinations = vaccinations.filter(v => v.status === 'valid')
  const expiredVaccinations = vaccinations.filter(v => v.status === 'expired')
  const upcomingVaccinations = vaccinations.filter(v => v.status === 'upcoming')

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 pt-12 pb-4">
        <button 
          onClick={() => setScreen('pet-profile')}
          className="flex items-center text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Volver a {pet?.name || 'Perfil'}
        </button>
        <h1 className="text-xl font-bold text-foreground">Historial de Vacunas</h1>
        <p className="text-sm text-muted-foreground">Registro completo de vacunación de {pet?.name}</p>
      </header>

      {/* Stats */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-success/10 rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-success">{validVaccinations.length}</p>
            <p className="text-xs text-muted-foreground">Vigentes</p>
          </div>
          <div className="bg-warning/10 rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-warning">{upcomingVaccinations.length}</p>
            <p className="text-xs text-muted-foreground">Próximas</p>
          </div>
          <div className="bg-destructive/10 rounded-xl p-3 text-center">
            <p className="text-xl font-bold text-destructive">{expiredVaccinations.length}</p>
            <p className="text-xs text-muted-foreground">Vencidas</p>
          </div>
        </div>
      </div>

      {/* Vaccination List */}
      <main className="px-4 space-y-4">
        {expiredVaccinations.length > 0 && (
          <section>
            <h2 className="text-sm font-medium text-destructive mb-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Requiere Atención
            </h2>
            <div className="space-y-3">
              {expiredVaccinations.map((vax) => (
                <VaccinationCard key={vax.id} vaccination={vax} />
              ))}
            </div>
          </section>
        )}

        {upcomingVaccinations.length > 0 && (
          <section>
            <h2 className="text-sm font-medium text-warning mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Próximamente
            </h2>
            <div className="space-y-3">
              {upcomingVaccinations.map((vax) => (
                <VaccinationCard key={vax.id} vaccination={vax} />
              ))}
            </div>
          </section>
        )}

        {validVaccinations.length > 0 && (
          <section>
            <h2 className="text-sm font-medium text-success mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Al Día
            </h2>
            <div className="space-y-3">
              {validVaccinations.map((vax) => (
                <VaccinationCard key={vax.id} vaccination={vax} />
              ))}
            </div>
          </section>
        )}

        {vaccinations.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-foreground mb-1">Sin Vacunas</h3>
            <p className="text-sm text-muted-foreground">
              No hay registros de vacunación aún
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

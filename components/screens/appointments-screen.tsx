'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useApp } from '@/lib/app-context'
import { BottomNav } from '@/components/navigation/bottom-nav'
import { 
  Plus,
  Calendar,
  Clock,
  MapPin,
  Stethoscope,
  Syringe,
  Scissors,
  Heart,
  Sparkles,
  Dog
} from 'lucide-react'
import type { Appointment } from '@/lib/types'

const typeConfig = {
  checkup: { icon: Stethoscope, color: 'bg-primary/10 text-primary', label: 'Revisión' },
  vaccination: { icon: Syringe, color: 'bg-success/10 text-success', label: 'Vacunación' },
  surgery: { icon: Heart, color: 'bg-destructive/10 text-destructive', label: 'Cirugía' },
  emergency: { icon: Heart, color: 'bg-destructive/10 text-destructive', label: 'Emergencia' },
  grooming: { icon: Sparkles, color: 'bg-warning/10 text-warning', label: 'Estética' },
  dental: { icon: Scissors, color: 'bg-accent text-accent-foreground', label: 'Dental' }
}

const statusColors = {
  scheduled: 'bg-primary/10 text-primary',
  completed: 'bg-success/10 text-success',
  cancelled: 'bg-muted text-muted-foreground',
  'in-progress': 'bg-warning/10 text-warning'
}

const statusLabels = {
  scheduled: 'Programada',
  completed: 'Completada',
  cancelled: 'Cancelada',
  'in-progress': 'En Progreso'
}

function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const config = typeConfig[appointment.type]
  const Icon = config.icon

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Hoy'
    }
    if (date.toDateString() === tomorrow.toDateString()) {
      return 'Mañana'
    }
    return date.toLocaleDateString('es-ES', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    })
  }

  return (
    <Card className="border-0 shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {/* Type Icon */}
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${config.color}`}>
            <Icon className="w-6 h-6" />
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-foreground">{config.label}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Dog className="w-3.5 h-3.5" />
                  {appointment.petName}
                </div>
              </div>
              <Badge variant="secondary" className={statusColors[appointment.status]}>
                {statusLabels[appointment.status]}
              </Badge>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(appointment.date)}</span>
                <Clock className="w-4 h-4 ml-2" />
                <span>{appointment.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{appointment.clinicName}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Stethoscope className="w-4 h-4" />
                <span>{appointment.veterinarianName}</span>
              </div>
            </div>

            {appointment.notes && (
              <p className="mt-2 text-xs text-muted-foreground bg-muted rounded-lg px-2 py-1.5">
                {appointment.notes}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function AppointmentsScreen() {
  const { appointments, setScreen } = useApp()
  
  const scheduledAppointments = appointments.filter(a => a.status === 'scheduled')
  const inProgressAppointments = appointments.filter(a => a.status === 'in-progress')
  const completedAppointments = appointments.filter(a => a.status === 'completed')

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 pt-12 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Citas</h1>
            <p className="text-sm text-muted-foreground">Gestiona las citas de tus mascotas</p>
          </div>
          <Button size="sm" onClick={() => setScreen('new-appointment')}>
            <Plus className="w-4 h-4 mr-1" />
            Nueva
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="p-4 space-y-6">
        {/* In Progress */}
        {inProgressAppointments.length > 0 && (
          <section>
            <h2 className="text-sm font-medium text-warning mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              En Progreso
            </h2>
            <div className="space-y-3">
              {inProgressAppointments.map((apt) => (
                <AppointmentCard key={apt.id} appointment={apt} />
              ))}
            </div>
          </section>
        )}

        {/* Upcoming */}
        {scheduledAppointments.length > 0 && (
          <section>
            <h2 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Próximas
            </h2>
            <div className="space-y-3">
              {scheduledAppointments.map((apt) => (
                <AppointmentCard key={apt.id} appointment={apt} />
              ))}
            </div>
          </section>
        )}

        {/* Completed */}
        {completedAppointments.length > 0 && (
          <section>
            <h2 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              Citas Anteriores
            </h2>
            <div className="space-y-3">
              {completedAppointments.map((apt) => (
                <AppointmentCard key={apt.id} appointment={apt} />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {appointments.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
              <Calendar className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-foreground mb-1">Sin Citas</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Agenda tu primera cita
            </p>
            <Button onClick={() => setScreen('new-appointment')}>
              <Plus className="w-4 h-4 mr-2" />
              Agendar Cita
            </Button>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}

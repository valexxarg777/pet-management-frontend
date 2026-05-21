'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useApp } from '@/lib/app-context'
import { 
  LogOut,
  QrCode,
  Syringe,
  Calendar,
  Clock,
  User,
  CheckCircle2,
  Play,
  Dog,
  Cat,
  PawPrint,
  Building,
  Bell
} from 'lucide-react'
import type { Appointment } from '@/lib/types'

const statusConfig = {
  scheduled: { color: 'bg-primary/10 text-primary', label: 'Programada' },
  completed: { color: 'bg-success/10 text-success', label: 'Completada' },
  cancelled: { color: 'bg-muted text-muted-foreground', label: 'Cancelada' },
  'in-progress': { color: 'bg-warning/10 text-warning', label: 'En Progreso' }
}

const typeLabels: Record<string, string> = {
  checkup: 'Revisión',
  vaccination: 'Vacunación',
  surgery: 'Cirugía',
  dental: 'Dental',
  grooming: 'Estética',
  emergency: 'Emergencia'
}

function TodayAppointmentCard({ appointment }: { appointment: Appointment }) {
  const config = statusConfig[appointment.status]

  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-3">
        <div className="flex items-center gap-3">
          {/* Time */}
          <div className="w-14 text-center flex-shrink-0">
            <p className="text-lg font-bold text-foreground">{appointment.time.split(':')[0]}</p>
            <p className="text-xs text-muted-foreground">:{appointment.time.split(':')[1]}</p>
          </div>

          <div className="w-px h-12 bg-border" />

          {/* Pet Info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <PawPrint className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium text-foreground truncate">{appointment.petName}</p>
                <Badge variant="secondary" className={`text-[10px] ${config.color}`}>
                  {config.label}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground truncate">
                {appointment.ownerName} • {typeLabels[appointment.type] || appointment.type}
              </p>
            </div>
          </div>

          {/* Action */}
          {appointment.status === 'scheduled' && (
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <Play className="w-4 h-4" />
            </Button>
          )}
          {appointment.status === 'in-progress' && (
            <Button size="icon" variant="ghost" className="h-8 w-8 text-success">
              <CheckCircle2 className="w-4 h-4" />
            </Button>
          )}
        </div>
        {appointment.notes && (
          <p className="mt-2 ml-[74px] text-xs text-muted-foreground bg-muted rounded px-2 py-1">
            {appointment.notes}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export function VetPanelScreen() {
  const { user, todayAppointments, setScreen, logout } = useApp()

  const scheduledToday = todayAppointments.filter(a => a.status === 'scheduled')
  const inProgressToday = todayAppointments.filter(a => a.status === 'in-progress')
  const completedToday = todayAppointments.filter(a => a.status === 'completed')

  const today = new Date().toLocaleDateString('es-ES', { 
    weekday: 'long',
    month: 'long', 
    day: 'numeric',
    year: 'numeric'
  })

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-primary-foreground/80">Bienvenido de nuevo</p>
              <h1 className="font-bold text-lg">{user?.name}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-warning rounded-full border-2 border-primary" />
            </button>
            <button 
              onClick={logout}
              className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
          <Building className="w-4 h-4" />
          <span>{user?.clinicName}</span>
        </div>
      </header>

      {/* Quick Actions */}
      <div className="px-4 -mt-4 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <Card 
            className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
            onClick={() => setScreen('qr-scanner')}
          >
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <QrCode className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Escanear QR</p>
                <p className="text-xs text-muted-foreground">Buscar mascota</p>
              </div>
            </CardContent>
          </Card>
          <Card 
            className="border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
            onClick={() => setScreen('register-vaccine')}
          >
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <Syringe className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">Registrar</p>
                <p className="text-xs text-muted-foreground">Nueva vacuna</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Content */}
      <main className="px-4 space-y-6">
        {/* Today Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-xl p-3 text-center border border-border">
            <p className="text-2xl font-bold text-foreground">{todayAppointments.length}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </div>
          <div className="bg-success/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-success">{completedToday.length}</p>
            <p className="text-xs text-muted-foreground">Completadas</p>
          </div>
          <div className="bg-primary/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-primary">{scheduledToday.length}</p>
            <p className="text-xs text-muted-foreground">Pendientes</p>
          </div>
        </div>

        {/* Today's Schedule */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Agenda del Día
              </CardTitle>
            </div>
            <p className="text-xs text-muted-foreground capitalize">{today}</p>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            {/* In Progress First */}
            {inProgressToday.map((apt) => (
              <TodayAppointmentCard key={apt.id} appointment={apt} />
            ))}
            
            {/* Then Scheduled */}
            {scheduledToday.map((apt) => (
              <TodayAppointmentCard key={apt.id} appointment={apt} />
            ))}

            {/* Then Completed */}
            {completedToday.length > 0 && (
              <>
                <div className="py-2">
                  <p className="text-xs text-muted-foreground">Completadas ({completedToday.length})</p>
                </div>
                {completedToday.map((apt) => (
                  <TodayAppointmentCard key={apt.id} appointment={apt} />
                ))}
              </>
            )}

            {todayAppointments.length === 0 && (
              <div className="text-center py-8">
                <div className="w-12 h-12 mx-auto rounded-full bg-muted flex items-center justify-center mb-3">
                  <Calendar className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">No hay citas para hoy</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

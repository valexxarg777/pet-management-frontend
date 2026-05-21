'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useApp } from '@/lib/app-context'
import { 
  ArrowLeft,
  Stethoscope,
  Syringe,
  Heart,
  Sparkles,
  Scissors,
  ChevronRight,
  Calendar,
  Clock,
  Dog,
  Cat,
  PawPrint
} from 'lucide-react'

const appointmentTypes = [
  { id: 'checkup', icon: Stethoscope, label: 'Revisión', description: 'Examen de bienestar' },
  { id: 'vaccination', icon: Syringe, label: 'Vacunación', description: 'Vacunas y refuerzos' },
  { id: 'dental', icon: Scissors, label: 'Dental', description: 'Limpieza dental' },
  { id: 'grooming', icon: Sparkles, label: 'Estética', description: 'Baño y corte' },
  { id: 'surgery', icon: Heart, label: 'Cirugía', description: 'Procedimiento quirúrgico' },
] as const

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
]

export function NewAppointmentScreen() {
  const { pets, setScreen } = useApp()
  const [selectedPet, setSelectedPet] = useState<string>('')
  const [selectedType, setSelectedType] = useState<string>('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [notes, setNotes] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would create the appointment
    setScreen('appointments')
  }

  const getSpeciesIcon = (species: string) => {
    switch (species) {
      case 'dog': return Dog
      case 'cat': return Cat
      default: return PawPrint
    }
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 pt-12 pb-4">
        <button 
          onClick={() => setScreen('appointments')}
          className="flex items-center text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Volver
        </button>
        <h1 className="text-xl font-bold text-foreground">Agendar Cita</h1>
        <p className="text-sm text-muted-foreground">Programa una visita para tu mascota</p>
      </header>

      {/* Form */}
      <main className="p-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Select Pet */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Seleccionar Mascota</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {pets.map((pet) => {
                  const Icon = getSpeciesIcon(pet.species)
                  const isSelected = selectedPet === pet.id
                  return (
                    <button
                      key={pet.id}
                      type="button"
                      onClick={() => setSelectedPet(pet.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${
                        isSelected 
                          ? 'bg-primary/10 border-2 border-primary' 
                          : 'bg-muted border-2 border-transparent hover:border-border'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isSelected ? 'bg-primary text-primary-foreground' : 'bg-background'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-medium text-foreground">{pet.name}</p>
                        <p className="text-xs text-muted-foreground">{pet.breed}</p>
                      </div>
                      <ChevronRight className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Appointment Type */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Tipo de Cita</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-3 gap-2">
                {appointmentTypes.slice(0, 3).map((type) => {
                  const Icon = type.icon
                  const isSelected = selectedType === type.id
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type.id)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-colors ${
                        isSelected 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-medium">{type.label}</span>
                    </button>
                  )
                })}
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {appointmentTypes.slice(3).map((type) => {
                  const Icon = type.icon
                  const isSelected = selectedType === type.id
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type.id)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-colors ${
                        isSelected 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-medium">{type.label}</span>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Date & Time */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Fecha y Hora</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Seleccionar Fecha
                </label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="h-11"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Horarios Disponibles
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((time) => {
                    const isSelected = selectedTime === time
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                          isSelected 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-muted text-foreground hover:bg-muted/80'
                        }`}
                      >
                        {time}
                      </button>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Notas Adicionales (Opcional)</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Alguna preocupación o síntoma específico..."
                className="w-full h-24 px-3 py-2 bg-muted rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </CardContent>
          </Card>

          {/* Submit */}
          <Button 
            type="submit" 
            className="w-full h-12"
            disabled={!selectedPet || !selectedType || !selectedDate || !selectedTime}
          >
            Agendar Cita
          </Button>
        </form>
      </main>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useApp } from '@/lib/app-context'
import { 
  ArrowLeft,
  QrCode,
  Search,
  Syringe,
  Calendar,
  Dog,
  Cat,
  PawPrint,
  User,
  CheckCircle2
} from 'lucide-react'

const commonVaccines = [
  { id: 'rabies', name: 'Vacuna Antirrábica', species: ['dog', 'cat'] },
  { id: 'dhpp', name: 'Polivalente (Moquillo)', species: ['dog'] },
  { id: 'bordetella', name: 'Bordetella', species: ['dog'] },
  { id: 'leptospirosis', name: 'Leptospirosis', species: ['dog'] },
  { id: 'fvrcp', name: 'Triple Felina', species: ['cat'] },
  { id: 'felv', name: 'Leucemia Felina (FeLV)', species: ['cat'] },
]

export function RegisterVaccineScreen() {
  const { user, setScreen } = useApp()
  const [petId, setPetId] = useState('')
  const [foundPet, setFoundPet] = useState<{
    id: string
    name: string
    species: string
    breed: string
    owner: string
  } | null>(null)
  const [selectedVaccine, setSelectedVaccine] = useState('')
  const [customVaccineName, setCustomVaccineName] = useState('')
  const [batchNumber, setBatchNumber] = useState('')
  const [nextDoseDate, setNextDoseDate] = useState('')
  const [notes, setNotes] = useState('')

  const handleSearch = () => {
    // Simulate finding a pet
    setFoundPet({
      id: 'pet-1',
      name: 'Max',
      species: 'dog',
      breed: 'Golden Retriever',
      owner: 'María García'
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would register the vaccine
    setScreen('vet-panel')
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
          onClick={() => setScreen('vet-panel')}
          className="flex items-center text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Volver
        </button>
        <h1 className="text-xl font-bold text-foreground">Registrar Vacuna</h1>
        <p className="text-sm text-muted-foreground">Registrar una nueva vacunación</p>
      </header>

      {/* Form */}
      <main className="p-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Find Pet */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Buscar Mascota</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={petId}
                    onChange={(e) => setPetId(e.target.value)}
                    placeholder="ID de mascota o microchip"
                    className="pl-10 h-11"
                  />
                </div>
                <Button type="button" variant="secondary" size="icon" className="h-11 w-11">
                  <QrCode className="w-5 h-5" />
                </Button>
              </div>
              <Button 
                type="button" 
                variant="outline" 
                className="w-full"
                onClick={handleSearch}
              >
                Buscar Mascota
              </Button>

              {/* Found Pet Display */}
              {foundPet && (
                <div className="p-3 bg-success/10 rounded-xl border border-success/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center">
                      {(() => {
                        const Icon = getSpeciesIcon(foundPet.species)
                        return <Icon className="w-6 h-6 text-success" />
                      })()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-foreground">{foundPet.name}</p>
                        <CheckCircle2 className="w-4 h-4 text-success" />
                      </div>
                      <p className="text-sm text-muted-foreground">{foundPet.breed}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <User className="w-3 h-3" />
                        {foundPet.owner}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Vaccine Selection */}
          {foundPet && (
            <>
              <Card className="border-0 shadow-md">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Seleccionar Vacuna</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    {commonVaccines
                      .filter(v => v.species.includes(foundPet.species))
                      .map((vaccine) => {
                        const isSelected = selectedVaccine === vaccine.id
                        return (
                          <button
                            key={vaccine.id}
                            type="button"
                            onClick={() => {
                              setSelectedVaccine(vaccine.id)
                              setCustomVaccineName('')
                            }}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left ${
                              isSelected 
                                ? 'bg-primary text-primary-foreground' 
                                : 'bg-muted hover:bg-muted/80'
                            }`}
                          >
                            <Syringe className="w-5 h-5" />
                            <span className="font-medium">{vaccine.name}</span>
                          </button>
                        )
                      })}
                    <button
                      type="button"
                      onClick={() => setSelectedVaccine('custom')}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left ${
                        selectedVaccine === 'custom' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      <Syringe className="w-5 h-5" />
                      <span className="font-medium">Otra Vacuna</span>
                    </button>
                  </div>

                  {selectedVaccine === 'custom' && (
                    <div className="mt-3">
                      <Input
                        value={customVaccineName}
                        onChange={(e) => setCustomVaccineName(e.target.value)}
                        placeholder="Nombre de la vacuna"
                        className="h-11"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Vaccine Details */}
              <Card className="border-0 shadow-md">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Detalles de la Vacuna</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-4">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Número de Lote</label>
                    <Input
                      value={batchNumber}
                      onChange={(e) => setBatchNumber(e.target.value)}
                      placeholder="ej. RAB-2024-001"
                      className="h-11"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Fecha de Próxima Dosis
                    </label>
                    <Input
                      type="date"
                      value={nextDoseDate}
                      onChange={(e) => setNextDoseDate(e.target.value)}
                      className="h-11"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Notas (Opcional)</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Observaciones o reacciones..."
                      className="w-full h-20 px-3 py-2 bg-muted rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Veterinarian Info */}
              <Card className="border-0 shadow-md">
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground mb-2">Administrada por</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.licenseNumber}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Submit */}
              <Button 
                type="submit" 
                className="w-full h-12"
                disabled={!selectedVaccine || (selectedVaccine === 'custom' && !customVaccineName)}
              >
                <CheckCircle2 className="w-5 h-5 mr-2" />
                Registrar Vacunación
              </Button>
            </>
          )}
        </form>
      </main>
    </div>
  )
}

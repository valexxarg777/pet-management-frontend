'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useApp } from '@/lib/app-context'
import { 
  ArrowLeft, 
  Camera,
  Dog,
  Cat,
  Bird,
  Rabbit,
  PawPrint
} from 'lucide-react'

const speciesOptions = [
  { id: 'dog', icon: Dog, label: 'Perro' },
  { id: 'cat', icon: Cat, label: 'Gato' },
  { id: 'bird', icon: Bird, label: 'Ave' },
  { id: 'rabbit', icon: Rabbit, label: 'Conejo' },
  { id: 'other', icon: PawPrint, label: 'Otro' },
] as const

export function AddPetScreen() {
  const { setScreen } = useApp()
  const [name, setName] = useState('')
  const [species, setSpecies] = useState<string>('')
  const [breed, setBreed] = useState('')
  const [age, setAge] = useState('')
  const [ageUnit, setAgeUnit] = useState<'months' | 'years'>('years')
  const [weight, setWeight] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save the pet
    setScreen('dashboard')
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 pt-12 pb-4">
        <button 
          onClick={() => setScreen('dashboard')}
          className="flex items-center text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Volver
        </button>
        <h1 className="text-xl font-bold text-foreground">Agregar Mascota</h1>
        <p className="text-sm text-muted-foreground">Registra a tu nuevo amigo peludo</p>
      </header>

      {/* Form */}
      <main className="p-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Photo Upload */}
          <div className="flex justify-center">
            <button 
              type="button"
              className="w-24 h-24 rounded-full bg-muted border-2 border-dashed border-border flex flex-col items-center justify-center gap-1 hover:border-primary/50 transition-colors"
            >
              <Camera className="w-6 h-6 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Agregar Foto</span>
            </button>
          </div>

          {/* Species Selection */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Especie</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-5 gap-2">
                {speciesOptions.map((option) => {
                  const Icon = option.icon
                  const isSelected = species === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSpecies(option.id)}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-colors ${
                        isSelected 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs">{option.label}</span>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Basic Info */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Información Básica</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Nombre</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nombre de tu mascota"
                  className="h-11"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Raza</label>
                <Input
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  placeholder="ej. Golden Retriever"
                  className="h-11"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Edad</label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="0"
                      className="h-11"
                    />
                    <div className="flex bg-muted rounded-lg p-1">
                      <button
                        type="button"
                        onClick={() => setAgeUnit('years')}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                          ageUnit === 'years' 
                            ? 'bg-card text-foreground shadow-sm' 
                            : 'text-muted-foreground'
                        }`}
                      >
                        Años
                      </button>
                      <button
                        type="button"
                        onClick={() => setAgeUnit('months')}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                          ageUnit === 'months' 
                            ? 'bg-card text-foreground shadow-sm' 
                            : 'text-muted-foreground'
                        }`}
                      >
                        Meses
                      </button>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Peso (kg)</label>
                  <Input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="0"
                    className="h-11"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <Button type="submit" className="w-full h-12">
            Agregar Mascota
          </Button>
        </form>
      </main>
    </div>
  )
}

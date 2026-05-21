'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useApp } from '@/lib/app-context'
import { 
  ArrowLeft,
  QrCode,
  Dog,
  User,
  Calendar,
  Weight,
  Shield,
  CheckCircle2,
  Flashlight,
  Camera
} from 'lucide-react'

export function QRScannerScreen() {
  const { setScreen } = useApp()
  const [isScanning, setIsScanning] = useState(true)
  const [scannedPet, setScannedPet] = useState<{
    id: string
    name: string
    species: string
    breed: string
    age: number
    weight: number
    owner: string
    microchipId: string
    vaccinations: number
    lastVisit: string
  } | null>(null)

  const simulateScan = () => {
    setIsScanning(false)
    setScannedPet({
      id: 'pet-1',
      name: 'Max',
      species: 'dog',
      breed: 'Golden Retriever',
      age: 3,
      weight: 32,
      owner: 'María García',
      microchipId: '985141234567890',
      vaccinations: 4,
      lastVisit: '2024-03-15'
    })
  }

  const resetScanner = () => {
    setIsScanning(true)
    setScannedPet(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 pt-12 pb-4">
        <button 
          onClick={() => setScreen('vet-panel')}
          className="flex items-center text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Volver
        </button>
        <h1 className="text-xl font-bold text-foreground">Escanear QR</h1>
        <p className="text-sm text-muted-foreground">Consulta información de mascota al instante</p>
      </header>

      <main className="p-4">
        {isScanning ? (
          <div className="space-y-6">
            {/* Scanner View */}
            <div className="relative aspect-square bg-foreground rounded-2xl overflow-hidden">
              {/* Simulated camera view */}
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/90 to-foreground" />
              
              {/* Scanner Frame */}
              <div className="absolute inset-8 border-2 border-primary-foreground/50 rounded-xl">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg" />
              </div>

              {/* Scanning Line Animation */}
              <div className="absolute inset-8 overflow-hidden rounded-xl">
                <div className="absolute left-0 right-0 h-0.5 bg-primary animate-pulse" 
                     style={{ top: '50%', boxShadow: '0 0 20px 5px var(--primary)' }} />
              </div>

              {/* Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <QrCode className="w-8 h-8 text-primary-foreground/60" />
                </div>
              </div>

              {/* Controls */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-4">
                <button className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center text-primary-foreground">
                  <Flashlight className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center text-primary-foreground">
                  <Camera className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Posiciona el código QR dentro del marco
              </p>
              <Button onClick={simulateScan} variant="outline" className="w-full">
                Simular Escaneo (Demo)
              </Button>
            </div>
          </div>
        ) : scannedPet && (
          <div className="space-y-4">
            {/* Success Banner */}
            <div className="bg-success/10 border border-success/20 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="font-medium text-foreground">Mascota Encontrada</p>
                <p className="text-xs text-muted-foreground">ID: {scannedPet.microchipId}</p>
              </div>
            </div>

            {/* Pet Profile Card */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col items-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-3">
                    <Dog className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">{scannedPet.name}</h2>
                  <p className="text-sm text-muted-foreground">{scannedPet.breed}</p>
                  <Badge variant="secondary" className="mt-2 bg-success/10 text-success">
                    Mascota Verificada
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted rounded-xl p-3 text-center">
                    <Calendar className="w-5 h-5 mx-auto mb-1 text-primary" />
                    <p className="text-lg font-bold text-foreground">{scannedPet.age}</p>
                    <p className="text-xs text-muted-foreground">Años</p>
                  </div>
                  <div className="bg-muted rounded-xl p-3 text-center">
                    <Weight className="w-5 h-5 mx-auto mb-1 text-primary" />
                    <p className="text-lg font-bold text-foreground">{scannedPet.weight}</p>
                    <p className="text-xs text-muted-foreground">kg</p>
                  </div>
                  <div className="bg-muted rounded-xl p-3 text-center">
                    <Shield className="w-5 h-5 mx-auto mb-1 text-success" />
                    <p className="text-lg font-bold text-foreground">{scannedPet.vaccinations}</p>
                    <p className="text-xs text-muted-foreground">Vacunas</p>
                  </div>
                  <div className="bg-muted rounded-xl p-3 text-center">
                    <User className="w-5 h-5 mx-auto mb-1 text-primary" />
                    <p className="text-sm font-medium text-foreground truncate">{scannedPet.owner.split(' ')[0]}</p>
                    <p className="text-xs text-muted-foreground">Dueño</p>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-muted rounded-xl">
                  <p className="text-xs text-muted-foreground mb-1">Última Visita</p>
                  <p className="text-sm font-medium text-foreground">
                    {new Date(scannedPet.lastVisit).toLocaleDateString('es-ES', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => setScreen('register-vaccine')}>
                Registrar Vacuna
              </Button>
              <Button onClick={resetScanner}>
                Escanear Otro
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

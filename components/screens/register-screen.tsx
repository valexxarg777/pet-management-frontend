'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useApp } from '@/lib/app-context'
import { PawPrint, Mail, Lock, User, ArrowLeft, Stethoscope } from 'lucide-react'

export function RegisterScreen() {
  const { setScreen, login } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isVetRegister, setIsVetRegister] = useState(false)
  const [licenseNumber, setLicenseNumber] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login(email, password, isVetRegister)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col p-4">
      {/* Back Button */}
      <button 
        onClick={() => setScreen('login')}
        className="flex items-center text-muted-foreground hover:text-foreground mb-4"
      >
        <ArrowLeft className="w-5 h-5 mr-1" />
        Volver
      </button>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-full max-w-sm space-y-8">
          {/* Logo */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-4">
              <PawPrint className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Crear Cuenta</h1>
            <p className="text-muted-foreground text-sm">Únete a PetVault hoy</p>
          </div>

          {/* Account Type Toggle */}
          <div className="flex bg-muted rounded-xl p-1">
            <button
              onClick={() => setIsVetRegister(false)}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${
                !isVetRegister 
                  ? 'bg-card text-foreground shadow-sm' 
                  : 'text-muted-foreground'
              }`}
            >
              Dueño de Mascota
            </button>
            <button
              onClick={() => setIsVetRegister(true)}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${
                isVetRegister 
                  ? 'bg-card text-foreground shadow-sm' 
                  : 'text-muted-foreground'
              }`}
            >
              Veterinario
            </button>
          </div>

          {/* Register Card */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-xl text-center">
                {isVetRegister ? 'Registro Profesional' : 'Comenzar'}
              </CardTitle>
              <CardDescription className="text-center">
                {isVetRegister 
                  ? 'Crea tu cuenta de veterinario' 
                  : 'Crea tu cuenta para gestionar tus mascotas'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Nombre completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 h-11"
                  />
                </div>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11"
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-11"
                  />
                </div>

                {isVetRegister && (
                  <div className="relative">
                    <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Número de colegiado"
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                      className="pl-10 h-11"
                    />
                  </div>
                )}
                
                <Button type="submit" className="w-full h-11">
                  Crear Cuenta
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Al crear una cuenta, aceptas nuestros{' '}
                  <span className="text-primary">Términos de Servicio</span> y{' '}
                  <span className="text-primary">Política de Privacidad</span>
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              ¿Ya tienes una cuenta?{' '}
              <button 
                onClick={() => setScreen('login')}
                className="text-primary font-medium hover:underline"
              >
                Iniciar sesión
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

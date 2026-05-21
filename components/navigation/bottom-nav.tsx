'use client'

import { useApp } from '@/lib/app-context'
import { Home, Calendar, Settings, LogOut } from 'lucide-react'

export function BottomNav() {
  const { currentScreen, setScreen, logout } = useApp()

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Inicio' },
    { id: 'appointments', icon: Calendar, label: 'Citas' },
    { id: 'settings', icon: Settings, label: 'Ajustes' },
  ] as const

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 pb-safe">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = currentScreen === item.id
          return (
            <button
              key={item.id}
              onClick={() => item.id !== 'settings' && setScreen(item.id as typeof currentScreen)}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors ${
                isActive 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
        <button
          onClick={logout}
          className="flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors text-muted-foreground hover:text-destructive"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-xs font-medium">Salir</span>
        </button>
      </div>
    </nav>
  )
}

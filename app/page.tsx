import { AppProvider } from '@/lib/app-context'
import { PetVaultApp } from '@/components/pet-vault-app'

export default function Home() {
  return (
    <AppProvider>
      <PetVaultApp />
    </AppProvider>
  )
}

import type { Metadata } from 'next'
import { ComingSoonPage } from '@/components/coming-soon'

export const metadata: Metadata = {
  title: 'Privacidade | Mercado Semilivre',
}

export default function PrivacidadePage() {
  return (
    <ComingSoonPage
      title="Política de Privacidade"
      description="Estamos redigindo a política completa de tratamento de dados. Enquanto isso, seus dados de cadastro e compra continuam protegidos e usados apenas para processar seus pedidos."
    />
  )
}

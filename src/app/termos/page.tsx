import type { Metadata } from 'next'
import { ComingSoonPage } from '@/components/coming-soon'

export const metadata: Metadata = {
  title: 'Termos de Uso | Mercado Semilivre',
}

export default function TermosPage() {
  return (
    <ComingSoonPage
      title="Termos de Uso"
      description="O regulamento completo de compra, venda e uso da plataforma está sendo finalizado. Dúvidas urgentes sobre uma compra específica? Consulte a Central de Ajuda."
    />
  )
}

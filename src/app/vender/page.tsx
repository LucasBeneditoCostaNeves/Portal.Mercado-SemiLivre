import type { Metadata } from 'next'
import { ComingSoonPage } from '@/components/coming-soon'

export const metadata: Metadata = {
  title: 'Vender no Mercado Semilivre',
}

export default function VenderPage() {
  return (
    <ComingSoonPage
      title="Venda no Mercado Semilivre"
      description="O cadastro de novos vendedores e o painel de fornecedor estão em desenvolvimento. Já tem uma loja com a gente? Acesse o painel de fornecedor pela sua conta."
    />
  )
}

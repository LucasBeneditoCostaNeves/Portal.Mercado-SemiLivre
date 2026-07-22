import type { Metadata } from 'next'
import { ChevronDown } from 'lucide-react'
import Navbar from '@/app/(home)/_components/navbar'

export const metadata: Metadata = {
  title: 'Ajuda | Mercado Semilivre',
}

const faqs = [
  {
    question: 'Como funciona o frete grátis?',
    answer:
      'Produtos marcados com "Frete grátis" não têm custo de entrega para todo o Brasil. O selo aparece no card do produto e na página de detalhes antes da compra, sem letras miúdas.',
  },
  {
    question: 'Como faço para trocar ou devolver um produto?',
    answer:
      'Você tem até 7 dias corridos após o recebimento para solicitar troca ou devolução, direto pela página "Meus pedidos". O reembolso é feito no mesmo meio de pagamento usado na compra.',
  },
  {
    question: 'Quais formas de pagamento vocês aceitam?',
    answer:
      'Cartão de crédito parcelado em até 12x sem juros, cartão de débito, Pix e saldo em conta via Mercado Pago. Todas as opções aparecem no checkout antes da confirmação.',
  },
  {
    question: 'Como acompanho meu pedido?',
    answer:
      'Assim que a compra é confirmada, o pedido aparece em "Meus pedidos" com status atualizado a cada etapa: preparação, envio e entrega.',
  },
  {
    question: 'Esqueci minha senha, e agora?',
    answer:
      'Na tela de login, use o link "Esqueci minha senha" para receber um e-mail com instruções de redefinição. O link expira em 1 hora por segurança.',
  },
  {
    question: 'Como falo com o vendedor de um produto?',
    answer:
      'Na página do produto, a seção de informações do vendedor mostra o nome da loja e o selo de "Vendedor verificado". O contato direto abre a partir dali.',
  },
]

export default function AjudaPage() {
  return (
    <div className="flex flex-col min-h-full bg-[var(--color-bg-primary)]">
      <Navbar />
      <main className="flex-1 px-6 py-10 max-w-[720px] mx-auto w-full flex flex-col gap-6">
        <div className="text-center flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Central de Ajuda
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Perguntas frequentes sobre frete, trocas, pagamento e sua conta.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl px-4 py-3.5 open:pb-4"
            >
              <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-sm font-medium text-[var(--color-text-primary)] marker:content-none">
                {faq.question}
                <ChevronDown
                  size={16}
                  className="text-[var(--color-text-tertiary)] transition-transform group-open:rotate-180 shrink-0"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mt-2">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </main>
    </div>
  )
}

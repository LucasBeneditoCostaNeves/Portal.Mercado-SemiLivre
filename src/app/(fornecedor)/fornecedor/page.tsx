import Link from 'next/link'
import {
  BarChart3,
  ClipboardList,
  HelpCircle,
  Package,
  Store,
  Ticket,
} from 'lucide-react'
import { PageHeader } from '../_components/seller-shell'

const links = [
  {
    href: '/fornecedor/vendas',
    icon: BarChart3,
    title: 'Minhas Vendas',
    description: 'Acompanhe faturamento e produtos mais vendidos.',
  },
  {
    href: '/fornecedor/pedidos',
    icon: ClipboardList,
    title: 'Pedidos recebidos',
    description: 'Gerencie a produção e o envio dos itens vendidos.',
  },
  {
    href: '/fornecedor/produtos',
    icon: Package,
    title: 'Meus Produtos',
    description: 'Crie e gerencie os anúncios da sua loja.',
  },
  {
    href: '/fornecedor/solicitacoes',
    icon: HelpCircle,
    title: 'Solicitações',
    description: 'Responda perguntas de clientes sobre seus produtos.',
  },
  {
    href: '/fornecedor/cupons',
    icon: Ticket,
    title: 'Meus Cupons',
    description: 'Crie descontos para atrair mais compradores.',
  },
]

export default function FornecedorHomePage() {
  return (
    <>
      <PageHeader
        title="Painel do fornecedor"
        description="Gerencie seus produtos, solicitações e cupons"
        icon={
          <Store
            size={20}
            className="text-[var(--color-brand-dark)]"
            aria-hidden="true"
          />
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {links.map(({ href, icon: Icon, title, description }) => (
          <Link
            key={href}
            href={href}
            className="press-feedback flex flex-col gap-3 p-5 bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl hover:shadow-lg hover:-translate-y-1 hover:border-[var(--color-brand-dark)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-brand)]/15">
              <Icon
                size={20}
                className="text-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
            </span>
            <div>
              <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                {title}
              </p>
              <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                {description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

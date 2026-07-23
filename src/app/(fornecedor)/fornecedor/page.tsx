import Link from 'next/link'
import { BarChart3, HelpCircle, Package, Store, Ticket } from 'lucide-react'

const links = [
  {
    href: '/fornecedor/vendas',
    icon: BarChart3,
    title: 'Minhas Vendas',
    description: 'Acompanhe faturamento e produtos mais vendidos.',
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
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-3 mb-8">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-brand)] shrink-0">
            <Store
              size={20}
              className="text-[var(--color-brand-dark)]"
              aria-hidden="true"
            />
          </span>
          <div>
            <h1 className="text-xl font-bold text-[var(--color-text-primary)] leading-tight">
              Painel do fornecedor
            </h1>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Gerencie seus produtos, solicitações e cupons
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {links.map(({ href, icon: Icon, title, description }) => (
            <Link
              key={href}
              href={href}
              className="press-feedback flex flex-col gap-3 p-5 bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl hover:shadow-lg hover:border-[var(--color-brand-dark)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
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
      </main>
    </div>
  )
}

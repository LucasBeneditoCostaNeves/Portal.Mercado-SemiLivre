import Link from 'next/link'

type Category = {
  label: string
  href: string
}

const categories: Category[] = [
  { label: 'Ofertas do dia', href: '/c/bestsellers' },
  { label: 'Supermercado', href: '/buscar?q=supermercado' },
  { label: 'Moda', href: '/buscar?q=moda' },
  { label: 'Eletrônicos', href: '/buscar?q=eletrônicos' },
  { label: 'Celulares', href: '/buscar?q=celular' },
  { label: 'Casa e jardim', href: '/buscar?q=casa' },
  { label: 'Esportes', href: '/buscar?q=esportes' },
  { label: 'Automotivo', href: '/buscar?q=automotivo' },
  { label: 'Saúde e beleza', href: '/buscar?q=beleza' },
  { label: 'Brinquedos', href: '/buscar?q=brinquedos' },
]

export default function Subnav() {
  return (
    <nav
      className="bg-[var(--color-brand-dark)] overflow-x-auto scrollbar-none"
      aria-label="Navegação de categorias"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-1.5 flex gap-1">
        {categories.map((cat) => (
          <Link
            key={cat.label}
            href={cat.href}
            className="text-white/85 text-xs whitespace-nowrap px-3 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-brand)]"
          >
            {cat.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}

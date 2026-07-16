import Link from 'next/link'

const footerLinks = [
  { label: 'Privacidade', href: '/privacidade' },
  { label: 'Termos', href: '/termos' },
  { label: 'Ajuda', href: '/ajuda' },
  { label: 'Vender', href: '/vender' },
]

export default function HomeFooter() {
  return (
    <footer className="bg-[var(--color-brand-dark)] px-4 lg:px-6 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
      <span className="text-[11px] text-white/60">
        © 2026 Mercado Semilivre — projeto de estudo
      </span>
      <nav className="flex gap-4" aria-label="Links institucionais">
        {footerLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-[11px] text-white/60 hover:text-white/90 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-brand-dark)] focus-visible:ring-[var(--color-brand)]"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  )
}

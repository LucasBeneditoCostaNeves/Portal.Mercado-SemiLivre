import Link from 'next/link'
import { Icon, type IconName } from '@/components/ui/icon'

const promoCards = [
  {
    id: 'mercado-pago',
    variant: 'yellow' as const,
    icons: ['shield-check', 'credit-card'] as IconName[],
    title: 'Mercado Pago',
    description:
      'Pague com segurança, parcelado em até 12x sem juros e com proteção total nas suas compras.',
    // No dedicated Mercado Pago info page exists yet — card stays informational
    // rather than linking a CTA to nowhere.
    cta: null,
    href: null,
  },
  {
    id: 'entrega-full',
    variant: 'blue' as const,
    icons: ['truck-delivery', 'clock'] as IconName[],
    title: 'Entrega Full',
    description:
      'Produtos com o selo Full chegam em até 24h diretamente dos nossos centros de distribuição.',
    cta: 'Ver produtos Full',
    href: '/c/bestsellers?freeShipping=true',
  },
]

const variantStyles = {
  yellow: {
    card: 'bg-[var(--color-bg-secondary)] border border-[var(--color-border)]',
    title: 'text-[var(--color-text-primary)]',
    description: 'text-[var(--color-text-secondary)]',
    iconWrapper: 'bg-[var(--color-brand)]',
    icon: 'text-[var(--color-brand-dark)]',
    btn: 'bg-[var(--color-brand-dark)] text-[var(--color-brand)]',
  },
  blue: {
    card: 'bg-[var(--color-brand-dark)]',
    title: 'text-white',
    description: 'text-white/75',
    iconWrapper: 'bg-white/15',
    icon: 'text-[var(--color-brand)]',
    btn: 'bg-[var(--color-brand)] text-zinc-900',
  },
}

export default function PromoRow() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      {promoCards.map((card) => {
        const styles = variantStyles[card.variant]
        return (
          <div
            key={card.id}
            className={`${styles.card} rounded-xl p-5 flex flex-col gap-3`}
          >
            <div className="flex gap-2">
              {card.icons.map((icon) => (
                <div
                  key={icon}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${styles.iconWrapper}`}
                >
                  <Icon
                    name={icon}
                    className={`text-base ${styles.icon}`}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
            <h3 className={`text-base font-medium ${styles.title}`}>
              {card.title}
            </h3>
            <p className={`text-xs leading-relaxed ${styles.description}`}>
              {card.description}
            </p>
            {card.href && (
              <Link
                href={card.href}
                className={`press-feedback ${styles.btn} text-xs font-medium px-4 py-2 rounded-lg w-fit flex items-center gap-1.5 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]`}
              >
                {card.cta}
                <Icon
                  name="arrow-right"
                  className="text-xs"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        )
      })}
    </div>
  )
}

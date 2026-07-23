type Props = {
  active: boolean
}

export function CouponStatusBadge({ active }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        active
          ? 'bg-[var(--color-success-text)]/15 text-[var(--color-success-text)]'
          : 'bg-[var(--color-bg-elevated)] text-[var(--color-text-tertiary)]'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          active ? 'bg-[var(--color-success-text)]' : 'bg-[var(--color-text-tertiary)]'
        }`}
        aria-hidden="true"
      />
      {active ? 'Ativo' : 'Inativo'}
    </span>
  )
}

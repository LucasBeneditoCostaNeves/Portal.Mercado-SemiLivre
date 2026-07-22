import Image from 'next/image'
import Link from 'next/link'
import { Icon, isIconName } from '@/components/ui/icon'
import { Department } from '@/domain/catalog/types'

const FALLBACK_ICON = 'tag'

function resolveDepartmentIcon(icon: string) {
  const normalized = icon.replace(/^ti-/, '')
  return isIconName(normalized) ? normalized : FALLBACK_ICON
}

const departmentImages: Record<string, string> = {
  Beauty: '/maquiagem.png',
  Fragrances: '/perfume.png',
  Furniture: '/cadeira.png',
  Groceries: '/fruteira.png',
  Laptops: '/laptop.png',
  Smartphones: '/smartphone.png',
  'Sports-accessories': '/treino.png',
  'Mobile-accessories': '/gadgets.avif',
  'Mens-watches': '/relogio.webp',
}

export default function DepartmentsGrid({
  departments,
}: {
  departments: Department[]
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
      {departments.map((dept) => {
        const image = departmentImages[dept.label]
        return (
          <Link
            key={dept.id}
            href={`/c/${dept.id}`}
            className="bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl px-2 py-3.5 flex flex-col items-center gap-2 hover:border-[var(--color-bg-elevated)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
          >
            <div
              className={`w-10 h-10 rounded-full overflow-hidden flex items-center justify-center ${image ? '' : 'bg-[var(--color-brand)]'}`}
            >
              {image ? (
                <Image
                  src={image}
                  alt={dept.label}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Icon
                  name={resolveDepartmentIcon(dept.icon)}
                  className="text-xl text-[var(--color-brand-dark)]"
                  aria-hidden="true"
                />
              )}
            </div>
            <span className="text-xs text-[var(--color-text-secondary)] text-center leading-tight">
              {dept.label}
            </span>
          </Link>
        )
      })}
    </div>
  )
}

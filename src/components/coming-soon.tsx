import Navbar from '@/app/(home)/_components/navbar'

type Props = {
  title: string
  description: string
}

export function ComingSoonPage({ title, description }: Props) {
  return (
    <div className="flex flex-col min-h-full bg-[var(--color-bg-primary)]">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center text-center gap-2 px-6 py-20">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          {title}
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] max-w-[420px]">
          {description}
        </p>
      </main>
    </div>
  )
}

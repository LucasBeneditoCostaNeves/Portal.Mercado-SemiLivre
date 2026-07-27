'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Heart } from 'lucide-react'
import { toast } from 'react-toastify'
import { useSession } from '@/contexts/session-context'
import { addFavoriteAction, removeFavoriteAction } from '@/actions/favorites'

type Size = 'sm' | 'md' | 'lg'

type Props = {
  productId: string
  initialIsFavorite?: boolean
  initialFavoriteId?: string | null
  size?: Size
  className?: string
}

const sizeMap: Record<Size, number> = {
  sm: 16,
  md: 22,
  lg: 28,
}

export default function FavoriteButton({
  productId,
  initialIsFavorite = false,
  initialFavoriteId = null,
  size = 'md',
  className = '',
}: Props) {
  const token = useSession()
  const router = useRouter()
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite)
  const [favoriteId, setFavoriteId] = useState(initialFavoriteId)
  const [isPending, setIsPending] = useState(false)

  useEffect(() => {
    setIsFavorite(initialIsFavorite)
    setFavoriteId(initialFavoriteId)
  }, [initialIsFavorite, initialFavoriteId])

  async function handleClick(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()

    if (!token) {
      router.push('/login')
      return
    }

    if (isPending) return
    setIsPending(true)

    if (isFavorite && favoriteId) {
      setIsFavorite(false)
      try {
        await removeFavoriteAction(favoriteId)
        setFavoriteId(null)
        router.refresh()
      } catch (err) {
        console.error('[FavoriteButton] removeFavorite failed:', err)
        setIsFavorite(true)
        toast.error('Não foi possível remover dos favoritos agora.')
      }
    } else {
      setIsFavorite(true)
      try {
        const { id } = await addFavoriteAction(productId)
        setFavoriteId(id)
        router.refresh()
      } catch (err) {
        console.error('[FavoriteButton] addFavorite failed:', err)
        setIsFavorite(false)
        toast.error('Não foi possível adicionar aos favoritos agora.')
      }
    }

    setIsPending(false)
  }

  const size_ = sizeMap[size]

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      aria-label={
        isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
      }
      className={`flex items-center justify-center disabled:opacity-50 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)] ${className}`}
    >
      <Heart
        key={isFavorite ? 'on' : 'off'}
        size={size_}
        aria-hidden="true"
        strokeWidth={2}
        className={`text-red-600 transition-[fill,transform] duration-200 ${
          isFavorite
            ? 'scale-110 animate-favorite-pop'
            : 'scale-100 hover:scale-105'
        }`}
        fill={isFavorite ? 'currentColor' : 'none'}
      />
    </button>
  )
}

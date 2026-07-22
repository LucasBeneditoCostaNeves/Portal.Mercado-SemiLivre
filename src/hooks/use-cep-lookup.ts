'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { getAddressByCep } from '@/services/cep.service'
import type { CepResult } from '@/types/cep'

const DEBOUNCE_MS = 300
const CEP_DIGITS = 8

const NOT_FOUND_MESSAGE = 'CEP não encontrado'
const FETCH_FAILED_MESSAGE =
  'Não foi possível buscar o CEP, preencha manualmente'

type CepFoundData = Extract<CepResult, { found: true }>

export function useCepLookup(onFound: (data: CepFoundData) => void) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onFoundRef = useRef(onFound)

  useEffect(() => {
    onFoundRef.current = onFound
  }, [onFound])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const lookup = useCallback((cep: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    const digits = cep.replace(/\D/g, '')
    if (digits.length !== CEP_DIGITS) {
      setError(null)
      return
    }

    timeoutRef.current = setTimeout(async () => {
      setLoading(true)
      setError(null)

      try {
        const result = await getAddressByCep(digits)

        if (!result.found) {
          setError(NOT_FOUND_MESSAGE)
        } else {
          onFoundRef.current(result)
        }
      } catch {
        setError(FETCH_FAILED_MESSAGE)
      } finally {
        setLoading(false)
      }
    }, DEBOUNCE_MS)
  }, [])

  return { lookup, loading, error }
}

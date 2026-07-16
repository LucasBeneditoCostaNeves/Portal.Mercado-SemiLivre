'use client'

import { useEffect } from 'react'
import { toast } from 'react-toastify'

type Props = {
  failed: boolean
  message: string
}

export function LoadErrorToast({ failed, message }: Props) {
  useEffect(() => {
    if (failed) toast.error(message)
    // Fire once per page load when the failure is known; not on every re-render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failed])

  return null
}

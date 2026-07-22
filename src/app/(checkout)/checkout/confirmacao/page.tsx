import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { CheckoutStepper } from '@/app/(checkout)/_components/checkout-stepper'
import { OrderConfirmation } from './_components/order-confirmation'

type Props = {
  searchParams: Promise<{ session_id?: string }>
}

export default async function CheckoutConfirmationPage({ searchParams }: Props) {
  const token = await getSession()
  if (!token) redirect('/login')

  const { session_id: sessionId } = await searchParams
  if (!sessionId) redirect('/')

  return (
    <main className="max-w-xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-8">
      <div className="flex justify-center">
        <CheckoutStepper currentStep="confirmation" />
      </div>

      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">
          Confirmação do pedido
        </h1>
      </div>

      <OrderConfirmation sessionId={sessionId} />
    </main>
  )
}

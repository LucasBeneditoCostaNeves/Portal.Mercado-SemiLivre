import Image from 'next/image'
import { Megaphone, LineChart, Wallet } from 'lucide-react'

const STATS = [
  {
    icon: <Megaphone className="w-5 h-5" aria-hidden="true" />,
    title: 'Anuncie em minutos',
    subtitle: 'Publique seus produtos e alcance milhões de compradores',
  },
  {
    icon: <LineChart className="w-5 h-5" aria-hidden="true" />,
    title: 'Acompanhe suas vendas',
    subtitle: 'Faturamento, pedidos e itens mais vendidos em um só painel',
  },
  {
    icon: <Wallet className="w-5 h-5" aria-hidden="true" />,
    title: 'Gerencie sua loja',
    subtitle: 'Cupons, estoque e perguntas de clientes sob controle',
  },
] as const

export function SellerMarketingPanel() {
  return (
    <div className="relative flex flex-col justify-between w-full h-full p-10 xl:p-14">
      <Image
        src="/logo-mercadoSemilivre.png"
        alt="Mercado Semilivre"
        width={173}
        height={58}
        priority
        style={{ height: 'auto' }}
        className="absolute top-10 left-10 xl:top-14 xl:left-0 rounded-xl"
      />

      <div className="flex flex-col gap-6">
        <div>
          <h2 className="xl:text-5xl font-bold text-gray-900 leading-tight mt-35">
            Venda no Mercado Semilivre
          </h2>
          <p className="mt-3 text-[#3a3a5c] text-sm leading-relaxed max-w-xs">
            Transforme sua loja em um negócio online. Crie sua conta de
            fornecedor e comece a vender para todo o Brasil.
          </p>
        </div>

        <ul className="flex flex-col gap-4">
          {STATS.map(({ icon, title, subtitle }) => (
            <li key={title} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#2D3277]/10 flex items-center justify-center shrink-0 text-[#2D3277]">
                {icon}
              </div>
              <div>
                <p className="text-sm font-medium text-[#1a1a2e]">{title}</p>
                <span className="text-xs text-[#3a3a5c]">{subtitle}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-[#3a3a5c]">
        Cadastro gratuito · Sem mensalidade para começar
      </p>
    </div>
  )
}

import Image from 'next/image'

export function SellerMobileBanner() {
  return (
    <div className="bg-[var(--color-brand)] px-6 pt-0 pb-8 lg:hidden">
      <Image
        src="/logo-vertical-mercado-semilivre.png"
        alt="Mercado Semilivre"
        width={220}
        height={100}
        priority
        style={{ height: 'auto' }}
        className="mb-1 -ml-8"
      />
      <h2 className="text-2xl font-bold text-[#1a1f6e] leading-snug mb-2 max-w-[270px]">
        Venda no Mercado Semilivre
      </h2>
      <p className="text-sm text-[#1a1f6e]">
        Crie sua conta de fornecedor e comece a vender para todo o Brasil.
      </p>
    </div>
  )
}

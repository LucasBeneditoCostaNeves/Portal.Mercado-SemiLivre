import Navbar from './(home)/_components/navbar'
import Subnav from './(home)/_components/subnav'
import HeroBanner from './(home)/_components/hero-banner'
import DepartmentsGrid from './(home)/_components/departments-grid'
import ProductsSection from './(home)/_components/products-section'
import PromoRow from './(home)/_components/promo-row'
import HomeFooter from './(home)/_components/home-footer'
import SectionHeader from './(home)/_components/section-header'
import {
  getBestsellers,
  getDepartments,
  getRecommended,
} from '@/services/catalog.service'
import { getFavoritesMapWithStatus } from '@/services/favorites.service'
import { getSession } from '@/lib/session'
import { LoadErrorToast } from '@/components/load-error-toast'

export default async function Home() {
  const token = (await getSession()) ?? null

  const [bestsellers, recommended, departments, favoritesResult] =
    await Promise.all([
      getBestsellers(10),
      getRecommended(10),
      getDepartments(),
      token
        ? getFavoritesMapWithStatus(token)
        : Promise.resolve({ map: {}, failed: false }),
    ])
  const { map: favoritesMap, failed: favoritesFailed } = favoritesResult

  return (
    <div className="flex flex-col min-h-full bg-[var(--color-bg-primary)]">
      <LoadErrorToast
        failed={favoritesFailed}
        message="Não foi possível carregar seus favoritos agora."
      />
      <Navbar />
      <Subnav />

      <main className="flex-1 flex flex-col px-6 lg:px-4 py-5 pb-12 max-w-[1200px] mx-auto w-full">
        <h1 className="sr-only">Mercado Semilivre</h1>
        <HeroBanner />

        <section className="mt-5">
          <SectionHeader title="Departamentos" />
          <DepartmentsGrid departments={departments} />
        </section>

        <div className="mt-10 lg:mt-14">
          <ProductsSection
            title="Mais vendidos"
            products={bestsellers}
            href="/c/bestsellers"
            favoritesMap={favoritesMap}
          />
        </div>

        <div className="mt-8">
          <PromoRow />
        </div>

        <div className="mt-10 lg:mt-14">
          <ProductsSection
            title="Recomendados para você"
            products={recommended}
            href="/c/recommended"
            linkLabel="Ver mais"
            favoritesMap={favoritesMap}
          />
        </div>
      </main>

      <HomeFooter />
    </div>
  )
}

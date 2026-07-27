'use client'

import { useActionState, useState } from 'react'
import { createProductAction, type CreateProductFormState } from '../actions'
import type { Brand, ProductCategory } from '@/types/product-management'

const INITIAL_STATE: CreateProductFormState = {}

type Props = {
  categories: ProductCategory[]
  brands: Brand[]
}

const fieldClass =
  'w-full px-4 py-3 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-dark)] transition'
const labelClass = 'text-sm text-[var(--color-text-secondary)]'

export function ProductCreateForm({ categories, brands }: Props) {
  const [state, formAction] = useActionState(createProductAction, INITIAL_STATE)
  const [creatingBrand, setCreatingBrand] = useState(false)

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-4">
        <legend className="text-sm font-semibold text-[var(--color-text-primary)] mb-1">
          Dados do produto
        </legend>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="title" className={labelClass}>
            Título do produto
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            placeholder="Ex: Smartphone Galaxy A55 128GB"
            className={fieldClass}
          />
          {state.errors?.title && (
            <p className="text-xs text-[var(--color-danger-text)]">
              {state.errors.title[0]}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="category_product_id" className={labelClass}>
              Categoria
            </label>
            <select
              id="category_product_id"
              name="category_product_id"
              required
              className={fieldClass}
            >
              <option value="">Selecione...</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {state.errors?.category_product_id && (
              <p className="text-xs text-[var(--color-danger-text)]">
                {state.errors.category_product_id[0]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="brand_id" className={labelClass}>
              Marca
            </label>
            {creatingBrand ? (
              <div className="flex gap-2">
                <input
                  id="newBrandName"
                  name="newBrandName"
                  type="text"
                  placeholder="Nome da nova marca"
                  className={fieldClass}
                />
                <button
                  type="button"
                  onClick={() => setCreatingBrand(false)}
                  className="px-3 text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] shrink-0"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <select id="brand_id" name="brand_id" className={fieldClass}>
                  <option value="">Selecione...</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setCreatingBrand(true)}
                  className="px-3 text-xs text-[var(--color-brand-dark)] hover:underline shrink-0"
                >
                  + Nova
                </button>
              </div>
            )}
            {state.errors?.brand_id && (
              <p className="text-xs text-[var(--color-danger-text)]">
                {state.errors.brand_id[0]}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="warrantyInformation" className={labelClass}>
            Garantia
          </label>
          <input
            id="warrantyInformation"
            name="warrantyInformation"
            type="text"
            required
            placeholder="Ex: 12 meses de garantia do fabricante"
            className={fieldClass}
          />
          {state.errors?.warrantyInformation && (
            <p className="text-xs text-[var(--color-danger-text)]">
              {state.errors.warrantyInformation[0]}
            </p>
          )}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-4 pt-2 border-t border-[var(--color-border)]">
        <legend className="text-sm font-semibold text-[var(--color-text-primary)] mb-1 pt-4">
          Primeira variação
        </legend>
        <p className="text-xs text-[var(--color-text-secondary)] -mt-2">
          Todo produto precisa de ao menos uma variação (ex: cor, tamanho). Você
          pode adicionar imagens e mais variações depois de criar o anúncio.
        </p>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="variationTitle" className={labelClass}>
            Título da variação
          </label>
          <input
            id="variationTitle"
            name="variationTitle"
            type="text"
            required
            placeholder="Ex: Preto 128GB"
            className={fieldClass}
          />
          {state.errors?.variationTitle && (
            <p className="text-xs text-[var(--color-danger-text)]">
              {state.errors.variationTitle[0]}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="variationDescription" className={labelClass}>
            Descrição
          </label>
          <textarea
            id="variationDescription"
            name="variationDescription"
            required
            rows={3}
            placeholder="Descreva as características desta variação"
            className={fieldClass}
          />
          {state.errors?.variationDescription && (
            <p className="text-xs text-[var(--color-danger-text)]">
              {state.errors.variationDescription[0]}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="variationPrice" className={labelClass}>
              Preço (R$)
            </label>
            <input
              id="variationPrice"
              name="variationPrice"
              type="number"
              required
              min={0}
              step={0.01}
              placeholder="1299.90"
              className={fieldClass}
            />
            {state.errors?.variationPrice && (
              <p className="text-xs text-[var(--color-danger-text)]">
                {state.errors.variationPrice[0]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="variationQuantity" className={labelClass}>
              Estoque
            </label>
            <input
              id="variationQuantity"
              name="variationQuantity"
              type="number"
              required
              min={0}
              step={1}
              placeholder="10"
              className={fieldClass}
            />
            {state.errors?.variationQuantity && (
              <p className="text-xs text-[var(--color-danger-text)]">
                {state.errors.variationQuantity[0]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="variationDiscount" className={labelClass}>
              Desconto (%)
            </label>
            <input
              id="variationDiscount"
              name="variationDiscount"
              type="number"
              min={0}
              max={100}
              step={1}
              placeholder="0"
              className={fieldClass}
            />
          </div>
        </div>
      </fieldset>

      {state.message && (
        <p
          role="alert"
          className="text-sm text-[var(--color-danger-text)] text-center"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        className="press-feedback w-full py-3.5 rounded-xl bg-[var(--color-brand-dark)] text-white font-bold text-sm hover:brightness-110 hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
      >
        Criar Produto
      </button>
    </form>
  )
}

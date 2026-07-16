## 1. Tipos e Contratos

- [x] 1.1 Criar `src/types/coupon.ts` com types: `CouponScope`, `CouponDiscountType`, `Coupon`, `CouponValidateRequest`, `CouponValidateResponse`, `CouponUsage`
- [x] 1.2 Criar `src/app/(home)/_data/mock-coupons.ts` com cupons mock para desenvolvimento (um global de admin, um de seller, um de produto específico)

## 2. Service de Cupons

- [x] 2.1 Criar `src/services/coupon.service.ts` com `validateCoupon(code, cartItems)`, `createCoupon(data)`, `listCoupons(filters)`, `updateCoupon(id, data)`, `deleteCoupon(id)`
- [x] 2.2 Implementar hierarquia de prioridade no `validateCoupon`: retornar o desconto do cupom de maior prioridade (Admin Global > Admin Produto > Seller Global > Seller Produto)

## 3. Integração no Carrinho

- [x] 3.1 Adicionar `applyCouponAction(code: string)` e `removeCouponAction()` em `src/app/(home)/carrinho/actions.ts`
- [x] 3.2 Criar componente `CouponField` em `src/components/coupon-field.tsx` — campo de texto + botão "Aplicar", estado de loading, exibição de erro inline, badge com "Remover" quando cupom ativo
- [x] 3.3 Integrar `CouponField` na página do carrinho (`src/app/(home)/carrinho/page.tsx`) acima do painel de resumo
- [x] 3.4 Atualizar o painel de resumo do carrinho para exibir linha "Cupom (<código>)" com desconto quando `appliedCoupon` estiver no estado

## 4. Painel do Fornecedor

- [x] 4.1 Criar route group `src/app/(fornecedor)/` com `layout.tsx` que verifica role `seller` na sessão e redireciona para `/login` se não autenticado
- [x] 4.2 Criar página `src/app/(fornecedor)/cupons/page.tsx` (Server Component) que lista cupons do fornecedor autenticado via `coupon.service.ts`
- [x] 4.3 Criar componente `CouponForm` em `src/app/(fornecedor)/cupons/_components/coupon-form.tsx` com campos: código, tipo de desconto, valor, escopo (`seller` | `product`), produto (select — quando escopo = `product`), datas, limites
- [x] 4.4 Criar Server Actions para criar, editar e desativar cupom em `src/app/(fornecedor)/cupons/actions.ts`
- [x] 4.5 Criar página de criação/edição `src/app/(fornecedor)/cupons/[id]/page.tsx` usando `CouponForm`

## 5. Painel Admin

- [x] 5.1 Criar route group `src/app/(admin)/` com `layout.tsx` que verifica role `admin` na sessão e redireciona para `/login` se não autenticado
- [x] 5.2 Criar página `src/app/(admin)/cupons/page.tsx` (Server Component) que lista todos os cupons da plataforma com filtros de escopo e seller
- [x] 5.3 Criar Server Actions para criar, editar e desativar cupom em `src/app/(admin)/cupons/actions.ts` — inclui escopo `global`
- [x] 5.4 Reutilizar `CouponForm` no painel admin, habilitando opção de escopo `global` apenas para admins
- [x] 5.5 Criar página de criação/edição `src/app/(admin)/cupons/[id]/page.tsx`

## 6. Integração no Checkout

- [ ] 6.1 Passar `couponCode` no payload do pedido ao finalizar compra (coordenar com `stripe-checkout-integration` change)
- [ ] 6.2 Garantir que `CouponValidateResponse` retornado na validação final do checkout substitui qualquer pré-visualização do portal

## 1. Modelo de dados

- [x] 1.1 Criado model Prisma `Coupon` (`code` único, `discountType`/`scope`/`createdByRole` como enums, demais campos conforme design)
- [x] 1.2 Criado model Prisma `CouponUsage` (`couponId`, `userId`, `orderId`, `discountApplied`, `usedAt`)
- [x] 1.3 Migration `20260722201307_add_coupon_and_coupon_usage` criada e aplicada no banco local

## 2. Módulo coupon — CRUD

- [x] 2.1 Criado `CouponService` (padrão leve, Prisma direto) com `create`, `findMany`, `update`, ownership check
- [x] 2.2 Criado `CouponController` (`POST/GET /coupons`, `PATCH /coupons/:id`) protegido por `SellerOrAdminProfileGuard` (novo guard que aceita fornecedor OU admin)
- [x] 2.3 `code` normalizado (uppercase + trim) no `CouponService`, independente do que o client envie
- [x] 2.4 Fornecedor bloqueado de criar cupom `global` (403) e de criar cupom `product` em produto de outro fornecedor (403, via `assertProductOwnership`)

## 3. Validação de cupom no carrinho

- [x] 3.1 `POST /coupons/validate` — checa existência, `isActive`, janela de validade, `usageLimit` e `usageLimitPerUser`
- [x] 3.2 Itens aplicáveis resolvidos por escopo (`global`/`seller`/`product`); erro "Cupom não aplicável aos itens deste carrinho" quando nenhum item casa
- [x] 3.3 `discountAmount` calculado (percentual/fixo), respeitando `minOrderValue` e `maxDiscountValue`, e limitado ao subtotal
- [x] 3.4 Retorno no formato exato de `CouponValidateResponse`

## 4. Integração com checkout e registro de uso

- [x] 4.1 `couponCode` opcional adicionado ao schema/DTO de `POST /orders/checkout-session`
- [x] 4.2 `OrderService.createCheckoutSession` revalida o cupom via `CouponService.validate` antes de criar a sessão; cupom inválido bloqueia o checkout com erro antes de qualquer cobrança
- [x] 4.3 `couponCode`/`discountAmount` persistidos na metadata da sessão Stripe (única forma de estado "pendente" que o fluxo já usa — mesmo padrão de `cartItemIds`/`shippingPrice` existente)
- [x] 4.4 `OrderService.createOrderFromSession` (chamado pelo webhook) registra `CouponUsage` via `CouponService.registerUsage`, dentro de uma transação Prisma que reconta usos e aborta silenciosamente se o limite foi atingido entre a validação e a confirmação
- [x] 4.5 `CouponUsage` só é criado dentro de `createOrderFromSession`, que só roda em `checkout.session.completed` com `payment_status: paid`; pedido cancelado/falho (`payment_intent.payment_failed`) nunca chama esse caminho

### 4a. Bugs encontrados após a verificação (reportados pelo usuário)

- [x] 4a.0 `PATCH /coupons/:id` retornava 400 "Validation failed" ao editar um cupom. Causa: a tela de edição reaproveita o mesmo `parseFormData`/`CouponForm` da criação e sempre reenvia o payload inteiro (`code`, `scope`, `createdByRole`, `createdById`, `sellerId` inclusive), mas `updateCouponBodySchema` era `.strict()` e só aceitava um subconjunto de campos. Corrigido trocando para `createCouponBodySchema.partial()` — aceita o mesmo formato completo, e `CouponService.update()` já ignorava os campos não editáveis (code/scope/ownership) mesmo antes da correção, então nenhuma lógica de negócio mudou.

### 4b. Bug pré-existente encontrado durante a verificação (fora do plano original)

- [x] 4b.1 `StripePaymentGateway` passava `product.thumbnail` direto como `images` do line item do Stripe. Stripe exige URL absoluta e rejeita (`Not a valid URL`) qualquer caminho relativo — e desde a feature de upload real de imagem (`area-do-fornecedor`), `thumbnail` pode ser `/uploads/products/...` (relativo). Isso já quebrava o checkout de qualquer produto com imagem enviada pelo fornecedor, mesmo sem cupom. Corrigido: só inclui `images` quando a URL já é absoluta (`/^https?:\/\//`), senão omite (Stripe simplesmente não mostra thumbnail).

## 5. Portal — ajuste no checkout

- [x] 5.1 `couponCode` adicionado a `CreateCheckoutSessionPayload`. Desvio do plano original (mais completo, não mais simples): o cupom aplicado no carrinho não tinha nenhuma forma de chegar até a página de pagamento — cada etapa do checkout (`carrinho → endereço → frete → pagamento`) já reconstrói a query string manualmente para a próxima etapa (`itens`, `addressId`, `shippingPrice` etc.), sem nenhum estado compartilhado entre elas. Implementado o mesmo padrão: `coupon` agora é propagado como query param por todas as 4 etapas (`cart-summary.tsx` → `endereco/page.tsx` + `address-list.tsx` → `frete/page.tsx` + `shipping-options.tsx` → `pagamento/page.tsx`), que revalida o cupom (`validateCoupon`) para exibir o desconto e envia `couponCode` no payload final.

## 6. Verificação

- [x] 6.1 Testado via API: fornecedor cria cupom seller de 10%, comprador com R$200 em carrinho valida e recebe `discountAmount: 20`
- [x] 6.2 Testado: fornecedor tentando criar cupom `global` → 403; fornecedor B tentando editar cupom de fornecedor A → 403
- [x] 6.3 Testado: cupom com `usageLimit: 1`, após um pedido pago, uma segunda validação retorna "Cupom esgotado"
- [x] 6.4 Testado ponta a ponta com webhook real do Stripe (evento sintético assinado com `stripe.webhooks.generateTestHeaderString`): sessão criada com metadata de cupom → webhook `checkout.session.completed` (paid) → pedido criado com `totalAmount` já descontado (150 + 15 frete − 15 desconto = 150) → `CouponUsage` registrado (`usedCount: 1`)
- [x] 6.5 `tsc --noEmit` limpo nos dois repos (só os 3 arquivos de spec pré-existentes já quebrados, não relacionados). `eslint src` no Portal sem nenhum erro novo. Telas `fornecedor/cupons`/`admin/cupons`/carrinho não precisaram de nenhuma mudança de código além do encadeamento do `coupon` nas 4 etapas do checkout (item 5.1)

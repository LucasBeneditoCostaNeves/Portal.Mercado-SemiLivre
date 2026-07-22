## 1. API (Mercado-SemiLivre.api) — Setup

- [x] 1.1 Instalar pacote `stripe` na API (`npm install stripe`)
- [x] 1.2 Adicionar variáveis de ambiente ao `.env`: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
- [x] 1.3 Criar `src/infra/http/modules/order/gateway/StripePaymentGateway.ts` com instância do Stripe SDK, seguindo o padrão de `MelhorEnvioShippingGateway.ts`

## 2. API — Modelo de Dados

- [x] 2.1 Criar `prisma/schema/order.prisma` com models `Order`, `OrderItem` e enum `OrderStatus` conforme design.md (D5)
- [x] 2.2 Executar `prisma migrate dev` e `prisma generate` na API

## 3. API — Módulo Order

- [x] 3.1 Criar `src/infra/http/modules/order/order.module.ts`, `order.controller.ts`, `order.service.ts`
- [x] 3.2 Implementar `POST /orders/checkout-session` (autenticado): recebe itens, `addressId`, dados de frete (`shippingCarrier`, `shippingService`, `shippingPrice`); monta `line_items` a partir dos itens + 1 item de frete; cria a Stripe Checkout Session
- [x] 3.3 Configurar `success_url` (`{PORTAL_URL}/checkout/confirmacao?session_id={CHECKOUT_SESSION_ID}`) e `cancel_url` (`{PORTAL_URL}/checkout/pagamento`)
- [x] 3.4 Adicionar `metadata` com `userId` e `cartItemIds` à session
- [x] 3.5 Adicionar schema de validação (`schemas/order.schemas.ts`) para o payload de `POST /orders/checkout-session`
- [x] 3.6 Retornar erro tratado (DomainException) se a chamada ao Stripe falhar

## 4. API — Webhook

- [x] 4.1 Configurar raw body para a rota `POST /orders/webhook/stripe` (bootstrap com `rawBody: true` ou middleware dedicado)
- [x] 4.2 Implementar `POST /orders/webhook/stripe` (rota pública, sem guard de auth)
- [x] 4.3 Validar assinatura com `stripe.webhooks.constructEvent()` usando `STRIPE_WEBHOOK_SECRET`; retornar HTTP 400 se inválida
- [x] 4.4 Processar `checkout.session.completed`: criar `Order` (status `PAID`) + `OrderItems` a partir dos metadados/line items; remover os `CartItem` correspondentes
- [x] 4.5 Processar `payment_intent.payment_failed`: localizar `Order` por `stripeSessionId` e atualizar `status` para `FAILED`
- [x] 4.6 Implementar idempotência: verificar se `stripeSessionId` já existe antes de criar `Order`
- [x] 4.7 Retornar HTTP 200 para eventos processados/ignorados

## 5. Portal — Service e Server Action

- [x] 5.1 Criar `src/services/checkout.service.ts` com `createCheckoutSession(token, payload)` chamando `POST /orders/checkout-session` via `authenticatedFetch`, seguindo o padrão de `shipping.service.ts`
- [x] 5.2 Criar Server Action em `src/app/(checkout)/checkout/pagamento/actions.ts` que chama `createCheckoutSession` e retorna a URL do Stripe para redirect no client

## 6. Portal — Página `/checkout/pagamento`

- [x] 6.1 Criar `src/app/(checkout)/checkout/pagamento/page.tsx` como Server Component, no padrão de `checkout/frete/page.tsx`
- [x] 6.2 Ler `addressId`, `shippingCarrier`, `shippingService`, `shippingDeliveryDays`, `shippingPrice`, `itens` da query string; redirecionar para `/checkout/frete` se faltar algum
- [x] 6.3 Redirecionar para `/login` se usuário não autenticado (mesmo guard das etapas anteriores)
- [x] 6.4 Exibir `CheckoutStepper` com `currentStep="payment"`
- [x] 6.5 Buscar itens do carrinho (`getCart`) e exibir resumo: itens, frete selecionado e total (itens + frete)
- [x] 6.6 Criar componente `PaymentSubmitButton` (Client Component) que chama a Server Action e redireciona (`window.location.href` ou `redirect`) para a URL do Stripe, com estado de loading
- [x] 6.7 Adicionar banner de modo teste com cartão `4242 4242 4242 4242`

## 7. Portal — Página `/checkout/confirmacao`

- [x] 7.1 Criar `src/app/(checkout)/checkout/confirmacao/page.tsx`
- [x] 7.2 Adicionar `getOrderBySessionId` em `checkout.service.ts` chamando um endpoint de consulta na API (ex: `GET /orders/by-session/:sessionId`)
- [x] 7.3 Exibir `CheckoutStepper` com `currentStep="confirmation"`
- [x] 7.4 Exibir resumo do pedido (número, itens, frete, total) quando o `Order` existir
- [x] 7.5 Implementar polling com retry (3 tentativas, 3s de intervalo) para pedidos ainda não processados
- [x] 7.6 Exibir mensagem de erro após esgotadas as tentativas de polling
- [x] 7.7 Adicionar link "Continuar comprando" para `/`

## 8. Antes de implementar

- [x] 8.1 Alinhar com o usuário se o change `simulate-payment-step` substitui, complementa ou é descartado em favor deste change, para evitar rotas/implementações conflitantes em `/checkout/pagamento` — resolvido: usuário optou por seguir com esta proposta (Stripe)

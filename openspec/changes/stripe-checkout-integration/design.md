## Context

O checkout já é um fluxo real de 4 etapas visíveis no `CheckoutStepper` (`Carrinho → Endereço → Frete → Pagamento → Confirmação`), com `checkout/endereco` (CRUD de endereço com CEP) e `checkout/frete` (cotação real via Melhor Envio, `quoteShipping`) já implementados. `ShippingOptions` já navega para `/checkout/pagamento` passando `addressId`, `shippingCarrier`, `shippingService`, `shippingDeliveryDays`, `shippingPrice` e `itens` via query string — essa rota é o gap que este change preenche.

O Portal (Next.js) é somente front-end: não tem Prisma nem banco. Toda persistência vive na API `Mercado-SemiLivre.api` (NestJS + Prisma/Postgres). O Portal chama a API por meio de services (`src/services/*.service.ts`) usando `authenticatedFetch`, a partir de Server Components/Server Actions — mesmo padrão de `cart.service.ts` e `shipping.service.ts`.

O projeto é de portfólio, rodando em modo teste. Nenhum pagamento real será processado.

## Goals / Non-Goals

**Goals:**
- Implementar `/checkout/pagamento` como o 4º passo real do stepper, recebendo itens + endereço + frete já selecionados
- Criar módulo `order` na API que gera uma Stripe Checkout Session com o total correto (itens + frete)
- Receber confirmação via webhook (na API) e persistir um `Order`
- Implementar `/checkout/confirmacao` como 5º passo do stepper

**Non-Goals:**
- Stripe Elements embutido (desnecessário para portfólio — Hosted Checkout já resolve)
- Reembolsos, disputas ou gestão pós-venda
- Notificações por e-mail ao usuário
- Refazer o fluxo de endereço/frete — ambos já estão implementados e apenas serão consumidos

## Decisions

### D1: Stripe Hosted Checkout vs. Stripe Elements

**Escolha:** Stripe Hosted Checkout (redirect).

**Rationale:** Hosted Checkout não requer coleta de dados de cartão no front-end, elimina PCI compliance no código e é igualmente valorizado em portfólio.

**Alternativa descartada:** Stripe Elements embutido — mais complexo, não agrega para o objetivo de portfólio.

---

### D2: Order, Checkout Session e Webhook vivem na API (NestJS), não no Portal

**Escolha:** Todo o código Stripe (criação de session, validação de webhook, persistência de `Order`) fica em um novo módulo `src/infra/http/modules/order/` na API, seguindo o mesmo padrão usado em `shipping` (`*.module.ts` + `*.controller.ts` + `*.service.ts`, com um `StripePaymentGateway` análogo ao `MelhorEnvioShippingGateway`).

**Rationale:** O Portal não tem banco nem Prisma — persistência de `Order` ali seria arquiteturalmente incorreta e divergente do resto do projeto (carrinho, endereço, frete e catálogo já são donos de dados só na API). O Portal deve permanecer um consumidor via `checkout.service.ts`, chamando `POST /orders/checkout-session`.

**Consequência:** O webhook do Stripe aponta para a API (`Mercado-SemiLivre.api`), não para o Portal. Em produção isso exige que a API tenha URL pública acessível pelo Stripe.

---

### D3: Webhook como Route Handler NestJS com raw body

**Escolha:** `POST /orders/webhook/stripe` como rota pública no controller `OrderController`, configurada para receber o raw body (NestJS permite via `rawBody: true` no bootstrap ou middleware dedicado para essa rota).

**Rationale:** O Stripe assina eventos com HMAC-SHA256; a validação (`stripe.webhooks.constructEvent()`) exige o `Buffer` bruto do corpo da requisição, antes de qualquer parsing JSON do Nest.

**Implementação:** Habilitar `bodyParser: false` (ou raw body middleware) apenas para essa rota, mantendo o parser padrão do Nest para as demais.

---

### D4: Persistência de Order após webhook, não após redirect

**Escolha:** Criar o `Order` somente quando o webhook `checkout.session.completed` for recebido.

**Rationale:** O redirect de sucesso (`/checkout/confirmacao?session_id=...`) pode ser acessado antes do webhook chegar, ou manipulado. O webhook é a fonte de verdade do Stripe.

**Consequência:** A página de confirmação deve fazer polling ou exibir estado intermediário caso o pedido ainda não exista.

---

### D5: Modelo de dados Order (Prisma, na API)

Novo arquivo `prisma/schema/order.prisma`, seguindo o padrão de arquivos por domínio já usado (`cart.prisma`, `product.prisma`):

```
model Order {
  id              String      @id @default(uuid())
  userId          String
  user            User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  stripeSessionId String      @unique
  status          OrderStatus @default(PENDING)
  shippingCarrier String
  shippingService String
  shippingPrice   Int         // em centavos
  totalAmount     Int         // em centavos (itens + frete)
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @default(now())

  items           OrderItem[]

  @@map("Orders")
}

model OrderItem {
  id                 String @id @default(uuid())
  orderId            String
  order              Order  @relation(fields: [orderId], references: [id], onDelete: Cascade)
  productVariationId String
  title              String
  imageUrl           String
  quantity           Int
  unitPrice          Int    // em centavos

  @@map("OrderItems")
}

enum OrderStatus {
  PENDING
  PAID
  FAILED
  CANCELLED
}
```

**Rationale:** Snapshot dos dados do produto no `OrderItem` (título, preço, imagem) em vez de depender só de FK — produtos podem mudar de preço ou ser removidos após a compra. `shippingPrice` fica no `Order` porque o frete foi cotado e selecionado antes do pagamento, no passo anterior do stepper.

---

### D6: Total inclui o frete já selecionado

**Escolha:** O total enviado ao Stripe (`line_items` dos produtos + 1 `line_item` de frete, ou `shipping_options` nativo do Stripe) usa exatamente `shippingPrice` recebido via query string de `/checkout/frete`, não um valor mock.

**Rationale:** A proposta original assumia frete zerado/mock; hoje o frete já é cotado de verdade via Melhor Envio no passo anterior, e ignorá-lo geraria um total incorreto no pagamento.

---

### D7: Página de pagamento consome query params do passo de frete

**Escolha:** `/checkout/pagamento` é Server Component que lê `addressId`, `shippingCarrier`, `shippingService`, `shippingDeliveryDays`, `shippingPrice`, `itens` da query string (mesmo contrato que `ShippingOptions.handleContinue` já produz) e re-hidrata os itens do carrinho via `getCart`, no mesmo padrão de `checkout/frete/page.tsx`.

**Rationale:** Reaproveita o padrão de passagem de estado entre etapas via query string já estabelecido nas páginas de endereço e frete, sem introduzir um mecanismo novo (ex: estado global/cookie).

## Risks / Trade-offs

- **Webhook em desenvolvimento local** → Usar `stripe listen --forward-to localhost:<porta-da-api>/orders/webhook/stripe` via Stripe CLI. Documentar no README da API.
- **Página de confirmação sem Order** → O webhook pode demorar alguns segundos. Mitigação: polling leve com `setTimeout` (3 tentativas, 3s de intervalo) ou mensagem "Processando seu pedido…".
- **Carrinho não limpo automaticamente** → Após `checkout.session.completed`, o próprio webhook handler remove os `CartItem` correspondentes.
- **Overlap com `simulate-payment-step`** → Existe um change paralelo mirando aparentemente o mesmo gap do 4º passo. Resolver com o usuário qual change segue antes de iniciar a implementação, para não duplicar a rota `/checkout/pagamento`.
- **Chaves de teste expostas** → Usar `.env` da API (já no `.gitignore`), nunca no Portal — o Portal não precisa de nenhuma chave Stripe, já que não usa Stripe.js.

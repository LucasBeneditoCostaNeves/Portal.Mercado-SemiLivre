## ADDED Requirements

### Requirement: Receber e validar eventos do Stripe via webhook
A API SHALL expor um endpoint público `POST /orders/webhook/stripe` que recebe eventos do Stripe, valida a assinatura HMAC-SHA256 usando o raw body e processa os eventos relevantes.

#### Scenario: Evento com assinatura válida é processado
- **WHEN** o Stripe envia um evento com cabeçalho `Stripe-Signature` correto
- **THEN** a API valida a assinatura com `stripe.webhooks.constructEvent()` contra o raw body e processa o evento

#### Scenario: Evento com assinatura inválida é rejeitado
- **WHEN** o Stripe envia um evento com `Stripe-Signature` inválido ou ausente
- **THEN** a API retorna HTTP 400 sem processar o evento

### Requirement: Persistir pedido ao receber confirmação de pagamento
A API SHALL criar um `Order` com status `PAID` e os `OrderItems` correspondentes ao receber o evento `checkout.session.completed`.

#### Scenario: Order criado após checkout.session.completed
- **WHEN** o webhook recebe `checkout.session.completed` com `payment_status: "paid"`
- **THEN** a API cria um `Order` com `status: PAID`, `stripeSessionId`, `userId`, `shippingCarrier`, `shippingPrice` e `totalAmount` (itens + frete), e cria os `OrderItems` com snapshot dos dados do produto

#### Scenario: Carrinho limpo após criação do pedido
- **WHEN** o `Order` é criado com sucesso
- **THEN** os `CartItem` do usuário correspondentes aos itens do pedido são removidos

#### Scenario: Evento duplicado é ignorado
- **WHEN** o webhook recebe um evento com `stripeSessionId` já existente no banco
- **THEN** a API retorna HTTP 200 sem criar um segundo `Order`

### Requirement: Registrar falha de pagamento
A API SHALL atualizar o status do `Order` para `FAILED` ao receber `payment_intent.payment_failed`.

#### Scenario: Order marcado como FAILED
- **WHEN** o webhook recebe `payment_intent.payment_failed`
- **THEN** a API localiza o `Order` pelo `stripeSessionId` e atualiza `status` para `FAILED`

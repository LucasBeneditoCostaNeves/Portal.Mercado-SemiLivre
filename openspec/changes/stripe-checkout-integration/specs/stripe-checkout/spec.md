## ADDED Requirements

### Requirement: Criar Stripe Checkout Session com itens e frete selecionados
A API SHALL expor `POST /orders/checkout-session` (autenticado) que cria uma Stripe Checkout Session com os itens do carrinho e o frete já selecionado no passo anterior, retornando a URL de redirecionamento para o Portal.

#### Scenario: Session criada com sucesso e URL retornada
- **WHEN** o Portal chama `POST /orders/checkout-session` com itens válidos, `addressId` e dados de frete (`shippingCarrier`, `shippingPrice`, etc.)
- **THEN** a API cria uma Checkout Session no Stripe com `line_items` dos produtos mais um item de frete no valor de `shippingPrice`, e retorna `session.url`

#### Scenario: Erro ao criar session retorna erro tratado
- **WHEN** a chamada à API do Stripe falha
- **THEN** o endpoint retorna um erro tratado (não HTTP 500 cru) e o Portal exibe mensagem de erro na página de pagamento sem redirecionar

#### Scenario: Checkout Session inclui metadados do pedido
- **WHEN** a Checkout Session é criada
- **THEN** os metadados incluem `userId` e `cartItemIds` para que o webhook identifique o pedido

#### Scenario: URLs de retorno configuradas
- **WHEN** a Checkout Session é criada
- **THEN** `success_url` aponta para `{PORTAL_URL}/checkout/confirmacao?session_id={CHECKOUT_SESSION_ID}` e `cancel_url` aponta para `{PORTAL_URL}/checkout/pagamento`

#### Scenario: Requisição não autenticada é rejeitada
- **WHEN** `POST /orders/checkout-session` é chamado sem token válido
- **THEN** a API retorna HTTP 401 e o Portal redireciona o usuário para `/login`

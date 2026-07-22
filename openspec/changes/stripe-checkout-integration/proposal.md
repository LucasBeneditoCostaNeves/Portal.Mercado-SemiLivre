## Why

O fluxo de checkout já existe (Carrinho → Endereço → Frete → **Pagamento** → Confirmação, ver `CheckoutStepper`), mas a etapa de Pagamento não está implementada — `/checkout/pagamento` não existe. A integração com Stripe em modo teste preenche essa lacuna adicionando uma capacidade de pagamento profissional e reconhecível por recrutadores, sem exigir processamento de pagamentos reais.

## What Changes

- Nova rota `/checkout/pagamento`, 4º passo do stepper: recebe `addressId`, dados de frete selecionado (`shippingCarrier`, `shippingService`, `shippingPrice`, `shippingDeliveryDays`) e `itens` via query string, exibe o resumo (itens + frete + total) e o botão que inicia o pagamento
- Novo módulo `order` na API (`Mercado-SemiLivre.api`, NestJS): expõe `POST /orders/checkout-session` (cria a Stripe Checkout Session com os itens + frete) e `POST /orders/webhook/stripe` (recebe e processa eventos do Stripe)
- Novo `checkout.service.ts` no Portal para o Server Action chamar a API autenticada e redirecionar o usuário para a Stripe Checkout Session
- Página de confirmação `/checkout/confirmacao` (5º passo do stepper) exibida após retorno do Stripe
- Modelos `Order` e `OrderItem` no schema Prisma da API, vinculados ao usuário autenticado

## Capabilities

### New Capabilities

- `stripe-checkout`: Criação de Stripe Checkout Session pela API (módulo `order`), a partir do total (itens + frete) recebido do Portal, com redirecionamento para a página hospedada pelo Stripe
- `stripe-webhook`: Endpoint na API que recebe e processa eventos Stripe (`checkout.session.completed`, `payment_intent.payment_failed`) para persistir/atualizar o pedido
- `payment-step-page`: Página `/checkout/pagamento` (4º passo do stepper) com resumo do pedido (itens, frete, total) e botão que dispara o Server Action de checkout
- `order-confirmation-page`: Página `/checkout/confirmacao` (5º passo do stepper) exibida após retorno do Stripe com resumo do pedido
- `order-model`: Modelos `Order` e `OrderItem` na API (Prisma), persistidos após confirmação do pagamento via webhook

### Modified Capabilities

- `shipping-step-page`: Ajustar `ShippingOptions` (já existente) para confirmar/preservar os parâmetros de frete repassados a `/checkout/pagamento` (já implementado — validar contrato de query params)

## Impact

- **Dependências (API)**: pacote `stripe` (SDK oficial) instalado em `Mercado-SemiLivre.api`; variáveis `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
- **Dependências (Portal)**: variável `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` não é necessária (Hosted Checkout não usa Stripe.js no front-end)
- **Endpoints novos na API**: `POST /orders/checkout-session` (autenticado), `POST /orders/webhook/stripe` (público, validação por assinatura HMAC)
- **Banco de dados (API)**: novo arquivo `prisma/schema/order.prisma` com `Order` e `OrderItem`, nova migration
- **Portal**: novo `src/services/checkout.service.ts`, nova Server Action, novas rotas `checkout/pagamento` e `checkout/confirmacao` dentro do route group `(checkout)`
- **Autenticação**: etapa de pagamento exige usuário autenticado (mesmo guard já usado em `checkout/endereco` e `checkout/frete`)
- **Modo teste**: usar apenas chaves de teste do Stripe; cartão de teste `4242 4242 4242 4242` documentado na página de pagamento
- **Ponto de atenção**: existe um change paralelo `simulate-payment-step` (criado mais recentemente, ainda sem proposal.md) que parece mirar o mesmo gap do 4º passo do stepper, possivelmente com pagamento simulado em vez de Stripe real. Antes de implementar, decidir com o usuário qual dos dois changes segue adiante para não duplicar/conflitar trabalho na etapa de Pagamento.

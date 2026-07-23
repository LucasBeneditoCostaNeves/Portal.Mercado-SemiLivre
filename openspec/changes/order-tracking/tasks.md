## 1. Modelo de dados (API)

- [x] 1.1 Adicionar enum `FulfillmentStatus` (`PENDING`, `IN_PRODUCTION`, `SHIPPED`, `RECEIVED`) em `prisma/schema/order.prisma`
- [x] 1.2 Adicionar em `OrderItem` os campos `fulfillmentStatus FulfillmentStatus @default(PENDING)`, `inProductionAt DateTime?`, `shippedAt DateTime?` e `receivedAt DateTime?`
- [x] 1.3 Adicionar em `Order` o snapshot de endereço (`shippingCep`, `shippingState`, `shippingCity`, `shippingStreet`, `shippingNumber`, `shippingComplement?`), todos nullable
- [x] 1.4 Gerar e aplicar a migration (`prisma migrate`) e regenerar o client

## 2. Backend — leitura e transição (API)

- [x] 2.1 Criar erros de domínio `OrderItemForbiddenError` e `InvalidFulfillmentTransitionError` seguindo o padrão de `src/domain/errors`
- [x] 2.2 Em `order.service.ts`, implementar `getSellerOrderItems(sellerUserId)`: itens de pedidos `PAID` cujo produto tem `seller_user_id` = fornecedor, agrupados por pedido, com dados do comprador/endereço, status e timestamps
- [x] 2.3 Em `order.service.ts`, implementar `advanceOrderItem(itemId, sellerUserId)`: valida propriedade via `productVariation.product.seller_user_id`, calcula o próximo status (`PENDING`→`IN_PRODUCTION`→`SHIPPED`), grava o timestamp correspondente e rejeita se já `SHIPPED` ou além
- [x] 2.4 Em `order.service.ts`, implementar `receiveOrderItem(itemId, userId)`: valida `order.userId`, exige `fulfillmentStatus = SHIPPED`, avança para `RECEIVED` e grava `receivedAt`
- [x] 2.5 Em `order.service.ts`, implementar `getMyOrders(userId)`: pedidos do usuário (mais recente primeiro) com itens, status e timestamps
- [x] 2.6 Criar/estender viewModels: `SellerOrderItemViewModel` e `CustomerOrderViewModel` (converter Decimals e expor status/datas)
- [x] 2.7 Adicionar rotas em `order.controller.ts`: `GET /orders/seller/items`, `PATCH /orders/items/:itemId/advance`, `PATCH /orders/items/:itemId/receive`, `GET /orders/mine` (com `@CurrentUser`)
- [x] 2.8 Threading do `addressId` no metadata da sessão Stripe e gravar o snapshot de endereço em `createOrderFromSession` (itens nascem `PENDING` pelo default)

## 3. Portal — camada de dados

- [x] 3.1 Estender `src/types/order.ts` com `FulfillmentStatus`, campos de status/datas em `OrderItem` e tipos `SellerOrderItem`, `SellerOrderGroup`, `CustomerOrder`
- [x] 3.2 Criar `src/services/order-fulfillment.service.ts` com `getSellerOrderItems`, `advanceOrderItem`, `receiveOrderItem`, `getMyOrders` via `authenticatedFetch`, aplicando `resolveMediaUrl` nas imagens

## 4. Portal — página do fornecedor (`/fornecedor/pedidos`)

- [x] 4.1 Criar `src/app/(fornecedor)/fornecedor/pedidos/page.tsx` (Server Component) com header no padrão de `/fornecedor/vendas`, lista agrupada por pedido e estado vazio
- [x] 4.2 Criar `_components/advance-status-button.tsx` (client) + Server Action que chama `advanceOrderItem` e faz `revalidatePath`; rótulo dinâmico ("Marcar em produção" / "Marcar como enviado") e oculto quando `SHIPPED`
- [x] 4.3 Exibir por item: imagem, título, quantidade, comprador e badge de status atual usando tokens de cor

## 5. Portal — página do cliente (`/pedidos`)

- [x] 5.1 Criar route group/rota `src/app/(cliente)/pedidos/page.tsx` (Server Component) com redirect para `/login` sem sessão, lista de pedidos e estado vazio com CTA para o catálogo
- [x] 5.2 Criar `_components/order-stepper.tsx` (apresentação) com os 4 nós (pendente/em produção/enviado/recebido), etapa atual destacada e as datas de cada transição
- [x] 5.3 Criar `_components/confirm-receipt-button.tsx` (client) + Server Action que chama `receiveOrderItem` e faz `revalidatePath`; visível apenas quando o item está em `SHIPPED`
- [x] 5.4 Renderizar cada pedido com seus itens, o stepper e a ação de confirmar recebimento, seguindo tokens de tema claro/escuro

## 6. Navbar e finalização

- [x] 6.1 Em `src/app/(home)/_components/navbar.tsx`, trocar `href="/ajuda"` por `/pedidos` e ajustar rótulo/ícone
- [x] 6.2 Formatar o código conforme `.prettierrc` e validar build/tipos no Portal e na API
- [ ] 6.3 Verificar o fluxo ponta a ponta: compra → item pendente → fornecedor avança até enviado → cliente confirma recebido → stepper com todas as datas

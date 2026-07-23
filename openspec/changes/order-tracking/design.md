## Context

O fluxo de compra já existe ponta a ponta: checkout → sessão Stripe → webhook cria o `Order` com `status = PAID` e os `OrderItem`. A partir daí nada evolui. Um pedido pode conter itens de **múltiplos fornecedores** (o carrinho não é por loja), e cada fornecedor é responsável por produzir e enviar apenas os seus itens. O status de pagamento (`OrderStatus`) e o status de entrega são conceitos distintos e não devem ser misturados.

Stack: API NestJS + Prisma (`Mercado-SemiLivre.api`); Portal Next.js com Server Components, Server Actions e `authenticatedFetch` sobre `fetch` nativo (`Portal.Mercado-SemiLivre`). Padrões já estabelecidos em `order.service.ts`, `seller-sales.service.ts` e nas páginas de `(fornecedor)`.

## Goals / Non-Goals

**Goals:**
- Rastreamento de fulfillment por item, no fluxo pendente → em produção → enviado → recebido, com timestamps.
- Fornecedor gerencia até "enviado" apenas dos seus itens; cliente acompanha e confirma o recebimento dos seus.
- Reaproveitar padrões existentes (viewModel, `authenticatedFetch`, Server Actions, tokens de design).

**Non-Goals:**
- Integração de rastreio real de transportadora (código de rastreio Melhor Envio/Correios). Apenas status manual do fornecedor.
- Cancelamento/estorno de pedidos ou devoluções.
- Notificações (e-mail/push) de mudança de status.

## Decisions

### 1. Status de fulfillment por item, não por pedido
`fulfillmentStatus` fica no `OrderItem`, não no `Order`. Como um pedido cruza fornecedores, um status único por pedido não representaria a realidade — o item é a menor unidade que um único fornecedor controla. O cliente vê o progresso item a item; o `Order.status` continua sendo só pagamento.
- **Alternativa descartada**: status por pedido — impossível quando dois fornecedores enviam em ritmos diferentes.

### 2. Enum novo `FulfillmentStatus` + timestamps explícitos
```prisma
enum FulfillmentStatus {
  PENDING
  IN_PRODUCTION
  SHIPPED
  RECEIVED
}
```
Em `OrderItem`: `fulfillmentStatus FulfillmentStatus @default(PENDING)`, `inProductionAt DateTime?`, `shippedAt DateTime?`, `receivedAt DateTime?`. Timestamps explícitos (em vez de uma tabela de eventos) bastam para renderizar o stepper com datas e mantêm a query simples.
- **Alternativa descartada**: tabela `OrderItemStatusEvent` (histórico genérico) — flexível, mas over-engineering para um fluxo linear de 3 passos fixos. Evoluível depois se surgir necessidade.

### 3. Transições "avançar para o próximo passo" (não set arbitrário), com dois atores
Dois endpoints sem body de destino, cada um calculando o próximo status a partir do atual:
- Fornecedor: `PATCH /orders/items/:itemId/advance` — avança `PENDING`→`IN_PRODUCTION`→`SHIPPED`, rejeita se já `SHIPPED` ou além.
- Cliente: `PATCH /orders/items/:itemId/receive` — avança `SHIPPED`→`RECEIVED`, rejeita qualquer outro estado de origem.

Separar por endpoint (em vez de um único com status alvo) mantém a autorização trivial — cada rota tem um dono e uma transição válida — e elimina a matriz de transições. A UI de cada lado tem só um botão.
- **Alternativa descartada**: `PATCH` com `{ status }` alvo — exige validar toda a matriz de transições e o ator permitido por transição no servidor.

### 3.1 Snapshot do endereço de entrega no pedido
O `Order` hoje não guarda o endereço — só transportadora/frete — e o `addressId` não chega ao webhook. Para o fornecedor saber para onde enviar, o `Order` passa a persistir um **snapshot do endereço** (colunas `shipping*`: cep, estado, cidade, rua, número, complemento) no momento da criação. O `addressId` é adicionado ao metadata da sessão Stripe e, em `createOrderFromSession`, o endereço é buscado e gravado desnormalizado. Snapshot (e não FK) porque o endereço pode ser editado/excluído depois — o pedido deve refletir o que foi combinado na compra.

### 4. Autorização
- Avançar item (fornecedor): o service carrega o item via `productVariation.product.seller_user_id` e compara com o usuário autenticado; diferente → erro de autorização (padrão dos erros de domínio existentes, ex. `AddressForbiddenError`).
- Confirmar recebimento (cliente): o service compara `order.userId` com o usuário autenticado e exige `fulfillmentStatus = SHIPPED`.
- Listagem do fornecedor: filtra por `product.seller_user_id = user.id` e `order.status = PAID`, reaproveitando o mapa variação→produto já usado em `getSellerSalesSummary`.
- Listagem do cliente: filtra por `order.userId = user.id`.

### 5. Endpoints (todos sob `orders`, reusando o controller existente)
- `GET /orders/seller/items` → itens vendidos do fornecedor, agrupados por pedido (inclui comprador/endereço p/ envio).
- `PATCH /orders/items/:itemId/advance` → fornecedor avança um item.
- `PATCH /orders/items/:itemId/receive` → cliente confirma o recebimento de um item.
- `GET /orders/mine` → pedidos do cliente com itens, status e timestamps.

### 6. Portal — camadas
- Tipos em `src/types/order.ts` (estender `OrderItem` com `fulfillmentStatus`, `inProductionAt`, `shippedAt`; novos tipos `SellerOrderItem`, `CustomerOrder`).
- Service `src/services/order-fulfillment.service.ts` com `getSellerOrderItems`, `advanceOrderItem`, `getMyOrders`, todos via `authenticatedFetch` e `resolveMediaUrl` nas imagens.
- Fornecedor: `src/app/(fornecedor)/fornecedor/pedidos/page.tsx` (Server Component) + `_components/` com o botão de avanço usando **Server Action** que chama `advanceOrderItem` e `revalidatePath`.
- Cliente: `src/app/(cliente)/pedidos/page.tsx` (novo route group) + `_components/order-stepper.tsx` + `_components/confirm-receipt-button.tsx` (Server Action → `receiveOrderItem` + `revalidatePath`, visível só quando `SHIPPED`). Reaproveita o padrão de header/estado-vazio das páginas de vendas.
- Navbar: trocar `href="/ajuda"` → `/pedidos` e o rótulo/ícone em `navbar.tsx`.

### 7. Stepper visual
Componente puro de apresentação: 4 nós (pendente/em produção/enviado/recebido); nó atual e anteriores marcados como concluídos, com a data (`createdAt` do pedido para pendente, `inProductionAt`, `shippedAt`, `receivedAt`). Cores via tokens (`--color-brand` para etapa ativa/concluída, `--color-border`/`--color-text-secondary` para pendente).

## Risks / Trade-offs

- **Rota `/ajuda` fica órfã ao remover o link** → manter o arquivo da página acessível por URL direta (não deletar agora); apenas a navbar deixa de apontar para ela. Evita quebrar quem tenha o link salvo.
- **Migration em produção com pedidos existentes** → `fulfillmentStatus` tem `@default(PENDING)` e os timestamps são nullable, então pedidos antigos migram sem backfill; ficam todos como "pendente".
- **Sem histórico de auditoria de quem avançou** → aceitável no escopo atual; se necessário, evoluir para a tabela de eventos da alternativa descartada em (2).
- **Concorrência (fornecedor clica duas vezes)** → o service só avança a partir do status atual e ignora/rejeita se já passou; idempotência suficiente para o volume atual.

## Migration Plan

1. Adicionar enum e campos em `order.prisma`; gerar migration (`prisma migrate`). Default cobre linhas existentes.
2. Implementar service/controller/DTO/viewModel na API e testar transições e autorização.
3. Portal: tipos → service → páginas → troca da navbar.
4. Deploy API antes do Portal (o Portal depende dos novos endpoints).
- **Rollback**: reverter Portal para o link `/ajuda`; os campos novos no banco são aditivos e podem permanecer sem uso.

## Open Questions

- Rótulo definitivo do item de navbar: "Meus Pedidos" vs "Pedidos" (cabe no espaço atual?). Assumindo "Pedidos" com ícone existente até validação visual.
- Manter a página `/ajuda` viva ou planejar sua remoção em change futura? (Assumido: manter por ora.)

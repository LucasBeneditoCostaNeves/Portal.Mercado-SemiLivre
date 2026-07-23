## Context

`/pedidos` (`src/app/(home)/pedidos/page.tsx`) já lista os pedidos do comprador com `getMyOrders`/`order-fulfillment.service.ts` e já tem o padrão de ação por item (`ConfirmReceiptButton` + `confirmReceiptAction`, Server Action com `useActionState`) usado para avançar `SHIPPED` → `RECEIVED`. O modelo `ReviewProduct` já existe no schema Prisma da API (`rating`, `comment`, `photos`, `country`, `product_variation_id`, `reviewer_id`), mas hoje só é populado por seed e não tem vínculo com `OrderItem` nem constraint de unicidade. O endpoint público `GET /catalog/products/:id/reviews` (spec `catalog-product-reviews-api`) já lê dessa tabela e não precisa mudar.

Este change fecha o ciclo: item `RECEIVED` → comprador avalia → avaliação aparece no produto.

## Goals / Non-Goals

**Goals:**
- Comprador consegue avaliar um item de pedido assim que ele estiver `RECEIVED`.
- Nota (1–5) obrigatória, comentário opcional.
- Um item de pedido só pode ser avaliado uma vez.
- Avaliação enviada é visível na página do produto através do endpoint de leitura já existente, sem mudança de contrato nele.

**Non-Goals:**
- Upload de fotos na avaliação (o schema já suporta `photos`, mas o formulário desta entrega cobre apenas nota + comentário).
- Edição ou exclusão de avaliação após o envio.
- Resposta do vendedor à avaliação.
- Moderação/aprovação de conteúdo antes da publicação.

## Decisions

**Vínculo review ↔ pedido: novo campo `order_item_id` em `ReviewProduct` (API), em vez de inferir elegibilidade só por `product_variation_id`.**
Hoje `ReviewProduct` não tem nenhuma referência a `OrderItem`. Sem esse vínculo não é possível impedir duplicidade por item de pedido nem provar que quem avaliou de fato comprou e recebeu aquele item específico (um usuário pode ter comprado a mesma variação em pedidos diferentes). Alternativa considerada — checar apenas "usuário tem algum item `RECEIVED` dessa variação" — foi descartada por permitir N avaliações para N compras do mesmo item, quando o desejável é 1 avaliação por item de pedido recebido.
- `order_item_id` referencia `OrderItem.id`, com `@@unique([order_item_id])` para impedir duplicidade.
- Requer migration Prisma na API (fora do escopo de edição deste repo, tratada como dependência cross-repo — ver proposal.md).

**Elegibilidade calculada no backend, exposta como campo derivado no item de pedido do frontend.**
`GET /orders/mine` (usado por `getMyOrders`) passa a incluir, por item, se ele já foi avaliado (`reviewed: boolean` ou `reviewId`), assim como hoje já expõe `fulfillmentStatus`. A UI decide mostrar "Avaliar produto" vs. "Você avaliou: ★★★★★" combinando `fulfillmentStatus === 'RECEIVED'` (já disponível no client via `src/lib/fulfillment.ts`) com esse novo campo. Alternativa descartada: endpoint separado de elegibilidade por item, que adicionaria uma chamada extra por item renderizado sem necessidade.

**Submissão via Server Action, seguindo o padrão de `confirmReceiptAction`.**
Novo arquivo `src/app/(home)/pedidos/actions.ts` ganha `submitReviewAction`, e novo `src/services/review.service.ts` expõe `createOrderItemReview(itemId, payload, token)` chamando `POST /orders/items/:orderItemId/reviews` via `authenticatedFetch`. Mantém consistência com o resto do módulo de pedidos e evita criar uma API route Next.js redundante (regra do projeto: Server Actions para mutações, sem API routes para dados que só o próprio app consome).

**UI: modal de avaliação disparado a partir do item de pedido, não página dedicada.**
Evita navegação extra e mantém contexto do pedido visível. Segue o padrão visual leve já usado por `ConfirmReceiptButton` (botão inline no item). Modal usa `useActionState` para exibir erro inline e fechar/atualizar em caso de sucesso, com `revalidatePath('/pedidos')` para refletir o novo estado "Avaliado" sem reload manual.

## Risks / Trade-offs

- [Cross-repo dependency: a API precisa da migration + endpoint antes do frontend funcionar] → o change de API é proposto separadamente no repositório `Mercado-SemiLivre.api`; as tasks deste change marcam claramente o que depende dessa entrega e a UI deve degradar de forma segura (ação oculta) se o campo de elegibilidade não vier no payload.
- [Dado retroativo: itens já `RECEIVED` antes desta feature não têm como ser diferenciados de itens nunca avaliados] → aceitável; o comprador simplesmente passa a ver a opção de avaliar a partir do deploy, sem necessidade de backfill.
- [Nota exibida como inteiro de 1 a 5 estrelas, mas o schema usa `Decimal`] → o formulário só envia valores inteiros; o campo `Decimal` no schema é mantido para compatibilidade com a agregação de média já existente na leitura, não para permitir meias-estrelas na submissão.

## Migration Plan

1. (Repo API, change separado) Migration Prisma adicionando `order_item_id` + unique constraint em `ReviewProduct`, endpoint `POST /orders/items/:orderItemId/reviews` com validação de elegibilidade, e `reviewed`/`reviewId` no payload de `GET /orders/mine`.
2. (Este repo) Atualizar tipos (`src/types/order.ts`), `order-fulfillment.service.ts` (ler novo campo), novo `review.service.ts`, novo componente de modal de avaliação, nova Server Action, integração em `pedidos/page.tsx`.
3. Deploy da API antes do frontend (o frontend degrada graciosamente se o campo de elegibilidade estiver ausente — ação de avaliar não aparece).
4. Sem rollback de dados necessário: se a feature for revertida no frontend, os dados em `ReviewProduct` permanecem válidos e continuam sendo lidos normalmente pelo endpoint de leitura existente.

## Open Questions

- O formulário de avaliação deve permitir upload de fotos nesta primeira entrega ou fica para uma iteração futura? (Assumido: fora de escopo — ver Non-Goals.)
- Deve haver algum prazo limite após `RECEIVED` para permitir avaliação (ex.: 90 dias), ou a janela é indefinida? (Assumido: indefinida, sem prazo, para esta entrega.)

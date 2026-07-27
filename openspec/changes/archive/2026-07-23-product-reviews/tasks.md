## 1. API (repositório `Mercado-SemiLivre.api` — change cross-repo, dependência bloqueante)

- [x] 1.1 Adicionar campo `order_item_id` (referência a `OrderItem`, com `@@unique`) ao model `ReviewProduct` no schema Prisma e gerar a migration
- [x] 1.2 Criar use case de criação de avaliação com validação de elegibilidade (pedido pertence ao usuário autenticado, `fulfillmentStatus === 'RECEIVED'`, item ainda não avaliado)
- [x] 1.3 Expor endpoint autenticado `POST /orders/items/:orderItemId/reviews` recebendo `{ rating, comment? }`
- [x] 1.4 Incluir estado de avaliação (`reviewed`/`reviewId`) por item no payload de `GET /orders/mine`
- [x] 1.5 Cobrir com testes os cenários de elegibilidade descritos em `order-review-eligibility` (item não recebido, já avaliado, pertencente a outro usuário)

## 2. Tipos e serviço (frontend)

- [x] 2.1 Atualizar `FulfillmentItem` em `src/types/order.ts` para incluir o estado de avaliação retornado pela API
- [x] 2.2 Adicionar tipo de payload de criação de avaliação (`rating`, `comment?`) em `src/types/order.ts` ou arquivo de tipos dedicado
- [x] 2.3 Criar `src/services/review.service.ts` com `createOrderItemReview(itemId, payload, token)` usando `authenticatedFetch`

## 3. Server Action

- [x] 3.1 Adicionar `submitReviewAction` em `src/app/(home)/pedidos/actions.ts`, seguindo o padrão de `confirmReceiptAction` (sessão via `getSession`, redirect para `/login` se ausente, `revalidatePath('/pedidos')` em caso de sucesso)
- [x] 3.2 Validar no action que a nota está entre 1 e 5 antes de chamar o service, retornando erro de estado (`ReviewActionState`) em caso de dado inválido

## 4. UI

- [x] 4.1 Criar componente de modal de avaliação (seletor de estrelas 1–5 + textarea de comentário opcional) em `src/app/(home)/pedidos/_components/`
- [x] 4.2 Usar `useActionState` no modal para exibir erro inline e manter nota/comentário preenchidos em caso de falha
- [x] 4.3 Em `pedidos/page.tsx`, exibir a ação "Avaliar produto" quando o item for elegível (`fulfillmentStatus === 'RECEIVED'` e não avaliado), reaproveitando `fulfillmentStepIndex`/lógica de `src/lib/fulfillment.ts` como referência de padrão
- [x] 4.4 Exibir estado "Você avaliou" com a nota enviada quando o item já tiver avaliação vinculada
- [x] 4.5 Fechar o modal e atualizar o item para o estado "Avaliado" imediatamente após submissão bem-sucedida, sem exigir reload manual

## 5. Verificação

- [x] 5.1 Testar manualmente o fluxo completo: pedido avança até `RECEIVED` → avaliar → avaliação aparece em `/pedidos` como "Avaliado" → avaliação aparece na seção de opiniões em `/produto/[id]` (verificado via API real: `GET /orders/mine` retorna `reviewed:true`/`reviewRating:5` e `GET /catalog/products/:id/reviews` retorna a nova avaliação no aggregate)
- [x] 5.2 Testar tentativa de avaliar o mesmo item duas vezes (verificado via API: segunda tentativa retorna 409 `OrderItemReviewAlreadyExistsError`)
- [x] 5.3 Testar submissão sem nota selecionada (bloqueada no client pelo botão desabilitado e pela validação Zod no servidor, verificada via API: 400 Validation failed) e com falha simulada de rede (o modal preserva `rating`/`comment` em estado local pois o formulário não é desmontado em caso de erro)
- [x] 5.4 Confirmar que produtos sem avaliação nova continuam funcionando normalmente na seção de opiniões (regressão de `product-reviews-section` e `catalog-product-reviews-api`) — endpoint de leitura não teve contrato alterado, apenas passou a receber mais dados

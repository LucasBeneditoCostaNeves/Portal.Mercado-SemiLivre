## Why

O produto já exibe avaliações de compradores na página de detalhe (`catalog-product-reviews-api`, `product-reviews-section`), mas hoje não existe nenhum caminho para o comprador **criar** uma avaliação — todos os dados de review no catálogo são apenas de leitura/seed. Sem a capacidade de avaliar, o app não fecha o ciclo de confiança social que sustenta a experiência de marketplace (nota, comentário e fotos de compradores reais), e a área "Meus Pedidos" não oferece nenhuma ação após o recebimento do item.

## What Changes

- Nova ação "Avaliar produto" disponível para cada item de pedido cujo `fulfillmentStatus` seja `RECEIVED`, acessível em `/pedidos` (área do comprador).
- Novo formulário de avaliação (modal ou página dedicada) onde o comprador escolhe uma nota de 1 a 5 estrelas (obrigatória) e opcionalmente escreve um comentário em texto livre.
- Nova Server Action / endpoint de submissão que persiste a avaliação vinculada ao `orderItem`, à `productVariation` e ao usuário autenticado.
- Regra de elegibilidade: só é possível avaliar um item cujo pedido pertence ao usuário autenticado e cujo `fulfillmentStatus` é `RECEIVED`; cada item de pedido só pode ser avaliado uma única vez.
- Após o envio, o item passa a exibir estado "Avaliado" (nota exibida) em vez do botão "Avaliar produto", sem precisar recarregar a lista de pedidos.
- A avaliação enviada passa a aparecer na seção "Opiniões do produto" da página do produto (`/produto/[id]`) nas próximas buscas de reviews (via os endpoints/spec já existentes de leitura).
- **BREAKING**: nenhuma — capacidade aditiva sobre specs existentes de leitura de reviews.

## Capabilities

### New Capabilities
- `order-review-eligibility`: regra de negócio que determina quando um item de pedido pode ser avaliado (status `RECEIVED`, pertence ao comprador, ainda não avaliado) e expõe esse estado para a UI de pedidos.
- `product-review-submission`: fluxo de criação de avaliação (formulário com nota + comentário, submissão, confirmação, atualização otimista do item de pedido) na área do comprador.

### Modified Capabilities
- `catalog-product-reviews-api`: novas avaliações criadas via `product-review-submission` passam a ser retornadas pelo endpoint `GET /catalog/products/:id/reviews` existente — nenhuma mudança de contrato é necessária, mas a origem dos dados deixa de ser apenas seed.

## Impact

- **Frontend (`Portal.Mercado-SemiLivre`)**: `src/app/(home)/pedidos/` (lista de pedidos do comprador), novo componente de formulário de avaliação, novo service de submissão (`review.service.ts` ou equivalente em `src/services/`), tipos em `src/types/order.ts` (campo indicando se o item já foi avaliado).
- **Backend (`Mercado-SemiLivre.api`)**: novo endpoint autenticado `POST /orders/items/:orderItemId/reviews` (ou equivalente), novo use case de criação de review com validação de elegibilidade, e uma constraint de unicidade em `ReviewProduct` (hoje sem vínculo com `OrderItem` nem restrição de duplicidade) para impedir mais de uma avaliação por item de pedido. Esse trabalho de API é tratado como uma dependência cross-repo deste change e deve ser espelhado em um change próprio no repositório da API antes da implementação do frontend.
- Nenhuma mudança de contrato nos endpoints de leitura já especificados (`catalog-product-reviews-api`).

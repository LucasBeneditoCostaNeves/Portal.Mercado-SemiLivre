## Why

O painel do fornecedor hoje só permite gerenciar produtos, solicitações e cupons — o fornecedor não tem nenhuma visibilidade sobre o que efetivamente vendeu. Sem métricas de vendas ele não sabe quais produtos performam, quanto faturou nem se as ações (cupons, novos anúncios) surtiram efeito, o que reduz o engajamento com a plataforma. Um dashboard de vendas fecha esse ciclo e dá ao fornecedor motivo para voltar todos os dias.

## What Changes

- **API (Mercado-SemiLivre.api)**: novo endpoint autenticado `GET /orders/seller/summary` que retorna, escopado ao fornecedor logado (`Product.seller_user_id`), as métricas agregadas de vendas em um período: faturamento total, número de pedidos, itens vendidos, ticket médio e ranking dos produtos mais vendidos. Suporta filtro por período (`?period=7d|30d|90d`).
- **Portal (frontend)**: nova página `/fornecedor/vendas` com um dashboard que mantém a energia consumer da marca (não uma tabela genérica de SaaS): cartões de destaque com os KPIs, seletor de período, e um ranking visual de produtos mais vendidos com thumbnail. Usa os tokens de tema já existentes e o acento amarelo `#FFE600`.
- **Portal**: adicionar o card "Minhas Vendas" no grid do painel do fornecedor ([src/app/(fornecedor)/fornecedor/page.tsx](src/app/(fornecedor)/fornecedor/page.tsx)) apontando para a nova página.
- Service de acesso a dados (`seller-sales.service.ts`) e tipos dedicados, seguindo a arquitetura em camadas do projeto (UI → service → API via fetch nativo).

Nenhuma mudança de banco é necessária: as métricas são derivadas de `Order`/`OrderItem` (status `PAID`) juntando `ProductVariation → Product.seller_user_id`.

## Capabilities

### New Capabilities
- `seller-sales-api`: Endpoint agregado que expõe as métricas de vendas do fornecedor logado (faturamento, pedidos, itens, ticket médio, produtos mais vendidos) com filtro por período.
- `seller-sales-dashboard`: Página `/fornecedor/vendas` do Portal que apresenta as métricas com uma identidade visual consumer alinhada à marca.

### Modified Capabilities
<!-- Nenhuma capability existente tem requisitos alterados. -->

## Impact

- **API**: `order.controller.ts`, `order.service.ts`, novo view model / DTO de resumo de vendas. Sem migração de schema.
- **Portal**: novo grupo de rotas `(fornecedor)/fornecedor/vendas`, novo service `src/services/seller-sales.service.ts`, novos tipos em `src/types/`, alteração no grid do painel do fornecedor.
- **Auth**: reutiliza a proteção existente do layout `(fornecedor)` (checagem de `SELLER_PROFILE_ID`) e o token de sessão.
- Sem novas dependências externas. Frete/pagamento não são afetados.

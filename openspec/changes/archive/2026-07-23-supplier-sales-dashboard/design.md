## Context

O painel do fornecedor (`(fornecedor)/fornecedor`) já expõe produtos, solicitações e cupons, mas não há visibilidade de vendas. O modelo de dados atual já suporta o cálculo sem migração:

- `Order` (status `PAID`, `createdAt`, `totalAmount`, `shippingPrice`) → `OrderItem` (`productVariationId`, `quantity`, `unitPrice`, `title`, `imageUrl`).
- `OrderItem.productVariationId` → `ProductVariation.product_id` → `Product.seller_user_id` identifica o fornecedor dono do item.
- Pedidos só são criados com status `PAID` via webhook do Stripe (`order.service.ts`), então "venda" ≡ `OrderItem` de um `Order` pago.

Um único pedido pode conter itens de múltiplos fornecedores, portanto todas as métricas do fornecedor devem ser calculadas **no nível de item**, filtrando por `seller_user_id`, e nunca a partir de `Order.totalAmount` (que inclui frete e itens de outros fornecedores).

Restrições do projeto: Server Components por padrão, lógica de negócio em services, fetch nativo (sem Axios), comunicação/UI em pt-BR, tokens de tema (nada de cinza hardcoded), acento `#FFE600`.

## Goals / Non-Goals

**Goals:**
- Dar ao fornecedor uma visão agregada e rápida das suas vendas (faturamento, pedidos, itens, ticket médio) e dos produtos que mais vendem.
- Manter a identidade consumer da marca na apresentação, evitando o visual de dashboard genérico.
- Reaproveitar auth, service layer e tokens já existentes; zero mudança de schema.

**Non-Goals:**
- Gráficos de série temporal / evolução dia a dia (fica para uma iteração futura).
- Exportação (CSV/PDF), filtros por produto/categoria arbitrários, ou intervalos de data customizados.
- Métricas de tráfego/conversão (cliques, favoritos) — o dashboard cobre apenas vendas concretizadas.
- Paginação do ranking (limitado a top 5).

## Decisions

**1. Endpoint agregado no backend em vez de cálculo no frontend.**
O cálculo exige juntar `OrderItem → ProductVariation → Product` e agregar, algo caro e sensível para expor ao cliente. Um endpoint `GET /orders/seller/summary` retorna o resumo já agregado (Prisma `groupBy`/agregações no `order.service.ts`). Alternativa considerada: expor a lista bruta de pedidos e agregar no Portal — descartada por vazar dados de outros fornecedores no mesmo pedido e por acoplar regra de negócio à UI.

**2. Escopo do fornecedor derivado do token, período por query string.**
`seller_user_id` vem sempre de `@CurrentUser()`, nunca do body/query, garantindo isolamento. `period` é validado (`7d|30d|90d`, default `30d`) via DTO Zod (`ZodValidationPipe`), convertido em um limite `createdAt >= now - N dias`.

**3. Métricas no nível de item.**
- Faturamento = Σ(`unitPrice` × `quantity`) dos itens do fornecedor.
- Pedidos = contagem de `orderId` distintos que contêm ao menos um item do fornecedor.
- Itens vendidos = Σ`quantity`.
- Ticket médio = faturamento ÷ pedidos (0 quando não há pedidos).
- Ranking = `groupBy` por produto, ordenado por quantidade desc, top 5, incluindo thumbnail via `Product.thumbnail`.

**4. Frontend: Server Component busca dados; período via navegação.**
A página `/fornecedor/vendas` é Server Component e lê `period` de `searchParams`, chamando `seller-sales.service.ts` (fetch nativo autenticado, padrão dos outros services). O seletor de período é um pequeno client component que navega para `?period=…` — mantém a página server-first e o cache do Next por URL. Alternativa (client fetch com estado) descartada para preservar SSR e simplicidade.

**5. Camadas no Portal.**
`src/types/seller-sales.ts` (tipos) → `src/services/seller-sales.service.ts` (acesso, resolve `resolveMediaUrl` das thumbnails) → página + componentes de apresentação em `_components`. Segue o mesmo padrão de `checkout.service.ts`.

**6. Apresentação consumer.**
Cartões de KPI reutilizam o estilo dos cards do painel (superfície elevada, borda de tema, cantos arredondados, acento amarelo no ícone/realce). Ranking com thumbnail + barra de proporção em vez de tabela. Estado vazio acolhedor com CTA para criar/divulgar produtos, coerente com `DESIGN.md`.

## Risks / Trade-offs

- **[Agregações sem índice dedicado podem ficar lentas com muitos pedidos]** → No volume atual é irrelevante; se crescer, adicionar índice em `OrderItem.productVariationId`/`Order.status,createdAt` ou materializar um resumo. Documentado como evolução, não implementado agora.
- **[Ticket médio "por pedido" pode confundir quando um pedido mistura fornecedores]** → Deixar claro no rótulo que a métrica considera apenas a parte do fornecedor; contagem de pedidos usa `orderId` distinto com item do fornecedor.
- **[Sem série temporal, o valor analítico é limitado]** → Aceito para a primeira versão; o design deixa espaço no layout para um gráfico futuro sem reestruturar.
- **[Thumbnails podem estar como placeholder]** → `resolveMediaUrl` já trata isso, mesmo comportamento das outras telas.

## Migration Plan

Mudança puramente aditiva. Deploy do backend (novo endpoint) antes ou junto do Portal; a página só é alcançável pelo novo card. Rollback = remover o card e a rota; nenhum dado é alterado. Sem migração de banco.

## Open Questions

- Confirmar se `SELLER_PROFILE_ID` já cobre 100% dos fornecedores ou se há fornecedores legados com outro perfil (reutilizamos a regra atual do layout de qualquer forma).
- Futuro: incluir pedidos `PENDING`/`FAILED` em algum recorte? Nesta versão, apenas `PAID`.

## 1. API — Endpoint de resumo de vendas

- [x] 1.1 Criar DTO/schema Zod para o query param `period` (`7d|30d|90d`, default `30d`) em `order/dto` e `order/schemas`
- [x] 1.2 Definir o tipo de retorno do resumo (`SellerSalesSummary`: `totalRevenue`, `orderCount`, `itemsSold`, `averageTicket`, `topProducts[]`) em `order.types.ts`
- [x] 1.3 Implementar em `order.service.ts` o método que agrega itens de `Order` (status `PAID`) juntando `ProductVariation → Product.seller_user_id`, no nível de item, com filtro de período
- [x] 1.4 Calcular faturamento (Σ unitPrice×quantity), pedidos distintos, itens vendidos e ticket médio (0 quando não há pedidos)
- [x] 1.5 Calcular ranking top 5 de produtos por quantidade (id, título, thumbnail, quantidade, receita)
- [x] 1.6 Adicionar `GET /orders/seller/summary` em `order.controller.ts` usando `@CurrentUser()` para o escopo e `ZodValidationPipe` para o período
- [x] 1.7 Criar view model para serializar o resumo (Decimal → number) em `viewModel/`

## 2. Portal — Camada de dados

- [x] 2.1 Criar `src/types/seller-sales.ts` com os tipos do resumo e do período
- [x] 2.2 Criar `src/services/seller-sales.service.ts` (fetch nativo autenticado) que chama o endpoint e resolve as thumbnails com `resolveMediaUrl`

## 3. Portal — Página de vendas

- [x] 3.1 Criar a rota `(fornecedor)/fornecedor/vendas/page.tsx` como Server Component, lendo `period` de `searchParams` (default `30d`) e chamando o service
- [x] 3.2 Criar componente de cartões de KPI (faturamento, pedidos, itens, ticket médio) com tokens de tema e acento amarelo, formatação pt-BR
- [x] 3.3 Criar componente de ranking de produtos mais vendidos (thumbnail + barra de proporção), não uma tabela genérica
- [x] 3.4 Criar client component seletor de período (7/30/90 dias) que navega para `?period=…`
- [x] 3.5 Criar estado vazio acolhedor com CTA para divulgar/criar produtos quando não houver vendas

## 4. Portal — Integração e navegação

- [x] 4.1 Adicionar o card "Minhas Vendas" no grid de `(fornecedor)/fornecedor/page.tsx` apontando para `/fornecedor/vendas`

## 5. Verificação

- [x] 5.1 Validar isolamento entre fornecedores e pedido multi-fornecedor (métricas só do fornecedor logado)
- [x] 5.2 Verificar estados: com vendas, sem vendas e período inválido (400)
- [x] 5.3 Rodar Prettier em todo o código gerado e conferir aderência aos tokens de tema

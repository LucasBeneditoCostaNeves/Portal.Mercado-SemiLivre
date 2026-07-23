## Purpose

Especifica o endpoint de backend `GET /orders/seller/summary`, que retorna as métricas agregadas de vendas do fornecedor autenticado (faturamento, pedidos, itens, ticket médio e ranking de produtos mais vendidos), com escopo por fornecedor sempre derivado da sessão e filtro por período.

---

## Requirements

### Requirement: Resumo de vendas escopado ao fornecedor

O sistema SHALL expor um endpoint autenticado `GET /orders/seller/summary` que retorna as métricas agregadas de vendas do fornecedor autenticado, considerando apenas itens de pedidos com status `PAID` cujos produtos pertencem ao fornecedor (`Product.seller_user_id` igual ao usuário autenticado). O escopo por fornecedor MUST ser sempre derivado do usuário autenticado, nunca de parâmetro da requisição.

#### Scenario: Fornecedor com vendas no período

- **WHEN** um fornecedor autenticado com pedidos pagos chama `GET /orders/seller/summary?period=30d`
- **THEN** o sistema responde `200` com faturamento total, número de pedidos distintos, total de itens vendidos, ticket médio e a lista de produtos mais vendidos, considerando apenas itens dos seus próprios produtos vendidos nos últimos 30 dias

#### Scenario: Fornecedor sem vendas no período

- **WHEN** um fornecedor autenticado sem pedidos pagos no período chama o endpoint
- **THEN** o sistema responde `200` com todas as métricas zeradas e a lista de produtos mais vendidos vazia

#### Scenario: Isolamento entre fornecedores

- **WHEN** o fornecedor A chama o endpoint
- **THEN** as métricas SHALL considerar exclusivamente itens de produtos de A, nunca vendas de outros fornecedores presentes no mesmo pedido

#### Scenario: Requisição não autenticada

- **WHEN** a requisição chega sem token de sessão válido
- **THEN** o sistema responde `401` e não retorna nenhuma métrica

### Requirement: Filtro por período

O endpoint SHALL aceitar o parâmetro de query `period` com os valores `7d`, `30d` e `90d`, usando `30d` como padrão quando ausente, e SHALL rejeitar valores inválidos.

#### Scenario: Período padrão

- **WHEN** o endpoint é chamado sem o parâmetro `period`
- **THEN** o sistema calcula as métricas considerando os últimos 30 dias

#### Scenario: Período inválido

- **WHEN** o endpoint é chamado com `period=abc`
- **THEN** o sistema responde `400` sem calcular métricas

### Requirement: Ranking de produtos mais vendidos

O resumo SHALL incluir uma lista ordenada dos produtos mais vendidos do fornecedor no período, contendo id do produto, título, thumbnail, quantidade total vendida e receita gerada, ordenada por quantidade vendida em ordem decrescente e limitada a no máximo 5 itens.

#### Scenario: Ordenação por quantidade

- **WHEN** o fornecedor tem vendas de vários produtos no período
- **THEN** a lista retorna no máximo 5 produtos ordenados da maior para a menor quantidade vendida, cada um com título, thumbnail, quantidade e receita

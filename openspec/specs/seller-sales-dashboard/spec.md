## Purpose

Especifica a página protegida `/fornecedor/vendas` do Portal, que apresenta ao fornecedor os KPIs de vendas e o ranking de produtos mais vendidos, com seletor de período, estado vazio acolhedor e entrada a partir do painel do fornecedor, mantendo a identidade visual consumer.

---

## Requirements

### Requirement: Página de vendas do fornecedor

O Portal SHALL disponibilizar a rota protegida `/fornecedor/vendas`, acessível somente a usuários com o perfil de fornecedor, apresentando as métricas de vendas retornadas pelo endpoint de resumo. A página MUST reutilizar a proteção de acesso já existente no layout do grupo `(fornecedor)`.

#### Scenario: Fornecedor acessa a página

- **WHEN** um fornecedor autenticado acessa `/fornecedor/vendas`
- **THEN** a página renderiza os KPIs de vendas e o ranking de produtos mais vendidos do período selecionado

#### Scenario: Usuário sem perfil de fornecedor

- **WHEN** um usuário que não é fornecedor tenta acessar `/fornecedor/vendas`
- **THEN** ele é redirecionado para fora da área do fornecedor, conforme a regra já aplicada no layout do grupo

### Requirement: Cartões de KPI com identidade consumer

A página SHALL exibir cartões de destaque para faturamento total, número de pedidos, itens vendidos e ticket médio, usando os tokens de tema do projeto e o acento amarelo da marca, mantendo consistência visual com o painel do fornecedor e evitando a aparência de tabela genérica de SaaS.

#### Scenario: Exibição dos KPIs

- **WHEN** os dados de resumo são carregados
- **THEN** cada KPI aparece em um cartão com rótulo e valor formatado em moeda/quantidade em pt-BR

#### Scenario: Estado vazio

- **WHEN** o fornecedor não possui vendas no período
- **THEN** a página exibe um estado vazio acolhedor que orienta o fornecedor a divulgar seus produtos, em vez de cartões com erro

### Requirement: Seletor de período

A página SHALL oferecer um seletor de período com as opções 7, 30 e 90 dias, e ao alterá-lo SHALL recarregar as métricas correspondentes.

#### Scenario: Troca de período

- **WHEN** o fornecedor seleciona um período diferente
- **THEN** os KPIs e o ranking são atualizados para refletir o novo intervalo

### Requirement: Entrada pelo painel do fornecedor

O grid do painel do fornecedor SHALL incluir um card "Minhas Vendas" que leva o usuário à página `/fornecedor/vendas`.

#### Scenario: Navegação a partir do painel

- **WHEN** o fornecedor clica no card "Minhas Vendas" no painel
- **THEN** ele é levado para `/fornecedor/vendas`

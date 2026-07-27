## ADDED Requirements

### Requirement: Página de pedidos do fornecedor

O sistema SHALL prover a rota `/fornecedor/pedidos`, dentro do layout autenticado de fornecedor, listando os itens vendidos pela loja agrupados por pedido. Cada item SHALL mostrar título, imagem, quantidade, comprador e o status de fulfillment atual. A página SHALL seguir o sistema de design do projeto (tokens de cor adaptáveis, sem cinza literal, estética consistente com as demais páginas de fornecedor).

#### Scenario: Fornecedor visualiza seus pedidos
- **WHEN** um fornecedor autenticado acessa `/fornecedor/pedidos`
- **THEN** vê a lista de itens vendidos agrupada por pedido, cada um com seu status atual

#### Scenario: Estado vazio
- **WHEN** o fornecedor ainda não tem nenhum item vendido
- **THEN** a página mostra um estado vazio explicativo em vez de uma lista

#### Scenario: Acesso restrito a fornecedores
- **WHEN** um usuário sem perfil de fornecedor tenta acessar `/fornecedor/pedidos`
- **THEN** é redirecionado, seguindo o mesmo controle de acesso das demais rotas de fornecedor

### Requirement: Fornecedor avança o fulfillment pela interface

A página SHALL permitir ao fornecedor avançar cada item para o próximo passo do fluxo por meio de uma ação. A ação SHALL refletir o estado atual (ex.: "Marcar em produção", "Marcar como enviado") e desaparecer quando o item estiver em `SHIPPED`. A mutação SHALL usar Server Action e revalidar a página após sucesso.

#### Scenario: Avançar um item
- **WHEN** o fornecedor clica na ação de avançar um item em `PENDING`
- **THEN** o item passa a `IN_PRODUCTION`, a página é revalidada e a ação passa a oferecer "Marcar como enviado"

#### Scenario: Item enviado não tem mais ação
- **WHEN** um item está em `SHIPPED`
- **THEN** nenhuma ação de avanço é exibida para esse item

## ADDED Requirements

### Requirement: Item de pedido possui status de fulfillment

Cada `OrderItem` SHALL ter um status de fulfillment independente do status de pagamento do pedido, com os valores `PENDING`, `IN_PRODUCTION`, `SHIPPED` e `RECEIVED`. O sistema SHALL registrar o timestamp de cada transição (`inProductionAt`, `shippedAt`, `receivedAt`), mantendo `PENDING` a partir de `createdAt` do pedido.

#### Scenario: Item nasce pendente após pagamento confirmado
- **WHEN** o webhook de pagamento confirma um pedido e cria os `OrderItem`
- **THEN** cada item recebe `fulfillmentStatus = PENDING` e nenhum timestamp de produção ou envio

#### Scenario: Timestamp registrado a cada avanço
- **WHEN** um item avança por `IN_PRODUCTION`, `SHIPPED` e `RECEIVED`
- **THEN** `inProductionAt`, `shippedAt` e `receivedAt` são gravados em suas respectivas transições

### Requirement: Cliente confirma o recebimento do item

O sistema SHALL expor um endpoint autenticado que avança o `fulfillmentStatus` de um `OrderItem` de `SHIPPED` para `RECEIVED`. A transição SHALL ser permitida apenas ao cliente dono do pedido e apenas quando o item estiver em `SHIPPED`.

#### Scenario: Cliente confirma recebimento de item enviado
- **WHEN** o cliente dono do pedido confirma o recebimento de um item em `SHIPPED`
- **THEN** o item passa a `RECEIVED` e `receivedAt` é gravado

#### Scenario: Item não enviado não pode ser confirmado
- **WHEN** o cliente tenta confirmar o recebimento de um item que não está em `SHIPPED`
- **THEN** o sistema rejeita a operação e o status permanece inalterado

#### Scenario: Cliente não dono é bloqueado
- **WHEN** um usuário que não é o dono do pedido tenta confirmar o recebimento
- **THEN** o sistema retorna erro de autorização e o status não muda

### Requirement: Fornecedor lista os itens vendidos pela sua loja

O sistema SHALL expor um endpoint autenticado que retorna os itens de pedido cujo produto pertence ao fornecedor autenticado, agrupados por pedido, incluindo dados do comprador necessários ao envio (endereço), status de fulfillment e datas. Somente itens de pedidos com pagamento `PAID` SHALL ser retornados.

#### Scenario: Fornecedor vê apenas seus próprios itens
- **WHEN** o fornecedor autenticado requisita seus pedidos
- **THEN** a resposta contém apenas itens cujo produto tem `seller_user_id` igual ao usuário autenticado, e nunca itens de outras lojas

#### Scenario: Pedidos não pagos ficam ocultos
- **WHEN** existe um pedido com status de pagamento diferente de `PAID`
- **THEN** seus itens não aparecem na lista do fornecedor

### Requirement: Fornecedor avança o status de fulfillment de um item

O sistema SHALL expor um endpoint autenticado que avança o `fulfillmentStatus` de um `OrderItem` para o próximo passo do fluxo do fornecedor (`PENDING` → `IN_PRODUCTION` → `SHIPPED`). A transição SHALL ser permitida apenas ao fornecedor dono do produto e apenas no sentido para frente. O fornecedor não avança para `RECEIVED` — essa etapa é exclusiva do cliente.

#### Scenario: Avanço válido
- **WHEN** o fornecedor dono do item solicita avançar um item em `PENDING`
- **THEN** o item passa a `IN_PRODUCTION`, `inProductionAt` é gravado e a resposta reflete o novo status

#### Scenario: Fornecedor não dono é bloqueado
- **WHEN** um usuário que não é o dono do produto tenta avançar o item
- **THEN** o sistema retorna erro de autorização e o status não muda

#### Scenario: Transição inválida é rejeitada
- **WHEN** o fornecedor tenta avançar um item já em `SHIPPED` ou pular etapas
- **THEN** o sistema rejeita a operação e o status permanece inalterado

### Requirement: Cliente lista seus pedidos com histórico de status

O sistema SHALL expor um endpoint autenticado que retorna os pedidos do usuário autenticado, incluindo os itens, o `fulfillmentStatus` e as datas de cada transição, ordenados do mais recente para o mais antigo.

#### Scenario: Cliente vê apenas seus pedidos
- **WHEN** o cliente autenticado requisita seus pedidos
- **THEN** a resposta contém apenas pedidos cujo `userId` é o do usuário autenticado, com itens, status e timestamps de cada etapa

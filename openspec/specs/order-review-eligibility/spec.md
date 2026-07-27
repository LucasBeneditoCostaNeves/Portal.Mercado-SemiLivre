# order-review-eligibility

## Purpose

Define quando um item de pedido é elegível para receber uma avaliação de produto, e como esse estado é exposto na listagem de pedidos do comprador.

## Requirements

### Requirement: Elegibilidade de item de pedido para avaliação
O sistema SHALL considerar um item de pedido elegível para avaliação quando, e somente quando, seu `fulfillmentStatus` for `RECEIVED`, o item pertencer a um pedido do usuário autenticado, e o item ainda não tiver sido avaliado.

#### Scenario: Item recebido e nunca avaliado é elegível
- **WHEN** um item de pedido do usuário autenticado tem `fulfillmentStatus === 'RECEIVED'` e não possui avaliação vinculada
- **THEN** o item é marcado como elegível para avaliação

#### Scenario: Item ainda não recebido não é elegível
- **WHEN** um item de pedido tem `fulfillmentStatus` igual a `PENDING`, `IN_PRODUCTION` ou `SHIPPED`
- **THEN** o item não é elegível para avaliação, independentemente de já ter sido avaliado

#### Scenario: Item já avaliado não é elegível novamente
- **WHEN** um item de pedido tem `fulfillmentStatus === 'RECEIVED'` e já possui uma avaliação vinculada
- **THEN** o item não é elegível para uma nova avaliação

#### Scenario: Item de outro usuário nunca é elegível
- **WHEN** uma requisição de avaliação referencia um item de pedido que não pertence ao usuário autenticado
- **THEN** o sistema rejeita a operação, independentemente do `fulfillmentStatus`

---

### Requirement: Exposição do estado de avaliação na listagem de pedidos
O sistema SHALL incluir, para cada item retornado por `GET /orders/mine`, uma indicação de se o item já foi avaliado, permitindo que o frontend decida entre exibir a ação "Avaliar produto" ou o estado "Avaliado".

#### Scenario: Item recebido e não avaliado expõe estado avaliável
- **WHEN** o comprador consulta `/pedidos` e um item tem `fulfillmentStatus === 'RECEIVED'` e nenhuma avaliação vinculada
- **THEN** o item é exibido com a ação "Avaliar produto"

#### Scenario: Item já avaliado expõe a nota enviada em vez da ação
- **WHEN** o comprador consulta `/pedidos` e um item já possui avaliação vinculada
- **THEN** o item é exibido com um indicador "Você avaliou" e a nota enviada, sem exibir a ação "Avaliar produto"

#### Scenario: Item não recebido não exibe nenhuma ação de avaliação
- **WHEN** o comprador consulta `/pedidos` e um item tem `fulfillmentStatus` diferente de `RECEIVED`
- **THEN** nenhuma ação de avaliação nem indicador "Você avaliou" é exibido para aquele item

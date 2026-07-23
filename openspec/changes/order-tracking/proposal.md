## Why

Hoje o pós-compra é um beco sem saída: o pedido é criado com status de pagamento (`PAID`) e nunca mais evolui. O cliente não tem onde acompanhar o andamento da entrega e o fornecedor não tem onde gerenciar os pedidos que precisa produzir e enviar. Fechar o ciclo de fulfillment (pendente → em produção → enviado) é o próximo passo natural depois que checkout e pagamento já estão prontos.

## What Changes

- Introduzir um **status de fulfillment por item de pedido** (`PENDING` → `IN_PRODUCTION` → `SHIPPED` → `RECEIVED`), independente do status de pagamento (`PAID`). Cada item carrega o timestamp de cada transição para montar a timeline.
- O **cliente** confirma o recebimento, avançando o item de `SHIPPED` para `RECEIVED` — e somente nesse caso; é a única transição de fulfillment feita pelo cliente.
- Ao confirmar o pagamento, todos os itens do pedido nascem em `PENDING` (pendente).
- **Área do fornecedor**: nova página `/fornecedor/pedidos` listando os itens vendidos pela loja, agrupados por pedido, com detalhe item a item e ações para avançar cada item ao próximo passo do fluxo.
- **Área do cliente**: nova página `/pedidos` listando os pedidos do usuário com um stepper de status por item e as datas de cada atualização.
- **BREAKING (navegação)**: o link "Ajuda" da navbar passa a apontar para `/pedidos` ("Meus Pedidos"). A rota `/ajuda` deixa de ser exposta na navbar (a página pode ser mantida ou removida — decidido no design).
- Transições de status são **somente para frente**: o fornecedor avança `PENDING`→`IN_PRODUCTION`→`SHIPPED`; o cliente confirma `SHIPPED`→`RECEIVED`.

## Capabilities

### New Capabilities
- `order-fulfillment-api`: modelo de status de fulfillment por item, endpoints para o fornecedor listar seus itens vendidos e avançar o status, e endpoint para o cliente listar seus pedidos com o histórico de datas.
- `seller-orders-page`: página `/fornecedor/pedidos` para o fornecedor visualizar e gerenciar o fulfillment dos itens vendidos.
- `customer-orders-page`: página `/pedidos` ("Meus Pedidos") para o cliente acompanhar o status e as datas de cada item, incluindo a troca do link da navbar.

### Modified Capabilities
- (nenhuma — nenhum spec de requisito existente muda de comportamento)

## Impact

- **API (`Mercado-SemiLivre.api`)**: `prisma/schema/order.prisma` (novo enum `FulfillmentStatus`, novos campos de status/timestamps em `OrderItem`) + migration; `order.controller.ts`, `order.service.ts`, DTOs, schemas e `OrderViewModel` para expor e mutar o fulfillment.
- **Portal (`Portal.Mercado-SemiLivre`)**: novas rotas `src/app/(fornecedor)/fornecedor/pedidos/` e `src/app/(cliente)/pedidos/`; novo service (`order-fulfillment.service.ts` / extensão de `checkout.service.ts`) e tipos em `src/types/order.ts`; alteração do link em `src/app/(home)/_components/navbar.tsx`.
- **Autorização**: transições de fulfillment restritas ao fornecedor dono do produto; leitura de pedidos restrita ao dono do pedido.

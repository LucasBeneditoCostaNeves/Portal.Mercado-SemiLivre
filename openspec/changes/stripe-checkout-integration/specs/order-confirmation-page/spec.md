## ADDED Requirements

### Requirement: Exibir confirmação do pedido após retorno do Stripe
A página `/checkout/confirmacao` (5º passo do `CheckoutStepper`) SHALL exibir o resumo do pedido confirmado, incluindo itens, frete, total e número do pedido, consultando a API por `session_id`.

#### Scenario: Pedido confirmado exibido com sucesso
- **WHEN** o usuário retorna do Stripe com `session_id` válido e a API já possui o `Order` correspondente
- **THEN** a página exibe: número do pedido (ID), lista de itens com título e quantidade, frete selecionado e total pago

#### Scenario: Pedido ainda não processado exibe estado de carregamento
- **WHEN** o usuário retorna do Stripe mas o webhook ainda não criou o `Order` na API
- **THEN** a página exibe "Processando seu pedido…" e recarrega automaticamente após 3 segundos (até 3 tentativas)

#### Scenario: Session ID inválido exibe erro
- **WHEN** o `session_id` na query string não corresponde a nenhum `Order` após 3 tentativas de polling
- **THEN** a página exibe uma mensagem de erro com link para contato/suporte

### Requirement: Link para continuar comprando
A página `/checkout/confirmacao` SHALL exibir um link para a home ou catálogo após a confirmação.

#### Scenario: CTA "Continuar comprando" disponível
- **WHEN** o pedido é exibido com sucesso
- **THEN** um botão ou link "Continuar comprando" redireciona para `/`


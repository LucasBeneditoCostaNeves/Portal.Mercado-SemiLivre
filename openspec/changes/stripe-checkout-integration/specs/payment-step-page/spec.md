## ADDED Requirements

### Requirement: Exibir resumo dos itens, frete e total para revisão
A página `/checkout/pagamento` (4º passo do `CheckoutStepper`) SHALL exibir os itens do carrinho, o frete selecionado no passo anterior e o total, para revisão antes do pagamento.

#### Scenario: Itens e frete selecionados são exibidos
- **WHEN** o usuário acessa `/checkout/pagamento` com `addressId`, dados de frete e `itens` válidos na query string
- **THEN** a página exibe cada item com thumbnail, título, quantidade e preço unitário, além da opção de frete selecionada (`shippingCarrier`, `shippingService`, prazo)

#### Scenario: Total inclui itens e frete
- **WHEN** a página carrega
- **THEN** o total exibido é a soma de `(preço unitário × quantidade)` de todos os itens mais `shippingPrice`

#### Scenario: Parâmetros de frete ausentes redirecionam para a etapa de frete
- **WHEN** o usuário acessa `/checkout/pagamento` sem `addressId` ou dados de frete na query string
- **THEN** o sistema redireciona para `/checkout/frete`

#### Scenario: Usuário não autenticado é redirecionado para login
- **WHEN** um usuário não autenticado acessa `/checkout/pagamento`
- **THEN** o sistema redireciona para `/login`

### Requirement: Botão de pagamento inicia checkout no Stripe
A página `/checkout/pagamento` SHALL exibir um botão "Pagar" que dispara a Server Action de criação da Checkout Session e redireciona o usuário para o Stripe.

#### Scenario: Botão "Pagar" está habilitado com itens válidos
- **WHEN** há ao menos um item válido e frete selecionado
- **THEN** o botão "Pagar com Stripe" está habilitado e exibe o total

#### Scenario: Botão exibe estado de carregamento durante redirecionamento
- **WHEN** o usuário clica em "Pagar"
- **THEN** o botão exibe um spinner e fica desabilitado enquanto a Server Action processa

#### Scenario: Erro ao criar a session exibe mensagem sem navegar
- **WHEN** a Server Action retorna erro ao chamar `POST /orders/checkout-session`
- **THEN** a página exibe uma mensagem de erro e permanece em `/checkout/pagamento`

### Requirement: Informações de modo teste visíveis
A página `/checkout/pagamento` SHALL exibir um aviso de que o ambiente é de teste, com um cartão de teste sugerido.

#### Scenario: Banner de modo teste exibido
- **WHEN** o usuário acessa `/checkout/pagamento`
- **THEN** um banner ou callout exibe "Ambiente de teste — use o cartão 4242 4242 4242 4242"

## MODIFIED Requirements

### Requirement: Painel de resumo da compra
A página SHALL exibir um painel fixo lateral (em desktop) ou no rodapé (em mobile) com o resumo financeiro da compra e o CTA de continuar. Quando um cupom estiver aplicado, o painel SHALL exibir o valor do desconto como linha separada antes do total.

#### Scenario: Resumo exibe subtotal e total dos itens selecionados
- **WHEN** há itens selecionados no carrinho sem cupom aplicado
- **THEN** o painel exibe: "Produto" com o preço total dos itens selecionados, "Frete" com valor ou "Grátis", e "Total" como a soma dos anteriores

#### Scenario: CTA "Continuar" está habilitado com itens selecionados
- **WHEN** ao menos um item está selecionado
- **THEN** o botão "Continuar" está habilitado

#### Scenario: CTA "Continuar" está desabilitado sem seleção
- **WHEN** nenhum item está selecionado
- **THEN** o botão "Continuar" está desabilitado ou inacessível

#### Scenario: Frete exibido como "Grátis" para elegíveis
- **WHEN** o item selecionado tem `freeShipping: true` (preço ≥ R$ 100)
- **THEN** o campo "Frete" exibe "Grátis" com o valor original riscado

#### Scenario: Resumo exibe desconto do cupom como linha separada
- **WHEN** há cupom aplicado e itens selecionados
- **THEN** o painel exibe linha "Cupom (<código>)" com o valor do desconto em vermelho/destaque, e o "Total" já considera o desconto

## ADDED Requirements

### Requirement: Campo de cupom no carrinho
A página `/carrinho` SHALL exibir um campo de texto e botão "Aplicar" para o comprador inserir um código de cupom. Quando um cupom estiver aplicado, SHALL exibir o código com botão "Remover".

#### Scenario: Campo de cupom exibido abaixo da lista de itens
- **WHEN** o comprador acessa a página do carrinho com itens
- **THEN** há um campo de texto com placeholder "Código do cupom" e botão "Aplicar" visíveis

#### Scenario: Estado de loading durante validação
- **WHEN** o comprador clica em "Aplicar"
- **THEN** o botão exibe estado de loading enquanto a Server Action valida o cupom

#### Scenario: Cupom aplicado exibe código e opção de remover
- **WHEN** um cupom é aplicado com sucesso
- **THEN** o campo de texto é substituído por badge com o código do cupom e botão "Remover"

#### Scenario: Erro de validação exibido inline
- **WHEN** a validação do cupom retorna erro
- **THEN** a mensagem de erro é exibida abaixo do campo de cupom sem fechar o formulário

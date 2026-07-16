## MODIFIED Requirements

### Requirement: Price box com CTAs
O sistema SHALL renderizar um card de compra como Client Component contendo: preço formatado, informação de parcelamento, indicador de frete grátis, e os botões "Adicionar ao carrinho" e "Comprar agora". O price box SHALL refletir a variação selecionada pelo usuário na tabela de especificações (preço, parcelamento e `variationId` usados pelos dois botões correspondem sempre à variação atualmente selecionada, não a uma variação fixa).

#### Scenario: Preço formatado em BRL
- **WHEN** `price = 1299.9`
- **THEN** o preço exibido é `R$ 1.299,90`

#### Scenario: Frete grátis exibido quando aplicável
- **WHEN** `freeShipping = true`
- **THEN** o indicador "Frete grátis" é visível no price box

#### Scenario: Frete grátis oculto quando não aplicável
- **WHEN** `freeShipping = false`
- **THEN** o indicador de frete grátis não é renderizado

#### Scenario: Preço reflete a variação selecionada
- **WHEN** o usuário seleciona, na tabela de especificações, uma variação com preço diferente do exibido atualmente
- **THEN** o price box atualiza o preço, o parcelamento e o `variationId` usado pelos botões para os valores da variação selecionada

#### Scenario: "Adicionar ao carrinho" adiciona a variação selecionada
- **WHEN** o usuário clica em "Adicionar ao carrinho" com uma variação selecionada
- **THEN** o sistema adiciona ao carrinho a variação atualmente selecionada (não necessariamente a primeira da lista) e exibe confirmação via toast

#### Scenario: "Comprar agora" adiciona ao carrinho e vai direto ao checkout
- **WHEN** o usuário clica em "Comprar agora" com uma variação selecionada e válida
- **THEN** o sistema adiciona essa variação ao carrinho e redireciona o usuário para `/checkout/endereco?itens=<id-do-cart-item-criado>`, sem passar pela tela de carrinho

#### Scenario: "Comprar agora" comunica erro sem travar a página
- **WHEN** o clique em "Comprar agora" resulta em erro ao adicionar ao carrinho (ex.: usuário não autenticado, variação sem estoque)
- **THEN** o sistema exibe um toast de erro e permanece na página de produto, sem navegar para o checkout

#### Scenario: Botões desabilitados quando não há variação válida selecionada
- **WHEN** o produto não possui nenhuma variação com `id` válido (ex.: todas fora de estoque)
- **THEN** os botões "Adicionar ao carrinho" e "Comprar agora" ficam desabilitados

---

### Requirement: Tabela de especificações
O sistema SHALL renderizar uma tabela listando as variações do produto com seus respectivos título, preço e quantidade em estoque. Cada linha da tabela SHALL ser selecionável, permitindo ao usuário escolher qual variação deseja comprar; a linha correspondente à variação atualmente selecionada SHALL ter indicação visual distinta das demais.

#### Scenario: Tabela lista todas as variações ativas
- **WHEN** o produto tem 3 variações ativas
- **THEN** a tabela exibe 3 linhas, cada uma com título e preço da variação

#### Scenario: Uma variação vem pré-selecionada
- **WHEN** a página é carregada e o produto tem ao menos uma variação em estoque
- **THEN** a primeira variação em estoque já aparece selecionada na tabela e refletida no price box, sem exigir ação do usuário

#### Scenario: Clique em uma linha seleciona aquela variação
- **WHEN** o usuário clica em uma linha de variação diferente da atualmente selecionada
- **THEN** aquela linha passa a ser a variação selecionada, com indicação visual atualizada, e o price box reflete essa mudança

#### Scenario: Variação sem estoque pode ser visualizada mas não selecionada
- **WHEN** o usuário clica em uma linha de variação com `quantity = 0`
- **THEN** a seleção não muda para essa variação, e a linha comunica visualmente que está indisponível

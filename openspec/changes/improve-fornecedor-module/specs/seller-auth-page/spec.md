## ADDED Requirements

### Requirement: Layout de duas colunas com formulário à esquerda
A página `/vender` SHALL adotar o mesmo padrão de duas colunas da página `/login`, porém com as colunas invertidas: o **formulário de autenticação do fornecedor à esquerda** e o **painel de descrição/marketing à direita**, em viewports `lg` ou maiores. Em viewports menores que `lg`, apenas o formulário SHALL ser exibido, ocultando o painel.

#### Scenario: Desktop exibe formulário à esquerda e descrição à direita
- **WHEN** o usuário acessa `/vender` em viewport `>= lg`
- **THEN** a página exibe o formulário na coluna esquerda e o painel de descrição na coluna direita

#### Scenario: Mobile oculta o painel de descrição
- **WHEN** o usuário acessa `/vender` em viewport `< lg`
- **THEN** apenas o formulário de fornecedor é exibido, sem o painel de descrição

### Requirement: Copy voltada ao fornecedor
O painel de descrição SHALL usar textos/frases voltados ao fornecedor (anunciar produtos, gerenciar loja, acompanhar vendas), coerentes com a proposta de venda, em vez da copy de comprador da página de login.

#### Scenario: Frases de fornecedor
- **WHEN** o painel de descrição é renderizado
- **THEN** ele apresenta título e mensagens direcionadas a quem quer vender no Mercado Semilivre

### Requirement: Consistência visual com o padrão de login
A página `/vender` SHALL reutilizar os tokens de tema e os padrões de estilo da página `/login` (tipografia, superfícies, acento amarelo, `ThemeToggle`), preservando as abas de login/cadastro de fornecedor já existentes dentro do formulário.

#### Scenario: Abas de fornecedor preservadas
- **WHEN** o usuário visualiza o formulário em `/vender`
- **THEN** as abas de login e cadastro de fornecedor continuam funcionando dentro da coluna do formulário

#### Scenario: ThemeToggle presente
- **WHEN** a página `/vender` é renderizada
- **THEN** o controle de alternância de tema está disponível e adapta as cores da página

## ADDED Requirements

### Requirement: Âncora "Vender" na página de login
A página `/login` SHALL exibir um link discreto e de baixo destaque, com rótulo referente a vender no Mercado Semilivre, que navega para a rota `/vender`. O link MUST ser visualmente secundário (não competir com as ações principais de login) e acessível.

#### Scenario: Link para a área de venda
- **WHEN** o usuário visualiza a página de login
- **THEN** um link discreto para vender é exibido e, ao ser clicado, navega para `/vender`

#### Scenario: Não compete com as ações principais
- **WHEN** a página de login é renderizada
- **THEN** o link de vender aparece com hierarquia visual secundária, sem ofuscar o botão "Entrar" nem o link de criar conta

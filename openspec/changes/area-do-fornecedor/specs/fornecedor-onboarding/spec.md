## ADDED Requirements

### Requirement: Cadastro de fornecedor via /vender
O sistema SHALL permitir que um visitante crie uma nova conta a partir da rota `/vender`, atribuindo automaticamente à conta criada o profile de fornecedor (não o profile padrão de cliente usado em `/cadastro`).

#### Scenario: Cadastro bem-sucedido cria conta com profile de fornecedor
- **WHEN** um visitante preenche o formulário de cadastro em `/vender` com dados válidos e envia
- **THEN** uma nova conta é criada com `profileId` igual ao profile de fornecedor, e o usuário é autenticado automaticamente

#### Scenario: E-mail já cadastrado impede novo cadastro
- **WHEN** o visitante tenta se cadastrar em `/vender` com um e-mail já existente na base
- **THEN** o sistema exibe erro de e-mail duplicado e nenhuma conta nova é criada

### Requirement: Login de fornecedor via /vender
O sistema SHALL permitir que um usuário com conta existente faça login diretamente pela rota `/vender`, usando o mesmo mecanismo de autenticação do login padrão.

#### Scenario: Login bem-sucedido de conta fornecedora
- **WHEN** um usuário com profile de fornecedor informa credenciais válidas em `/vender`
- **THEN** a sessão é criada e o usuário é redirecionado para `/fornecedor`

#### Scenario: Login bem-sucedido de conta sem profile de fornecedor
- **WHEN** um usuário sem profile de fornecedor informa credenciais válidas em `/vender`
- **THEN** a sessão é criada normalmente, mas o usuário é redirecionado para a home com uma mensagem informando que a conta não é de fornecedor

#### Scenario: Credenciais inválidas exibem erro
- **WHEN** o usuário informa e-mail ou senha incorretos em `/vender`
- **THEN** o sistema exibe mensagem de erro e nenhuma sessão é criada

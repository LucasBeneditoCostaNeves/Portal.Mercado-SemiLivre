## ADDED Requirements

### Requirement: Página de perfil protegida
A rota `/perfil` SHALL exibir os dados do usuário autenticado. Usuários sem sessão válida SHALL ser redirecionados para `/login` (via middleware existente, capability `auth-session`).

#### Scenario: Acesso autenticado à página de perfil
- **WHEN** um usuário com sessão válida acessa `/perfil`
- **THEN** a página exibe os dados pessoais do usuário logado

#### Scenario: Acesso não autenticado à página de perfil
- **WHEN** um usuário sem sessão válida acessa `/perfil`
- **THEN** o sistema redireciona para `/login`

### Requirement: Visualização dos dados do usuário
A página de perfil SHALL exibir nome, sobrenome e os dados pessoais já cadastrados (CPF, data de nascimento, telefone, gênero) obtidos via `GET /users/:userId/personal-data`. Campos ainda não preenchidos SHALL aparecer vazios, não como erro.

#### Scenario: Usuário com dados pessoais cadastrados
- **WHEN** a página de perfil carrega e o endpoint de dados pessoais retorna informações preenchidas
- **THEN** os campos do formulário são exibidos preenchidos com os valores atuais

#### Scenario: Usuário sem dados pessoais cadastrados
- **WHEN** a página de perfil carrega e o endpoint de dados pessoais não retorna nenhum registro
- **THEN** os campos do formulário são exibidos vazios, permitindo o preenchimento inicial

### Requirement: Atualização dos dados do usuário
A página de perfil SHALL permitir que o usuário edite e salve seus dados pessoais (CPF, data de nascimento, telefone, gênero), persistindo via `POST`/`PUT /users/:userId/personal-data`, com as mesmas validações e máscaras usadas no cadastro.

#### Scenario: Atualização bem-sucedida
- **WHEN** o usuário edita um ou mais campos válidos e confirma o salvamento
- **THEN** os dados são persistidos, a página exibe uma confirmação de sucesso e os campos refletem os novos valores

#### Scenario: Atualização com dado inválido
- **WHEN** o usuário tenta salvar um campo com formato inválido (ex: CPF incompleto)
- **THEN** o sistema exibe uma mensagem de erro no campo correspondente e não persiste a alteração

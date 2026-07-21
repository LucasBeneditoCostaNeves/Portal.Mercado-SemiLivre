## ADDED Requirements

### Requirement: Fluxo de logout acionado pelo usuário
O sistema SHALL expor uma Server Action de logout que chama `clearSession()` e em seguida redireciona o usuário para `/login`. Essa action é a forma pela qual a UI (menu "Minha conta") aciona a remoção da sessão.

#### Scenario: Logout a partir da UI encerra a sessão e redireciona
- **WHEN** a Server Action de logout é executada
- **THEN** o cookie `session` é removido (via `clearSession()`) e o usuário é redirecionado para `/login`

#### Scenario: Acesso a rota privada após logout
- **WHEN** um usuário realiza logout e em seguida tenta acessar `/perfil` diretamente
- **THEN** o middleware existente redireciona o usuário para `/login`, pois não há mais cookie `session`

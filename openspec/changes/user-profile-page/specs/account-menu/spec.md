## ADDED Requirements

### Requirement: Menu suspenso "Minha conta" na navbar
A navbar SHALL exibir um controle "Minha conta" que, ao ser clicado, abre um menu suspenso com as opções "Ver perfil" e "Sair". O menu SHALL fechar ao clicar fora dele, ao pressionar Esc, ou ao selecionar uma das opções.

#### Scenario: Abrir o menu ao clicar em "Minha conta"
- **WHEN** o usuário logado clica na div "Minha conta" na navbar
- **THEN** um menu suspenso aparece exibindo as opções "Ver perfil" e "Sair"

#### Scenario: Fechar o menu ao clicar fora
- **WHEN** o menu "Minha conta" está aberto e o usuário clica em qualquer área fora do menu
- **THEN** o menu suspenso é fechado

#### Scenario: Fechar o menu ao pressionar Esc
- **WHEN** o menu "Minha conta" está aberto e o usuário pressiona a tecla Esc
- **THEN** o menu suspenso é fechado e o foco retorna ao controle "Minha conta"

### Requirement: Navegação para o perfil a partir do menu
Ao selecionar "Ver perfil" no menu "Minha conta", o sistema SHALL navegar o usuário para a página `/perfil`.

#### Scenario: Selecionar "Ver perfil"
- **WHEN** o usuário clica em "Ver perfil" no menu "Minha conta"
- **THEN** o usuário é redirecionado para a rota `/perfil`

### Requirement: Acionar logout a partir do menu
Ao selecionar "Sair" no menu "Minha conta", o sistema SHALL executar o fluxo de logout (remoção da sessão e redirecionamento para `/login`).

#### Scenario: Selecionar "Sair"
- **WHEN** o usuário clica em "Sair" no menu "Minha conta"
- **THEN** a sessão do usuário é encerrada e o usuário é redirecionado para `/login`

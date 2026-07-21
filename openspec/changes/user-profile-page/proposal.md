## Why

Hoje o item "Minha conta" na navbar é apenas um link estático para `/perfil`, uma rota que ainda não existe, e não há nenhuma forma de o usuário logado encerrar a sessão (fazer logout) ou visualizar/atualizar seus próprios dados. Isso bloqueia um fluxo básico esperado em qualquer conta de usuário.

## What Changes

- Transformar a div "Minha conta" da navbar em um menu suspenso (dropdown), acionado por clique, com duas opções: **"Ver perfil"** e **"Sair"**.
- Implementar o fluxo de **logout**: ao clicar em "Sair", remover a sessão/token do usuário (cookie `session`) e redirecionar para a tela de login (`/login`).
- Criar a nova página **`/perfil`**, exibindo os dados do usuário logado (nome, sobrenome, e-mail, e dados pessoais como CPF, data de nascimento, telefone, gênero, quando disponíveis).
- Permitir que o usuário **atualize** seus dados pessoais a partir dessa página, reaproveitando os endpoints já existentes de `personal-data` (`/users/:userId/personal-data`).
- Proteger a rota `/perfil`: usuário sem sessão válida é redirecionado para `/login`.

## Capabilities

### New Capabilities
- `account-menu`: dropdown "Minha conta" na navbar com as ações "Ver perfil" e "Sair".
- `user-profile-page`: página `/perfil` para visualizar e atualizar os dados do usuário logado.

### Modified Capabilities
- `auth-session`: adicionar a operação de logout (limpar cookie de sessão) como parte do ciclo de vida da sessão, hoje coberto apenas por criação/leitura.

## Impact

- **Frontend (Portal.Mercado-SemiLivre)**:
  - `src/app/(home)/_components/navbar.tsx` — `UserButton` passa a ser (ou compor) um client component com estado de menu aberto/fechado.
  - `src/lib/session.ts` — reaproveita `clearSession()` já existente para o logout.
  - Nova rota `src/app/(home)/perfil/page.tsx`, `src/app/(home)/perfil/actions.ts` (server actions de logout e atualização de dados) e `_components/` para o formulário de perfil, seguindo o padrão de Server Actions + `useActionState` já usado em `src/app/cadastro/`.
- **Backend (Mercado-SemiLivre.api)**: nenhuma mudança de API esperada — reaproveita os endpoints existentes de `personal-data` (`GET/POST/PUT /users/:userId/personal-data`). Caso o perfil precise expor e-mail/nome (entidade `User`), avaliar se é necessário um endpoint de leitura consolidado (`/users/me`) — a decidir em `design.md`.
- **Dependências**: nenhuma nova biblioteca obrigatória; dropdown pode ser feito com um client component simples (sem necessidade de Radix), mantendo consistência com o restante do projeto que não usa bibliotecas de UI headless.

## Context

O item "Minha conta" hoje é renderizado por `UserButton` (server component) dentro de `src/app/(home)/_components/navbar.tsx`, e é apenas um `<Link href="/perfil">`. A sessão é um JWT em cookie httpOnly (`session`), gerenciado por `src/lib/session.ts` (`getSession`, `setSession`, `clearSession`) e decodificado por `src/lib/jwt.ts` (`decodeJwt`). Não existe rota `/perfil`, não existe fluxo de logout, e não existe menu suspenso em nenhum lugar do app (nenhuma lib headless como Radix é usada). O padrão de formulário/mutação do projeto é Server Actions + `useActionState` (ver `src/app/cadastro/`), não React Hook Form.

No backend, os dados pessoais do usuário (CPF, data de nascimento, telefone, gênero) já são expostos via `GET/POST/PUT /users/:userId/personal-data`. A entidade `User` (nome, sobrenome, e-mail) não tem hoje um endpoint de leitura dedicado (`/users/me` ou similar) — o navbar atualmente obtém o nome decodificando o JWT localmente.

## Goals / Non-Goals

**Goals:**
- Menu suspenso acessível a partir da div "Minha conta", com "Ver perfil" e "Sair".
- Logout funcional: limpa o cookie de sessão e redireciona para `/login`.
- Página `/perfil` protegida (exige sessão) que exibe e permite editar os dados pessoais do usuário logado, reaproveitando os endpoints de `personal-data` já existentes.
- Manter consistência visual com o design system do projeto (tokens de tema, sem introduzir bibliotecas de UI novas).

**Non-Goals:**
- Alterar e-mail ou senha do usuário nesta página (fora de escopo; tratar em iniciativa futura de "segurança da conta").
- Upload/alteração de avatar (não há campo de avatar na entidade hoje).
- Criar um endpoint `/users/me` genérico no backend, a menos que se prove necessário (ver Open Questions).
- Gerenciar múltiplas sessões/dispositivos (logout global).

## Decisions

**1. Dropdown como client component simples, sem biblioteca headless.**
`UserButton` passa a ser um client component com `useState` para abrir/fechar, fechamento ao clicar fora (`useEffect` + listener) e ao pressionar Esc. Alternativa considerada: Radix `DropdownMenu` — rejeitada por ser a primeira dependência de UI headless do projeto, custo desproporcional para um menu de 2 itens, e o projeto já demonstra preferência por soluções manuais (nenhum uso de libs assim até agora).

**2. Logout via Server Action.**
Uma server action `logout()` (em `src/app/(home)/_components/actions.ts` ou junto ao navbar) chama `clearSession()` (já existe em `src/lib/session.ts`) e usa `redirect('/login')` do `next/navigation`. O botão "Sair" no dropdown client component invoca essa action (via `form action={logout}` ou `startTransition`). Mantém consistência com o padrão Server Actions do projeto.

**3. Página `/perfil` como Server Component com dados carregados no servidor.**
`src/app/(home)/perfil/page.tsx` lê a sessão (`getSession` + `decodeJwt`), busca os dados pessoais via chamada de serviço ao endpoint `GET /users/:userId/personal-data` (usando `fetch` nativo, conforme convenção do projeto — sem Axios), e passa os dados para um client component de formulário. Se não houver sessão válida, `redirect('/login')`.

**4. Atualização de dados via Server Action reaproveitando `PUT /users/:userId/personal-data`.**
`src/app/(home)/perfil/actions.ts` expõe `updateProfile(prevState, formData)` compatível com `useActionState`, replicando o padrão de `src/app/cadastro/actions.ts` (`savePersonalData`), incluindo as mesmas máscaras (`src/lib/masks.ts`) e validação manual de FormData. Após sucesso, `revalidatePath('/perfil')`.

**5. Exibição de nome/e-mail via JWT decodificado, sem novo endpoint no backend.**
Nome e e-mail (quando presentes no payload do JWT) são lidos via `decodeJwt`, mesma técnica já usada no navbar — evita depender de um endpoint `/users/me` que não existe hoje. Se o JWT não carregar e-mail, o campo de e-mail é omitido/desabilitado na página até que o backend exponha esse dado (ver Open Questions).

## Risks / Trade-offs

- [Payload do JWT pode não conter todos os campos necessários (ex.: e-mail)] → Página exibe apenas os campos disponíveis; abrir Open Question para o time de backend sobre expor `/users/me` ou incluir e-mail no JWT.
- [Fechar dropdown ao clicar fora/Esc pode ter edge cases de acessibilidade (foco, leitor de tela)] → Implementar `aria-expanded`, `aria-haspopup`, e gerenciamento de foco básico no client component; validar manualmente com teclado antes de finalizar.
- [Reaproveitar padrão de `cadastro/actions.ts` pode duplicar lógica de máscara/validação] → Extrair helpers já existentes de `src/lib/masks.ts`; se a duplicação crescer, considerar extrair um hook compartilhado em iteração futura (fora do escopo desta mudança).

## Migration Plan

- Nenhuma migração de dados. Mudança é aditiva (nova rota, novo menu) e não quebra o link estático `/perfil` que já existia na navbar (hoje 404, passa a funcionar).
- Deploy único; sem feature flag necessária dado o escopo contido.
- Rollback: reverter o commit/PR restaura o `UserButton` como link estático (sem logout/perfil).

## Open Questions

- O backend deve expor e-mail do usuário fora do JWT (endpoint `/users/me` ou payload do JWT ampliado)? Necessário para exibir/confirmar e-mail na página de perfil com confiança.
- Alteração de senha/e-mail deve virar uma mudança separada (ex.: `account-security`) — confirmar com o time antes de tratar como parte de "user-profile-page".
